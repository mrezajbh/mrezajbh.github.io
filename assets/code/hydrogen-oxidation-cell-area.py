# Hydrogen oxidation on platinum, current per cm2 of electrode
# Mohammadreza Jahanbakhsh, December 2024; corrected on 22 December 2026
# https://mrezajbh.dk/project-pem-fuel-cell-model.html#hydrogen-oxidation
#
# Source: C. M. Zalitis, J. Sharman, E. Wright and A. R. Kucernak, Electrochimica Acta 176, 763-776 (2015),
# doi:10.1016/j.electacta.2015.06.146, equations 16 and 17, and Table 3, Global Fit 2.
#
# Corrected: the paper has 0.84 micrograms of platinum per cm2 (not milligrams) and 89 m2/g = 890 cm2/mg.
# One cm2 of electrode then holds 0.748 cm2 of platinum; the code had 74.8, so its currents were 100 times too high.
# The paper fitted overpotentials of up to 10 mV between 278 and 333 K and calls the model reasonable up to 50 mV; the code now stays
# in that range, and the example currents are chosen to lie in it. "Cathode" means hydrogen evolution, the same reaction in the other direction.

import numpy as np
import matplotlib.pyplot as plt
from dataclasses import dataclass
from typing import Optional, Tuple, Dict

@dataclass
class ElectrodeParameters:
    """Parameters for electrode kinetics"""
    k1_eq: float  # Rate constant (mol/cm²/s)
    k2_eq: float  # Rate constant (mol/cm²/s)
    K: float      # Ratio of forward/reverse rate constants
    alpha: float  # Transfer coefficient
    Ea: float    # Activation energy (J/mol)
    A_specific: float  # Specific surface area (cm²/mg)
    loading: float     # Catalyst loading (mg/cm²)

class ElectrodeKineticsModel:
    """
    Enhanced implementation of electrode kinetics including both anode and cathode
    Based on C.M. Zalitis et al. / Electrochimica Acta 176 (2015) 763-776
    """
    def __init__(self):
        # Physical constants
        self.F = 96485.0  # Faraday constant (C/mol)
        self.R = 8.314    # Gas constant (J/mol/K)
        
        # Default parameters from the paper (Table 3, Global Fit 2)
        self.anode_params = ElectrodeParameters(
            k1_eq=1.79e-6,    # mol/cm²/s
            k2_eq=1.19e-6,    # mol/cm²/s
            K=2.6,            # dimensionless
            alpha=0.5,        # dimensionless
            Ea=15.5e3,        # J/mol
            A_specific=890.0,  # corrected: cm²/mg (89 m²/g in the paper)
            loading=0.84e-3    # corrected: mg/cm² (0.84 µg/cm² in the paper)
        )
        
        self.cathode_params = ElectrodeParameters(
            k1_eq=1.79e-6,    # Using same base parameters
            k2_eq=1.19e-6,    
            K=2.6,
            alpha=0.5,
            Ea=15.5e3,
            A_specific=890.0,  # corrected
            loading=0.84e-3    # corrected
        )

    def _get_f(self, T: float) -> float:
        """Calculate F/RT"""
        return self.F / (self.R * T)

    def theta_H(self, eta: np.ndarray, params: ElectrodeParameters, 
                T: float = 298, aH2: float = 1.0, aH: float = 1.0) -> np.ndarray:
        """
        Calculate hydrogen coverage (θH)
        
        Parameters:
        -----------
        eta : array-like
            Overpotential (V)
        params : ElectrodeParameters
            Electrode kinetic parameters
        T : float
            Temperature (K)
        aH2 : float
            Hydrogen activity
        aH : float
            Proton activity
        
        Returns:
        --------
        theta : array-like
            Hydrogen coverage
        """
        f = self._get_f(T)
        
        num = (params.k1_eq * aH2 * np.exp(params.alpha*f*eta) + 
               params.k2_eq/params.K * np.exp(-(1-params.alpha)*f*eta))
        
        denom = ((params.k1_eq * aH2 + params.k2_eq) * np.exp(params.alpha*f*eta) + 
                 (params.K*params.k1_eq * aH2 + params.k2_eq/params.K) * 
                 np.exp(-(1-params.alpha)*f*eta))
        
        return num/denom

    def current_density(self, eta: np.ndarray, params: ElectrodeParameters,
                       T: float = 298, aH2: float = 1.0, aH: float = 1.0,
                       include_area: bool = True) -> np.ndarray:
        """
        Calculate current density including temperature and concentration effects
        
        Parameters:
        -----------
        eta : array-like
            Overpotential (V)
        params : ElectrodeParameters
            Electrode kinetic parameters
        T : float
            Temperature (K)
        aH2 : float
            Hydrogen activity
        aH : float
            Proton activity
        include_area : bool
            If True, includes specific area and loading effects
            
        Returns:
        --------
        j : array-like
            Current density (A/cm²)
        """
        f = self._get_f(T)
        theta = self.theta_H(eta, params, T, aH2, aH)
        
        # Temperature correction
        k_temp = np.exp(-params.Ea/self.R * (1/T - 1/298))
        
        # Basic current density calculation
        j = self.F * k_temp * (
            (params.k1_eq * aH2 * (1 - theta) + params.k2_eq * theta) * 
            np.exp(params.alpha*f*eta) -
            (params.K*params.k1_eq * aH2 * theta + params.k2_eq/params.K * (1-theta)) * 
            np.exp(-(1-params.alpha)*f*eta)
        )
        
        # Include specific area and loading effects if requested
        if include_area:
            j *= params.A_specific * params.loading
        
        return j

    def activation_overpotential(self, i: np.ndarray, electrode: str = 'anode',
                               T: float = 298, aH2: float = 1.0, aH: float = 1.0) -> np.ndarray:
        """
        Calculate activation overpotential for a given current density
        
        Parameters:
        -----------
        i : array-like
            Current density (A/cm²)
        electrode : str
            'anode' or 'cathode'
        T : float
            Temperature (K)
        aH2, aH : float
            Activities
            
        Returns:
        --------
        eta : array-like
            Activation overpotential (V)
        """
        params = self.anode_params if electrode == 'anode' else self.cathode_params
        
        # Create a range of overpotentials
        eta_range = np.linspace(-0.05, 0.05, 1001)  # corrected: the range in which the model holds; outside it the result is nan
        
        # Calculate current densities
        j = self.current_density(eta_range, params, T, aH2, aH)
        
        # Interpolate to find overpotentials for given current densities
        from scipy.interpolate import interp1d
        f_interp = interp1d(j, eta_range, bounds_error=False, fill_value=np.nan)
        
        return f_interp(i)

    def plot_comparison(self, T: float = 298, plot_type: str = 'polarization'):
        """Plot comparison of anode and cathode behavior"""
        eta = np.linspace(-0.05, 0.05, 200)  # corrected: the range in which the model holds
        
        # Calculate currents
        j_anode = self.current_density(eta, self.anode_params, T)
        j_cathode = self.current_density(-eta, self.cathode_params, T)
        
        plt.figure(figsize=(10, 6))
        
        if plot_type == 'polarization':
            plt.plot(eta*1000, j_anode*1000, 'b-', label='Anode')
            plt.plot(eta*1000, -j_cathode*1000, 'r-', label='Cathode')
            plt.xlabel('Overpotential (mV)')
            plt.ylabel('Current Density (mA/cm²)')
            
        elif plot_type == 'tafel':
            plt.semilogx(np.abs(j_anode)*1000, eta*1000, 'b-', label='Anode')  # corrected: plt.line does not exist
            plt.semilogx(np.abs(j_cathode)*1000, eta*1000, 'r-', label='Cathode')
            plt.xlabel('|Current Density| (mA/cm²)')
            plt.ylabel('Overpotential (mV)')
        
        plt.grid(True)
        plt.legend()
        plt.title(f'Electrode Kinetics at {T}K')
        return plt.gca()

    def plot_temperature_effects(self, temperatures: list, electrode: str = 'anode'):
        """Plot temperature effects on polarization behavior"""
        eta = np.linspace(-0.05, 0.05, 100)
        params = self.anode_params if electrode == 'anode' else self.cathode_params
        
        plt.figure(figsize=(10, 6))
        for T in temperatures:
            j = self.current_density(eta, params, T)
            plt.plot(eta*1000, j*1000, label=f'{T}K')
            
        plt.xlabel('Overpotential (mV)')
        plt.ylabel('Current Density (mA/cm²)')
        plt.grid(True)
        plt.legend()
        plt.title(f'Temperature Effects on {electrode.capitalize()} Kinetics')
        return plt.gca()

# Example usage
if __name__ == "__main__":
    model = ElectrodeKineticsModel()
    
    # Basic polarization comparison
    model.plot_comparison(T=298, plot_type='polarization')
    plt.show()
    
    # Temperature effects
    model.plot_temperature_effects([278, 298, 313, 333])  # corrected: the range of the paper
    plt.show()
    
    # Calculate specific overpotentials
    i_test = np.array([0.02, 0.05, 0.1])  # A/cm², corrected: within 50 mV
    eta_anode = model.activation_overpotential(i_test, 'anode')
    eta_cathode = model.activation_overpotential(-i_test, 'cathode')  # corrected: evolution has a negative current
    
    print("\nActivation Overpotentials:")
    for i, eta_a, eta_c in zip(i_test, eta_anode, eta_cathode):
        print(f"Current: {i*1000:.1f} mA/cm²")
        print(f"Anode: {eta_a*1000:.1f} mV")
        print(f"Cathode: {eta_c*1000:.1f} mV\n")
