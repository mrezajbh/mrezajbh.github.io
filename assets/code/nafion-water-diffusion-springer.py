# Diffusion of water in Nafion against water content and temperature, after Springer
# Mohammadreza Jahanbakhsh, December 2024; corrected on 22 December 2026
# https://mrezajbh.dk/project-pem-fuel-cell-model.html#water-diffusion
#
# Source: T. E. Springer, T. A. Zawodzinski and S. Gottesfeld, Journal of The Electrochemical Society 138, 2334-2342 (1991),
# doi:10.1149/1.2085971, as listed by R. Vetter and J. O. Schumacher, Journal of Power Sources 438, 227018 (2019), doi:10.1016/j.jpowsour.2019.227018, Table 3.
#
# Corrected: the reference temperature is 303 K, not 298.15 K (the values were 13.9% too high); the unit is cm2/s;
# the water content starts at 4, where the polynomial begins to hold.

import numpy as np
import matplotlib.pyplot as plt

def D_lambda(T, lam):
    """
    Compute D_lambda = exp[2416(1/303 - 1/T)]
                      * (2.563 - 0.33*lambda + 0.0264*lambda^2 - 0.000671*lambda^3)
                      * 1e-6
    
    Parameters
    ----------
    T   : float or 1D array
        Temperature in K
    lam : float or 1D array
       Water content λ
    
    Returns
    -------
    ndarray
        D_lambda array in cm²/s (broadcast to shape (nT, nLam) if T and lam are arrays)
    """
    # Convert T, lam to 1D numpy arrays
    T = np.atleast_1d(T)
    lam = np.atleast_1d(lam)
    
    # Reshape for broadcasting: (nT,1) × (1,nLam)
    T_2d = T[:, None]       # shape (nT, 1)
    lam_2d = lam[None, :]   # shape (1, nLam)

    # Temperature factor (corrected: 303 K instead of 298.15 K)
    temp_factor = np.exp(2416.0 * (1.0/303.0 - 1.0/T_2d))
    
    # Water content λ polynomial factor
    lam_factor = (2.563
                  - 0.33 * lam_2d
                  + 0.0264 * lam_2d**2
                  - 0.000671 * lam_2d**3)

    # Final result: shape (nT, nLam)
    return temp_factor * lam_factor * 1e-6

# 1) Plot D_lambda vs. T for 3 water contents
T_vals = np.linspace(303, 360, 200)  # 303 K to 360 K
Water_content_λ = [4, 8, 14]  # corrected: water molecules per sulfonic acid group, from 4

plt.figure(figsize=(7, 5))
for lam in Water_content_λ:
    D_vals = D_lambda(T_vals, lam).ravel()
    plt.plot(T_vals, D_vals, label=f'λ = {lam}')

plt.xlabel('Temperature (K)')
plt.ylabel('D(λ) (cm²/s)')
plt.title('D(λ) vs. Temperature for Several Water content λ')
plt.legend()
plt.grid(True)
plt.tight_layout()
plt.show()

# 2) Plot D_lambda vs. λ for 4 different temperatures
lam_vals = np.linspace(4, 14, 200)   # corrected: from 4
temperatures = [303, 320, 340, 360]  # K

plt.figure(figsize=(7, 5))
for T in temperatures:
    D_vals = D_lambda(T, lam_vals).ravel()
    plt.plot(lam_vals, D_vals, label=f'T = {T} K')

plt.xlabel('Water content λ')
plt.ylabel('D(λ) (cm²/s)')
plt.title('D(λ) vs. Water content λ for Several Temperatures')
plt.legend()
plt.grid(True)
plt.tight_layout()
plt.show()


# 1) Define the ranges for T and lambda
T_vals = np.linspace(303, 360, 100)    # 303 to 360 K (100 points)
lam_vals = np.linspace(4, 14, 100)     # corrected: 4 to 14 (100 points)

# 2) Compute the 2D array of D
D_grid = D_lambda(T_vals, lam_vals)    # shape = (100, 100)

# 3) Create a 2D mesh for plotting (must match shape (100,100))
#    Use indexing='ij' so that T_grid[i,j] = T_vals[i], lam_grid[i,j] = lam_vals[j].
T_grid, lam_grid = np.meshgrid(T_vals, lam_vals, indexing='ij') 

# Now T_grid.shape = (100, 100), lam_grid.shape = (100, 100), D_grid.shape = (100, 100).

# Plot the surface
fig = plt.figure(figsize=(8, 6))
ax = fig.add_subplot(111, projection='3d')

surf = ax.plot_surface(
    T_grid, 
    lam_grid,
    D_grid,
    cmap='viridis',
    edgecolor='none'
)
ax.set_xlabel('Temperature T (K)')
ax.set_ylabel('Water content λ')
ax.set_zlabel('D(λ) (cm²/s)')

fig.colorbar(surf, shrink=0.6, aspect=10, label='D(λ) (cm²/s)')
plt.title(r'$D_{\lambda}$ vs. Temperature and Water Content')
plt.tight_layout()
plt.show()
