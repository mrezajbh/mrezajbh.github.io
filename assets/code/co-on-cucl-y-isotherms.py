# Adsorption of carbon monoxide on CuCl/Y from 303 to 333 K
# Mohammadreza Jahanbakhsh, September 2024; corrected on 22 December 2026
# https://mrezajbh.dk/project-co-adsorption-cucl-y-psa.html#isotherms
#
# Source of the parameters: F. Gao, Y. Wang and S. Wang, Chemical Engineering Journal 290, 418-427 (2016), doi:10.1016/j.cej.2016.01.054.
# Form of the Sips equation: F. Gao et al., RSC Advances 6, 34439-34446 (2016), doi:10.1039/C6RA03116A, equation 3 (isotherms up to 500 kPa).
#
# Corrected: the pressure in the Sips equation has the exponent 1/n, not n. The Langmuir and Sips curves of the paper now agree within 0.12 mmol/g (0.69 before).
# The surface potential counts per kg of adsorbent (kJ/kg), not per mol, and uses the parameters of each temperature as they are.
# The isosteric heat is drawn up to 2 mmol/g: above, the capacities of the four temperatures (2.99 to 2.56 mmol/g) drive the result.
# From 1 to 1.5 mmol/g both fits give 21 to 24 kJ/mol; at 0.1 mmol/g they give 18 (Langmuir) and 31 kJ/mol (Sips), so the value at low loading is open.
# Left out: the stored measurement points (not compared with the paper), the enthalpy that compared loadings at one pressure,
# the Gibbs energy and entropy built on it, and the pressure swing cycle, whose rate constant has no source.
#
# Check: the Langmuir and the Sips parameters agree with each other, both reach half load at the same pressure within 2% at every temperature.
# At 303 K and 500 kPa both give 2.93 mmol/g; the paper names a CO capacity of 3.03 mmol/g at 303 K in its highlights.
# The single parameters were not compared with the tables of the paper, which are not free to read.

import numpy as np
import matplotlib.pyplot as plt
from scipy import stats
from scipy.integrate import simpson

class COAdsorptionModel:
    def __init__(self):
        self.R = 8.314  # Universal gas constant (J/(mol·K))
        self.langmuir_params = {
            303: {'qm': 2.99, 'b': 0.0979},
            313: {'qm': 2.84, 'b': 0.0860},
            323: {'qm': 2.66, 'b': 0.0792},
            333: {'qm': 2.56, 'b': 0.0580}
        }
        self.sips_params = {
            303: {'qm': 2.99, 'b': 0.0961, 'n': 0.993},
            313: {'qm': 2.78, 'b': 0.0562, 'n': 0.859},
            323: {'qm': 2.60, 'b': 0.0479, 'n': 0.840},
            333: {'qm': 2.49, 'b': 0.0352, 'n': 0.848}
        }

    def langmuir_equation(self, p, qm, b):
        return qm * b * p / (1 + b * p)

    def sips_equation(self, p, qm, b, n):
        return qm * (b * p**(1/n)) / (1 + b * p**(1/n))  # corrected: 1/n instead of n

    def plot_all_isotherms(self, model='langmuir'):
        plt.figure(figsize=(12, 8))
        for T in self.langmuir_params.keys():
            p_smooth = np.linspace(0, 500, 200)  # kPa
            if model == 'langmuir':
                params = self.langmuir_params[T]
                q_fit = self.langmuir_equation(p_smooth, params['qm'], params['b'])
            elif model == 'sips':
                params = self.sips_params[T]
                q_fit = self.sips_equation(p_smooth, params['qm'], params['b'], params['n'])
            plt.plot(p_smooth, q_fit, label=f'{T} K ({model.capitalize()} Fit)')
        
        plt.xlabel('Pressure (kPa)')
        plt.ylabel('Adsorbed Amount (mmol/g)')
        plt.title(f'CO Adsorption on CuCl/Y at Different Temperatures ({model.capitalize()} Model)')
        plt.legend()
        plt.grid(True)
        plt.show()

    def calculate_surface_potential(self, T, p):
        """Calculate surface potential (J/kg of adsorbent) using the Gibbs adsorption isotherm."""
        params = self.langmuir_params[T]  # corrected: the parameters of this temperature, no fit in between
        qm, b = params['qm'], params['b']
        
        p_range = np.linspace(1e-6, p, 1000)  # Avoid division by zero
        integrand = self.langmuir_equation(p_range, qm, b) / p_range
        integral = simpson(integrand, x=p_range)
        
        return -self.R * T * integral

    def calculate_isosteric_heat(self, q):
        """Calculate isosteric heat of adsorption at constant loading."""
        R = 8.314  # J/(mol·K)
        T_values = list(self.langmuir_params.keys())
        ln_p_values = []
        
        for T in T_values:
            params = self.langmuir_params[T]
            p = q / (params['qm'] * params['b'] - q * params['b'])  # Inverted Langmuir equation
            ln_p_values.append(np.log(p))
        
        # Linear regression of ln(p) vs 1/T
        slope, _, _, _, _ = stats.linregress(1 / np.array(T_values), ln_p_values)
        return -slope * R

    def plot_isosteric_heat(self):
        q_values = np.linspace(0.1, 2.0, 50)  # corrected: ends before the fitted capacities drive the result
        q_st_values = [self.calculate_isosteric_heat(q) / 1000 for q in q_values]  # Convert to kJ/mol
        
        plt.figure(figsize=(10, 6))
        plt.plot(q_values, q_st_values)
        plt.xlabel('Loading (mmol/g)')
        plt.ylabel('Isosteric Heat of Adsorption (kJ/mol)')
        plt.title('Isosteric Heat of CO Adsorption on CuCl/Y')
        plt.grid(True)
        plt.ylim(0, 50)  # Adjust as needed
        plt.show()

    def plot_surface_potential_vs_pressure(self):
        p_values = np.linspace(1, 300, 100)  # kPa
    
        plt.figure(figsize=(10, 6))
        for T in self.langmuir_params.keys():
            X_values = [self.calculate_surface_potential(T, p) / 1000 for p in p_values]  # corrected: kJ/kg
            plt.plot(p_values, X_values, label=f'{T} K')
        plt.xlabel('Pressure (kPa)')
        plt.ylabel('Surface Potential (kJ/kg)')
        plt.title('Surface Potential vs. Pressure at Different Temperatures')
        plt.legend()
        plt.grid(True)
        plt.show()

    def plot_adsorbed_amount_vs_temperature(self, p_constant):
        T_values = list(self.langmuir_params.keys())
    
        plt.figure(figsize=(10, 6))
        for model_name, params_dict in [('Langmuir', self.langmuir_params), ('Sips', self.sips_params)]:
            q_values = []
            for T in T_values:
                params = params_dict[T]
                if model_name == 'Langmuir':
                    q = self.langmuir_equation(p_constant, params['qm'], params['b'])
                else:  # Sips
                    q = self.sips_equation(p_constant, params['qm'], params['b'], params['n'])
                q_values.append(q)
            plt.plot(T_values, q_values, label=f'{model_name} at {p_constant} kPa')
    
        plt.xlabel('Temperature (K)')
        plt.ylabel('Adsorbed Amount (mmol/g)')
        plt.title(f'Adsorbed Amount vs. Temperature at Constant Pressure ({p_constant} kPa)')
        plt.legend()
        plt.grid(True)
        plt.show()


if __name__ == "__main__":
    model = COAdsorptionModel()
    model.plot_all_isotherms('langmuir')
    model.plot_all_isotherms('sips')
    model.plot_surface_potential_vs_pressure()
    model.plot_adsorbed_amount_vs_temperature(p_constant=100)  # kPa
    model.plot_isosteric_heat()
