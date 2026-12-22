# Best operating point of an alkylation unit, test problem 114 of Hock and Schittkowski
# Mohammadreza Jahanbakhsh, November 2024; corrected on 22 December 2026
# https://mrezajbh.dk/publications.html#models
#
# Source: W. Hock and K. Schittkowski, Test Examples for Nonlinear Programming Codes, Springer (1981), problem 114, doi:10.1007/978-3-642-48320-2,
# as written out in the file HS114.SIF of the CUTEst collection.
#
# Corrected: the equation for the acid strength was missing. The four regression equations hold within a band (0.99 to 1/0.99, for the
# acid dilution factor 0.9 to 1/0.9), the code fixed them at one value. The acid dilution factor starts at 1.2, not at 0.01.
# Test: the published optimum is a profit of 1768.807 dollars per day; the code gave 2549.8.

import numpy as np
from scipy.optimize import minimize



process_params = {
    'C1': 0.063,
    'C2': 5.04,
    'C3': 0.035,
    'C4': 10.0,
    'C5': 3.36,
    'd4' : 0.99,  # corrected: each regression holds between d and 1/d
    'd7' : 0.99,
    'd9' : 0.9,
    'd10': 0.99
}


def objective(x, params):
    return -(params['C1'] * x[3] * x[6] - params['C2'] * x[0] - params['C3'] * x[1] - 
            params['C4'] * x[2] - params['C5'] * x[4])


def constraints(params):
    cons = []
    
    # Equality constraints
    cons.append({
        'type': 'eq',
        'fun': lambda x: x[4] - (1.22 * x[3] - x[0])
    })
    
    cons.append({
        'type': 'eq',
        'fun': lambda x: x[7] - (x[1] + x[4]) / x[0]
    })
    
    # corrected: acid strength, this equation was missing
    cons.append({
        'type': 'eq',
        'fun': lambda x: x[5] - 98000 * x[2] / (x[3] * x[8] + 1000 * x[2])
    })
    
    # Inequality constraints, corrected: the upper limit is 1/d
    cons.append({
        'type': 'ineq',
        'fun': lambda x: (x[0] * (1.12 + 0.13167 * x[7] - 0.00667 * x[7]**2)) - params['d4'] * x[3]
    })
    cons.append({
        'type': 'ineq',
        'fun': lambda x: -(x[0] * (1.12 + 0.13167 * x[7] - 0.00667 * x[7]**2)) + x[3] / params['d4']
    })
    
    cons.append({
        'type': 'ineq',
        'fun': lambda x: (86.35 + 1.098 * x[7] - 0.038 * x[7]**2 + 0.325 * (x[5] - 89)) - params['d7'] * x[6]
    })
    cons.append({
        'type': 'ineq',
        'fun': lambda x: -(86.35 + 1.098 * x[7] - 0.038 * x[7]**2 + 0.325 * (x[5] - 89)) + x[6] / params['d7']
    })
    
    cons.append({
        'type': 'ineq',
        'fun': lambda x: (35.82 - 0.222 * x[9]) - params['d9'] * x[8]
    })
    cons.append({
        'type': 'ineq',
        'fun': lambda x: -(35.82 - 0.222 * x[9]) + x[8] / params['d9']
    })
    
    cons.append({
        'type': 'ineq',
        'fun': lambda x: (-133 + 3 * x[6]) - params['d10'] * x[9]
    })
    cons.append({
        'type': 'ineq',
        'fun': lambda x: -(-133 + 3 * x[6]) + x[9] / params['d10']
    })
    
    return cons



def solve_optimization():
    
    params = process_params

    bounds = [
        (1e-5, 2000),  # x1: Olefin feed
        (1e-5, 16000), # x2: Isobutane recycle
        (1e-5, 120),   # x3: Acid addition rate
        (1e-5, 5000),  # x4: Alkylate yield
        (1e-5, 2000),  # x5: Isobutane makeup
        (85, 93),      # x6: Acid strength
        (90, 95),      # x7: Motor octane number
        (3, 12),       # x8: External isobutane-to-olefin ratio
        (1.2, 4),      # x9: Acid dilution factor (corrected: from 1.2)
        (145, 162)     # x10: F-4 performance number
    ]
    
    # Initial guess
    x0 = [1745, 12000, 110, 3048, 1974, 89.2, 92.8, 8, 3.6, 145]
    
    # Solve
    result = minimize(
        objective,
        x0,
        args=(params,),
        method='SLSQP',
        bounds=bounds,
        constraints=constraints(params),
        options={'maxiter': 1000}
    )
    
    return result


    
result = solve_optimization()

var_names = ['Olefin feed', 'Isobutane recycle', 'Acid addition rate', 
                 'Alkylate yield', 'Isobutane makeup', 'Acid strength',
                 'Motor octane number', 'Isobutane-to-olefin ratio', 
                 'Acid dilution factor', 'F-4 performance number']
    
for name, value in zip(var_names, result.x):
    print(f"{name}: {value:}")
    
# Calculate optimal profit
params = process_params
profit = objective(result.x, params) * -1       
print(f"\nOptimal Daily Profit: ${profit:}")
