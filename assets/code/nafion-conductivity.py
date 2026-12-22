# Water content, conductivity and ohmic loss of a Nafion membrane, after Springer
# Mohammadreza Jahanbakhsh, October 2024; corrected on 22 December 2026
# https://mrezajbh.dk/project-pem-electrolyzer-ohmic-overpotential.html#membrane
#
# Source: T. E. Springer, T. A. Zawodzinski and S. Gottesfeld, Journal of The Electrochemical Society 138, 2334-2342 (1991),
# doi:10.1149/1.2085971. Conductivity as listed by R. Vetter and J. O. Schumacher, Journal of Power Sources 438, 227018 (2019), doi:10.1016/j.jpowsour.2019.227018, Table 2;
# water content as listed by E. J. F. Dickinson and G. Smith, Membranes 10, 310 (2020), doi:10.3390/membranes10110310, equation 21: measured at 30 °C,
# and commonly used at the temperatures of fuel cells too.
#
# Corrected: the temperature term is exp(1268 (1/303 - 1/T)), which is 10.5 kJ/mol; the code had 15 kJ/mol.
# The factor 1 + 0.0026 (T - 303.15) on the water content has no source and is gone. The conductivity was 46% too high at 80 °C and full humidity.
# Left out: the electrode and plate resistances, whose factors have no source.

import numpy as np
import matplotlib.pyplot as plt

class PhysicalConstants:
    """Physical and electrochemical constants"""
    def __init__(self):
        # Fundamental constants (unchanged)
        self.F = 96485.33212  # Faraday constant (C/mol)
        self.R = 8.31446261815324  # Universal gas constant (J/mol⋅K)
        self.k_b = 1.380649e-23  # Boltzmann constant (J/K)
        self.e = 1.602176634e-19  # Elementary charge (C)
        self.N_A = 6.02214076e23  # Avogadro constant (1/mol)

class MaterialProperties:
    """Properties of common membrane and electrode materials"""
    def __init__(self):
        # Nafion membrane properties
        self.lambda_base = 14  # Base water content (mol H2O/mol SO3-)
        self.EW = 1100  # Equivalent weight (g/mol)
        self.rho_dry = 2.0  # Dry density (g/cm³)


class EnhancedOhmicModel(PhysicalConstants, MaterialProperties):
    def __init__(self, t_mem=50e-6, T_cell=353.15):
        PhysicalConstants.__init__(self)
        MaterialProperties.__init__(self)
        
        self.t_mem = t_mem  # Membrane thickness (m)
        self.T_cell = T_cell  # Cell temperature (K)
        
    def water_uptake(self, RH=0.99, T=353.15):
        """Calculate membrane water uptake based on RH and temperature
        
        Args:
            RH (float): Relative humidity (0-1)
            T (float): Temperature (K)
        Returns:
            float: Water content (λ)
        """
        # corrected: no temperature factor, it had no source
        return 0.043 + 17.81 * RH - 39.85 * RH**2 + 36.0 * RH**3
    
    def membrane_conductivity(self, T, RH=0.99):
        """Calculate membrane ionic conductivity
        
        Args:
            T (float): Temperature (K)
            RH (float): Relative humidity (0-1)
        Returns:
            float: Ionic conductivity (S/m) - Changed from S/cm
        """
        lambda_m = self.water_uptake(RH, T)
        
        sigma_0 = (0.005139 * lambda_m - 0.00326) * 100  # Convert to S/m
        
        return sigma_0 * np.exp(1268 * (1/303 - 1/T))  # corrected: the temperature term of Springer (1268 K = 10.5 kJ/mol)
    
    def membrane_resistance(self, T, RH=0.99):
        """Calculate area-specific membrane resistance
        
        Args:
            T (float): Temperature (K)
            RH (float): Relative humidity (0-1)
        Returns:
            float: Area-specific resistance (Ω⋅m²)
        """
        return self.t_mem / self.membrane_conductivity(T, RH)
    
    def ohmic_overpotential(self, current_density, T, RH=0.99):
        """Calculate the ohmic overpotential of the membrane
        
        Args:
            current_density (float): Current density (A/cm²)
            T (float): Temperature (K)
            RH (float): Relative humidity (0-1)
        Returns:
            float: Ohmic overpotential (V)
        """
        # Convert current density from A/cm² to A/m²
        current_density_SI = current_density * 10000  
        
        return current_density_SI * self.membrane_resistance(T, RH)  # corrected: the membrane only


if __name__ == "__main__":
    model = EnhancedOhmicModel()
    RH = np.linspace(0.2, 1.0, 100)
    i = np.linspace(0, 2, 50)  # A/cm²
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 5))
    for T in (303.15, 333.15, 353.15):
        ax1.plot(RH * 100, model.membrane_conductivity(T, RH), label=f'{T:.0f} K')
        ax2.plot(i, 1000 * model.ohmic_overpotential(i, T, 1.0), label=f'{T:.0f} K')
    ax1.set_xlabel('Relative humidity (%)')
    ax1.set_ylabel('Conductivity (S/m)')
    ax2.set_xlabel('Current density (A/cm²)')
    ax2.set_ylabel('Ohmic overpotential of the membrane (mV)')
    for ax in (ax1, ax2):
        ax.grid(True)
        ax.legend()
    plt.tight_layout()
    plt.show()
