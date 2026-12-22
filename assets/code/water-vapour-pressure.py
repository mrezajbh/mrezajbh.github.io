# Saturation pressure of water vapour, the polynomial of Springer
# Mohammadreza Jahanbakhsh, November 2024; corrected on 22 December 2026
# https://mrezajbh.dk/project-pem-electrolyzer-ohmic-overpotential.html#membrane
#
# Source: T. E. Springer, T. A. Zawodzinski and S. Gottesfeld, Journal of The Electrochemical Society 138, 2334-2342 (1991),
# doi:10.1149/1.2085971, as listed by E. J. F. Dickinson and G. Smith, Membranes 10, 310 (2020), doi:10.3390/membranes10110310, equation 18 and Table 1.
#
# Corrected: the polynomial gives the pressure in atm, so the factor to Pa is 101,325 and not 100,000 (that is for bar).
# At 100 °C it gives 0.9995 atm, and 1 atm is the pressure at which water boils at 100 °C.
# Test against IAPWS-IF97: within 0.4% from 40 to 100 °C, 1.3% high at 30 °C, 2.9% high at 20 °C.
# The red line of the plot (Antoine equation with the constants of this code) lies 0.1 to 0.6% below IAPWS-IF97 from 10 to 100 °C.

import numpy as np
import matplotlib.pyplot as plt

class Thermodynamics:
    def calculate_saturation_pressure(self, T):
        """
        Calculate the saturation pressure of water vapor using the provided equation.
        
        Args:
            T (float or np.ndarray): Temperature in Kelvin.
            
        Returns:
            float or np.ndarray: Saturation pressure in Pascals (Pa).
        """
        T_C = T - 273.15  # Convert to Celsius
        exponent = (-2.1794 
                    + 0.02953 * T_C 
                    - 9.1837e-5 * T_C**2 
                    + 1.4454e-7 * T_C**3)
        P_sat = 10**exponent * 101325  # corrected: atm to Pa
        return P_sat

    def plot_saturation_pressure(self, T_min=303.15, T_max=373.15, num_points=100):
        """
        Plot the saturation pressure as a function of temperature.
        
        Args:
            T_min (float): Minimum temperature in Kelvin.
            T_max (float): Maximum temperature in Kelvin.
            num_points (int): Number of temperature points.
        """
        # Generate temperature range
        T_values = np.linspace(T_min, T_max, num_points)
        P_sat_values = self.calculate_saturation_pressure(T_values)
        
        # Plotting
        plt.figure(figsize=(8, 6))
        plt.plot(T_values, P_sat_values, label='Calculated $P_{sat}$', color='blue')
        
        # Optional: Compare with Antoine Equation (Reference)
        # Antoine constants for water (valid between 1°C and 100°C)
        A = 8.07131
        B = 1730.63
        C = 233.426
        T_C = T_values - 273.15
        # Avoid temperatures outside the valid range for Antoine equation
        valid = (T_C >= 1) & (T_C <= 100.01)
        P_Antoine = 10**(A - B / (T_C[valid] + C))  # in mmHg
        P_Antoine_Pa = P_Antoine * 133.322  # Convert mmHg to Pa
        plt.plot(T_values[valid], P_Antoine_Pa, 'r--', label='Antoine Equation (Reference)')
        
        # Customize the plot
        plt.title('Saturation Pressure of Water Vapor vs Temperature')
        plt.xlabel('Temperature (K)')
        plt.ylabel('Saturation Pressure (Pa)')
        plt.yscale('log')  # Logarithmic scale for pressure
        plt.grid(True, which="both", ls="--")
        plt.legend()
        plt.tight_layout()
        plt.show()

if __name__ == "__main__":
    thermo = Thermodynamics()
    thermo.plot_saturation_pressure()
