# Diffusion of water in Nafion against water content and temperature
# Mohammadreza Jahanbakhsh, December 2024
# https://mrezajbh.dk/project-pem-fuel-cell-model.html#water-diffusion
#
# Source: A. Goshtasbi, B. L. Pence and T. Ersal, Journal of The Electrochemical Society 163, F1412-F1432 (2016),
# doi:10.1149/2.0871613jes, equation 20, with the fit of V. Liso et al., International Journal of Hydrogen Energy 41, 3079-3092 (2016),
# doi:10.1016/j.ijhydene.2015.10.095.
#
# Checked on 22 December 2026: all five constants equal equation 20 of the paper.

import numpy as np
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d import Axes3D

def calculate_diffusivity(lambda_val, T):
    # Constants from the equation
    A = 5.39e-6
    B = 2.7e-3
    C = 2.6225
    D = 0.8728
    E = -3343
    
    # Calculate each term
    term1 = A * (1 + B * lambda_val**2)
    term2 = (1 + np.tanh((lambda_val - C) / D))
    term3 = np.exp(E / T)
    
    return term1 * term2 * term3

# Create meshgrid for lambda and temperature values
lambda_values = np.linspace(4, 12, 100)
temp_values = np.linspace(303.15, 363.15, 100)
Lambda, Temp = np.meshgrid(lambda_values, temp_values)

# Calculate diffusivity for each point
D_values = np.zeros_like(Lambda)
for i in range(len(temp_values)):
    for j in range(len(lambda_values)):
        D_values[i,j] = calculate_diffusivity(Lambda[i,j], Temp[i,j])

# Create figure with subplots
fig = plt.figure(figsize=(18, 6))

# 1. 3D Surface Plot
ax1 = fig.add_subplot(131, projection='3d')
surf = ax1.plot_surface(Lambda, Temp, D_values, 
                       cmap='viridis',
                       rstride=1, cstride=1,
                       linewidth=0, antialiased=True)
ax1.set_xlabel('λ (Water Content)')
ax1.set_ylabel('Temperature (K)')
ax1.set_zlabel('Diffusivity (m²/s)')
ax1.set_title('3D Surface Plot of Water Diffusivity')
plt.colorbar(surf, ax=ax1, label='Diffusivity (m²/s)')
ax1.view_init(elev=30, azim=45)

# 2. Diffusivity vs Lambda at different temperatures
ax2 = fig.add_subplot(132)
selected_temps = [303.15, 323.15, 343.15, 363.15]
for temp in selected_temps:
    diffusivity = [calculate_diffusivity(l, temp) for l in lambda_values]
    ax2.plot(lambda_values, diffusivity, label=f'{temp:.1f}K')
ax2.set_xlabel('λ (Water Content)')
ax2.set_ylabel('Diffusivity (m²/s)')
ax2.set_title('Diffusivity vs Water Content\nat Different Temperatures')
ax2.legend()
ax2.grid(True)

# 3. Diffusivity vs Temperature at different lambda values
ax3 = fig.add_subplot(133)
selected_lambdas = [4, 6, 8, 10, 12]
for lambda_val in selected_lambdas:
    diffusivity = [calculate_diffusivity(lambda_val, t) for t in temp_values]
    ax3.plot(temp_values, diffusivity, label=f'λ={lambda_val}')
ax3.set_xlabel('Temperature (K)')
ax3.set_ylabel('Diffusivity (m²/s)')
ax3.set_title('Diffusivity vs Temperature\nat Different Water Contents')
ax3.legend()
ax3.grid(True)

plt.tight_layout()
plt.show()
