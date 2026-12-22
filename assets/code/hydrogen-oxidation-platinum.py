# Hydrogen oxidation on platinum: current and hydrogen coverage after the Heyrovsky-Volmer mechanism
# Mohammadreza Jahanbakhsh, December 2024
# https://mrezajbh.dk/project-pem-fuel-cell-model.html#hydrogen-oxidation
#
# Source: C. M. Zalitis, J. Sharman, E. Wright and A. R. Kucernak, Electrochimica Acta 176, 763-776 (2015),
# doi:10.1016/j.electacta.2015.06.146, equations 16 and 17, and Table 3, Global Fit 2.
#
# Checked on 22 December 2026: at 298 K the slope of the curve gives an exchange current density of 101.6 mA per cm2 of platinum, the paper gives 101.
# The paper fitted overpotentials of up to 10 mV between 278 and 333 K. The current counts per cm2 of platinum, not per cm2 of cell.
# Left out: a printed line named "Exchange current density" that showed the net current at 0 V, which is always 0.

import numpy as np
import matplotlib.pyplot as plt

class HeyrovskyVolmerModel:
    """
    Implementation of Heyrovsky-Volmer kinetics for hydrogen oxidation reaction
    Based on C.M. Zalitis et al. / Electrochimica Acta 176 (2015) 763-776
    """
    def __init__(self):
        # Constants
        self.F = 96485  # Faraday constant (C/mol)
        self.R = 8.314  # Gas constant (J/mol/K)
        
        # Model parameters from Table 3 (Global Fit 2)
        self.K = 2.6  # Ratio of forward/reverse rate constants
        self.k1_eq = 1.79e-6  # Rate constant (mol/cm²/s)
        self.k2_eq = 1.19e-6  # Rate constant (mol/cm²/s)
        self.alpha = 0.5  # Transfer coefficient
        self.Ea = 15.5e3  # Activation energy (J/mol)

    
        
    def _get_f(self, T):
        """Calculate F/RT"""
        return self.F / (self.R * T)

    
    
    def theta_H(self, eta, T=298, aH2=1.0, aH=1.0):
        """
        Calculate hydrogen coverage (θH) using Eq. 16
        
        Parameters:
        -----------
        eta : float or array
            Overpotential (V)
        T : float
            Temperature (K)
        aH2 : float
            Hydrogen activity
        aH : float
            Proton activity
        """
        f = self._get_f(T)
        
        num = self.k1_eq * aH2 * np.exp(self.alpha*f*eta) + \
              self.k2_eq/self.K * np.exp(-(1-self.alpha)*f*eta)
        
        denom = (self.k1_eq * aH2 + self.k2_eq) * np.exp(self.alpha*f*eta) + \
                (self.K*self.k1_eq * aH2 + self.k2_eq/self.K) * np.exp(-(1-self.alpha)*f*eta)
        
        return num/denom
    
    def current_density(self, eta, T=298, aH2=1.0, aH=1.0):
        """
        Calculate current density (j) using Eq. 17
        
        Parameters:
        -----------
        eta : float or array
            Overpotential (V)
        T : float
            Temperature (K)
        aH2 : float
            Hydrogen activity
        aH : float
            Proton activity
            
        Returns:
        --------
        j : float or array
            Current density (A/cm²)
        """
        f = self._get_f(T)
        theta = self.theta_H(eta, T, aH2, aH)
        
        # Temperature correction using Arrhenius equation
        k_temp = np.exp(-self.Ea/self.R * (1/T - 1/298))
        
        j = self.F * k_temp * (
            (self.k1_eq * aH2 * (1 - theta) + self.k2_eq * theta) * 
            np.exp(self.alpha*f*eta) -
            (self.K*self.k1_eq * aH2 * theta + self.k2_eq/self.K * (1-theta)) * 
            np.exp(-(1-self.alpha)*f*eta)
        )
        
        return j
    
    def plot_polarization(self, eta_range=None, T=298, aH2=1.0, aH=1.0):
        """
        Plot polarization curve
        """
        if eta_range is None:
            eta_range = np.linspace(-0.01, 0.01, 100)
            
        j = self.current_density(eta_range, T, aH2, aH)
        
        plt.figure(figsize=(8,6))
        plt.plot(eta_range*1000, j*1000)  # Convert to mV and mA/cm²
        plt.xlabel('Overpotential (mV)')
        plt.ylabel('Current Density (mA/cm²)')
        plt.grid(True)
        plt.title(f'T={T}K, aH2={aH2}, aH={aH}')
        
        return plt.gca()

# Example usage:
if __name__ == "__main__":
    model = HeyrovskyVolmerModel()
    
    # Basic polarization curve
    model.plot_polarization()
    plt.show()
    
    # Temperature effect
    temperatures = [298, 313, 333]
    eta = np.linspace(-0.01, 0.01, 100)
    
    plt.figure(figsize=(8,6))
    for T in temperatures:
        j = model.current_density(eta, T)
        plt.plot(eta*1000, j*1000, label=f'{T}K')
    
    plt.xlabel('Overpotential (mV)')
    plt.ylabel('Current Density (mA/cm²)')
    plt.grid(True)
    plt.legend()
    plt.title('Temperature Effect')
    plt.show()
    
    # Concentration effect
    concentrations = [0.1, 1.0, 10.0]
    plt.figure(figsize=(8,6))
    for c in concentrations:
        j = model.current_density(eta, aH2=c)
        plt.plot(eta*1000, j*1000, label=f'aH2={c}')
    
    plt.xlabel('Overpotential (mV)')
    plt.ylabel('Current Density (mA/cm²)')
    plt.grid(True)
    plt.legend()
    plt.title('Hydrogen Activity Effect')
    plt.show()
