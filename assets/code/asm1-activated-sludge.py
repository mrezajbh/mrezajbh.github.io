# Activated sludge model no. 1 (ASM1) for one aerated tank
# Mohammadreza Jahanbakhsh, September 2024; corrected on 22 December 2026
# https://mrezajbh.dk/project-asm1-wastewater-treatment.html#aerated-tank
#
# Sources
#   stoichiometry, influent, tank volume, flow, aeration: J. Alex et al., Benchmark Simulation Model no. 1 (BSM1), report LTH-IEA-7229,
#   Lund University (2008), https://www2.iea.lth.se/publications/Reports/LTH-IEA-7229.pdf
#   kinetic parameters at 20 °C and temperature factors: original ASM1 set in Table 1 of H. Hauduc et al., WWTmod2010 (journal version:
#   Water Science and Technology 63, 2164-2182 (2011), doi:10.2166/wst.2011.368)
#   with these factors the parameters at 10 °C equal the defaults in Table 5 of B. Petersen et al., Journal of Hydroinformatics 4, 15-38 (2002),
#   doi:10.2166/hydro.2002.0003
#
# Corrected: four rows of the matrix (oxygen, ammonium, particulate nitrogen, alkalinity); aeration was missing; the outflow was larger
# than the inflow; the solids now leave only with the waste sludge (all solids are held back, as in a membrane bioreactor);
# removal is counted from the influent to the effluent; influent, volume and flow are those of BSM1.
# Test: COD, nitrogen and charge balance in every process, and the matrix closes the published steady state of BSM1 in all five tanks.
# Left out: cost and quality indices (they took the content of the tank as effluent, or factors without a source) and the parameter estimation (no data).

import numpy as np
from scipy.integrate import odeint
import matplotlib.pyplot as plt
from dataclasses import dataclass, replace

@dataclass
class ASM1Parameters:
    """
    ASM1 model parameters, original set at 20 °C (sources at the top of this file).
    """
    # Stoichiometric parameters
    Y_H: float = 0.67  # Heterotrophic yield [gCOD/gCOD]
    Y_A: float = 0.24  # Autotrophic yield [gCOD/gN]
    f_P: float = 0.08  # Fraction of biomass leading to particulate products [-]
    i_XB: float = 0.086  # N content of biomass [gN/gCOD]
    i_XP: float = 0.06  # N content of products from biomass [gN/gCOD]

    # Kinetic parameters
    mu_H: float = 6.0  # Max. specific growth rate of heterotrophs [1/d]
    K_S: float = 20.0  # Half-saturation coefficient for heterotrophs [gCOD/m3]
    K_OH: float = 0.2  # Oxygen half-saturation coefficient for heterotrophs [gO2/m3]
    K_NO: float = 0.5  # Nitrate half-saturation coefficient for denitrifying heterotrophs [gNO3-N/m3]
    b_H: float = 0.62  # Decay coefficient for heterotrophs [1/d]
    mu_A: float = 0.8  # Max. specific growth rate of autotrophs [1/d]
    K_NH: float = 1.0  # Ammonia half-saturation coefficient for autotrophs [gNH3-N/m3]
    K_OA: float = 0.4  # Oxygen half-saturation coefficient for autotrophs [gO2/m3]
    b_A: float = 0.15  # Decay coefficient for autotrophs [1/d]
    eta_g: float = 0.8  # Correction factor for anoxic growth of heterotrophs [-]
    k_a: float = 0.08  # Ammonification rate [m3/gCOD.d]
    k_h: float = 3.0  # Max. specific hydrolysis rate [1/d]
    K_X: float = 0.03  # Half-saturation coefficient for hydrolysis of slowly biodegradable substrate [gCOD/gCOD]
    eta_h: float = 0.4  # Correction factor for anoxic hydrolysis [-]

    # Temperature correction factors
    theta_mu_H: float = 1.072  # Temperature correction factor for heterotrophic growth
    theta_b_H: float = 1.12  # Temperature correction factor for heterotrophic decay
    theta_mu_A: float = 1.103  # Temperature correction factor for autotrophic growth
    theta_b_A: float = 1.116  # Temperature correction factor for autotrophic decay
    theta_k_h: float = 1.116  # Temperature correction factor for hydrolysis
    theta_K_X: float = 1.116  # corrected: this factor and the next were missing
    theta_k_a: float = 1.072  # Temperature correction factor for ammonification

    def adjust_for_temperature(self, temperature: float):
        """
        Adjust kinetic parameters for temperature.
        """
        self.mu_H *= self.theta_mu_H ** (temperature - 20)
        self.b_H *= self.theta_b_H ** (temperature - 20)
        self.mu_A *= self.theta_mu_A ** (temperature - 20)
        self.b_A *= self.theta_b_A ** (temperature - 20)
        self.k_h *= self.theta_k_h ** (temperature - 20)
        self.K_X *= self.theta_K_X ** (temperature - 20)
        self.k_a *= self.theta_k_a ** (temperature - 20)


# corrected: aeration of BSM1
KLA = 240.0  # Oxygen transfer coefficient [1/d]
S_O_SAT = 8.0  # Oxygen saturation [g/m3]

# corrected: which components are solids, in the order of the vector X
SOLID = np.array([False, True, True, True, False, False, False, False, True, False, True, False])

def process_rates(X, params):
    """
    Calculate process rates for the ASM1 model.
    """
    S_S, X_S, X_BH, X_BA, S_O, S_NO, S_NH, S_ND, X_ND, S_I, X_I, S_ALK = X

    # Calculate process rates
    rho = np.zeros(8)

    # 1. Aerobic growth of heterotrophs
    rho[0] = params.mu_H * (S_S / (params.K_S + S_S)) * (S_O / (params.K_OH + S_O)) * X_BH

    # 2. Anoxic growth of heterotrophs
    rho[1] = params.mu_H * (S_S / (params.K_S + S_S)) * (params.K_OH / (params.K_OH + S_O)) * \
             (S_NO / (params.K_NO + S_NO)) * params.eta_g * X_BH

    # 3. Aerobic growth of autotrophs
    rho[2] = params.mu_A * (S_NH / (params.K_NH + S_NH)) * (S_O / (params.K_OA + S_O)) * X_BA

    # 4. Decay of heterotrophs
    rho[3] = params.b_H * X_BH

    # 5. Decay of autotrophs
    rho[4] = params.b_A * X_BA

    # 6. Ammonification of soluble organic nitrogen
    rho[5] = params.k_a * S_ND * X_BH

    # 7. Hydrolysis of entrapped organics
    rho[6] = params.k_h * ((X_S / X_BH) / (params.K_X + (X_S / X_BH))) * \
             ((S_O / (params.K_OH + S_O)) + params.eta_h * (params.K_OH / (params.K_OH + S_O)) * (S_NO / (params.K_NO + S_NO))) * X_BH

    # 8. Hydrolysis of entrapped organic nitrogen
    rho[7] = rho[6] * (X_ND / X_S)

    return rho

def stoichiometric_matrix(params):
    """
    Stoichiometric matrix, components (rows) by processes (columns), as in BSM1.
    """
    return np.array([
        [-1/params.Y_H, -1/params.Y_H, 0, 0, 0, 0, 1, 0],  # S_S
        [0, 0, 0, 1-params.f_P, 1-params.f_P, 0, -1, 0],  # X_S
        [1, 1, 0, -1, 0, 0, 0, 0],  # X_BH
        [0, 0, 1, 0, -1, 0, 0, 0],  # X_BA
        [-(1-params.Y_H)/params.Y_H, 0, -(4.57-params.Y_A)/params.Y_A, 0, 0, 0, 0, 0],  # S_O, corrected
        [0, -(1-params.Y_H)/(2.86*params.Y_H), 1/params.Y_A, 0, 0, 0, 0, 0],  # S_NO
        [-params.i_XB, -params.i_XB, -params.i_XB-1/params.Y_A, 0, 0, 1, 0, 0],  # S_NH, corrected
        [0, 0, 0, 0, 0, -1, 0, 1],  # S_ND
        [0, 0, 0, params.i_XB-params.f_P*params.i_XP, params.i_XB-params.f_P*params.i_XP, 0, 0, -1],  # X_ND, corrected
        [0, 0, 0, 0, 0, 0, 0, 0],  # S_I
        [0, 0, 0, params.f_P, params.f_P, 0, 0, 0],  # X_I
        [-params.i_XB/14, (1-params.Y_H)/(14*2.86*params.Y_H)-params.i_XB/14, -params.i_XB/14-1/(7*params.Y_A), 0, 0, 1/14, 0, 0]  # S_ALK, corrected
    ])

def ode_asm1(X, t, params, V, Q_in, Q_w, S_in):
    """
    ODE function for the ASM1 model.
    """
    rho = process_rates(X, params)

    # Calculate derivatives
    dXdt = np.dot(stoichiometric_matrix(params), rho)

    # Add inflows and outflows, corrected: dissolved matter leaves with the water, solids only with the waste sludge
    dXdt += (Q_in * S_in - np.where(SOLID, Q_w, Q_in) * X) / V

    # Aeration, corrected: this term was missing
    dXdt[4] += KLA * (S_O_SAT - X[4])

    return dXdt

def simulate_asm1(params, X_init, time, V, Q_in, Q_w, S_in):
    """
    Simulate the ASM1 model.
    """
    solution = odeint(ode_asm1, X_init, time, args=(params, V, Q_in, Q_w, S_in))
    return solution

def calculate_performance_indicators(solution, params, S_in):
    """
    Effluent at the end of the run and removal from the influent to the effluent (corrected).
    """
    S_S, X_S, X_BH, X_BA, S_O, S_NO, S_NH, S_ND, X_ND, S_I, X_I, S_ALK = solution[-1]
    
    # The effluent has no solids
    COD = S_S + S_I
    TN = S_NO + S_NH + S_ND
    TSS = 0.75 * (X_S + X_BH + X_BA + X_I)
    COD_in = S_in[[0, 1, 2, 3, 9, 10]].sum()
    TN_in = S_in[5:9].sum() + params.i_XB * (S_in[2] + S_in[3]) + params.i_XP * S_in[10]

    return {
        'Ammonium in the effluent (g N/m3)': S_NH,
        'Nitrate in the effluent (g N/m3)': S_NO,
        'Dissolved COD in the effluent (g/m3)': COD,
        'Oxygen in the tank (g/m3)': S_O,
        'Suspended solids in the tank (g/m3)': TSS,
        'COD removal (%)': (COD_in - COD) / COD_in * 100,
        'Nitrogen removal (%)': (TN_in - TN) / TN_in * 100
    }

def plot_results(time, solution, params):
    """
    Plot the results of the ASM1 model simulation.
    """
    S_S, X_S, X_BH, X_BA, S_O, S_NO, S_NH, S_ND, X_ND, S_I, X_I, S_ALK = solution.T
    
    # 1. COD fractions
    fig, ax = plt.subplots(figsize=(10, 6))
    ax.stackplot(time, S_S, X_S, X_BH, X_BA, S_I, X_I,
                 labels=['S_S', 'X_S', 'X_BH', 'X_BA', 'S_I', 'X_I'])
    ax.set_xlabel('Time (days)')
    ax.set_ylabel('Concentration (g COD/m³)')
    ax.set_title('COD Fractions')
    ax.legend(loc='center left', bbox_to_anchor=(1, 0.5))
    ax.grid(True)
    plt.show()

    # 2. Nitrogen species
    fig, ax = plt.subplots(figsize=(10, 6))
    ax.plot(time, S_NH, label='S_NH')
    ax.plot(time, S_NO, label='S_NO')
    ax.plot(time, S_ND, label='S_ND')
    ax.plot(time, X_ND, label='X_ND')
    ax.set_xlabel('Time (days)')
    ax.set_ylabel('Concentration (g N/m³)')
    ax.set_title('Nitrogen Species')
    ax.legend(loc='center left', bbox_to_anchor=(1, 0.5))
    ax.grid(True)
    plt.show()

    # 3. Biomass growth
    fig, ax = plt.subplots(figsize=(10, 6))
    ax.plot(time, X_BH, label='Heterotrophs')
    ax.plot(time, X_BA, label='Autotrophs')
    ax.set_xlabel('Time (days)')
    ax.set_ylabel('Concentration (g COD/m³)')
    ax.set_title('Biomass Growth')
    ax.legend(loc='center left', bbox_to_anchor=(1, 0.5))
    ax.grid(True)
    plt.show()

    # 4. Substrate utilization
    fig, ax = plt.subplots(figsize=(10, 6))
    ax.plot(time, S_S, label='S_S')
    ax.plot(time, S_O, label='S_O')
    ax.set_xlabel('Time (days)')
    ax.set_ylabel('Concentration (g/m³)')
    ax.set_title('Substrate Utilization')
    ax.legend(loc='center left', bbox_to_anchor=(1, 0.5))
    ax.grid(True)
    plt.show()

    # 5. Alkalinity
    fig, ax = plt.subplots(figsize=(10, 6))
    ax.plot(time, S_ALK)
    ax.set_xlabel('Time (days)')
    ax.set_ylabel('Alkalinity (mol/m³)')
    ax.set_title('Alkalinity')
    ax.grid(True)
    plt.show()

def sensitivity_analysis(params, X_init, time, V, Q_in, Q_w, S_in):
    """
    Relative change of each result when one parameter rises by 10%.
    """
    base_solution = simulate_asm1(params, X_init, time, V, Q_in, Q_w, S_in)
    base_performance = calculate_performance_indicators(base_solution, params, S_in)
    
    sensitivity = {}
    for param_name, param_value in params.__dict__.items():
        if param_name.startswith('theta'):
            continue  # corrected: already used by adjust_for_temperature
        perturbed_params = replace(params, **{param_name: param_value * 1.1})  # 10% increase, corrected: keeps the temperature
        perturbed_solution = simulate_asm1(perturbed_params, X_init, time, V, Q_in, Q_w, S_in)
        perturbed_performance = calculate_performance_indicators(perturbed_solution, perturbed_params, S_in)
        
        sensitivity[param_name] = {key: (perturbed_performance[key] - value) / value for key, value in base_performance.items()}
    
    return sensitivity

def main():
    """
    Main function to run the ASM1 simulation.
    """
    # Simulation parameters
    dt = 1/24  # Time step of 1 hour
    total_time = 150  # Total simulation time in days, corrected: ten sludge ages, until nothing changes any more
    time = np.arange(0, total_time + dt, dt)

    # Reactor parameters
    V = 5999  # Reactor volume [m3], corrected: the five tanks of BSM1 together
    Q_in = 18446  # Influent flow rate [m3/d], corrected: average of BSM1
    SRT = 15  # Solids retention time [d]
    HRT = V / Q_in  # Hydraulic retention time [d]
    Q_w = V / SRT  # Waste sludge flow rate [m3/d]

    # Initial conditions
    X_init = np.array([
        90.0, 10.0, 1140.0, 147.0, 7.05, 2.19, 1.01, 1.68, 2.19, 1.01, 1.01, 5.0
    ])

    # Influent concentrations, corrected: average influent of BSM1 (Table 5 of the report)
    S_in = np.array([69.5, 202.32, 28.17, 0, 0, 0, 31.56, 6.95, 10.59, 30, 51.2, 7])

    # Create ASM1 parameters object and adjust for temperature
    params = ASM1Parameters()
    params.adjust_for_temperature(20)  # Assume 20°C

    # Run simulation
    solution = simulate_asm1(params, X_init, time, V, Q_in, Q_w, S_in)

    # Calculate performance indicators
    performance = calculate_performance_indicators(solution, params, S_in)

    # Plot results
    plot_results(time, solution, params)

    # Print performance indicators
    print("\nPerformance Indicators:")
    for key, value in performance.items():
        print(f"{key}: {value:.2f}")

    # Sensitivity analysis
    sensitivity = sensitivity_analysis(params, X_init, time, V, Q_in, Q_w, S_in)
    print("\nSensitivity Analysis:")
    for param, sensitivities in sensitivity.items():
        print(f"\n{param}:")
        for metric, value in sensitivities.items():
            print(f"  {metric}: {value:.4f}")


if __name__ == "__main__":
    main()
