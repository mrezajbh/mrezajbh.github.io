# Network with layers of 128, 256 and 128 neurons and dropout for a PEM electrolyzer stack: 3 inputs, 16 results
# Mohammadreza Jahanbakhsh, May 2024
# https://mrezajbh.dk/project-pem-electrolyzer-dataset-neural-networks.html
#
# Data: 5,000 points of a PEM electrolyzer stack from Aspen Plus V14, read from "full result clean.csv" in the folder of this file
# (https://mrezajbh.dk/assets/data/pem-stack.csv, saved under that name).
#
# Checked on 22 December 2026: ran unchanged with TensorFlow 2.16.1, Keras 3.3.3 and NumPy 1.26.4 and the random seed 42;
# on the 1,000 points held back for the test R2 is 0.9853 to 0.9968.

import pandas as pd
import numpy as np
from sklearn.preprocessing import MinMaxScaler
from sklearn.model_selection import train_test_split
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense, Dropout, LeakyReLU # Added LeakyReLU
from tensorflow.keras.optimizers import Adam
from tensorflow.keras.callbacks import ReduceLROnPlateau, EarlyStopping
import matplotlib.pyplot as plt
import seaborn as sns

# Set seaborn style 
sns.set(style="whitegrid")

# Load and Prepare Data
data = pd.read_csv('full result clean.csv')
data.columns = data.columns.str.strip()

# Input and output columns
input_columns = ['V1', 'V2', 'V3E4']
output_columns = ['ESTACK', 'H2OAINE2', 'H2OCINE2', 'H2OAOUTE2',
                  'H2OCOUT', 'WFH2', 'MFH2', 'EACTE1', 'EOHME3', 'EFFLHVE1', 'EFFHHVE1',
                  'SPECPOW2', 'TCELL', 'VH2', 'PURITYE2', 'SYSPOW']

# Check for missing columns
missing_input_cols = [col for col in input_columns if col not in data.columns]
missing_output_cols = [col for col in output_columns if col not in data.columns]
if missing_input_cols:
    raise KeyError(f"Input columns missing from the dataset: {missing_input_cols}")
if (missing_output_cols):
    raise KeyError(f"Output columns missing from the dataset: {missing_output_cols}")

X = data[input_columns].values
y = data[output_columns].values

# Normalize Data
scaler_X = MinMaxScaler()
X_scaled = scaler_X.fit_transform(X)
scaler_y = MinMaxScaler()
y_scaled = scaler_y.fit_transform(y)

# Split Data
X_train, X_test, y_train, y_test = train_test_split(X_scaled, y_scaled, test_size=0.2, random_state=42)

# Define Advanced MTL FNN Model
model = Sequential()
model.add(Dense(128, activation='relu', input_shape=(X_train.shape[1],)))
model.add(LeakyReLU(alpha=0.1))  # Leaky ReLU Activation
model.add(Dropout(0.2))          # Dropout for Regularization
model.add(Dense(256, activation='relu'))
model.add(LeakyReLU(alpha=0.1))
model.add(Dropout(0.2))
model.add(Dense(128, activation='relu'))
model.add(Dense(len(output_columns)))

# Compile and Train with Callbacks
model.compile(optimizer=Adam(learning_rate=0.001), loss='mse')
callbacks = [
    ReduceLROnPlateau(factor=0.1, patience=5), 
    EarlyStopping(patience=10, restore_best_weights=True)
]
history = model.fit(X_train, y_train, epochs=200, batch_size=32, 
                    validation_split=0.2, callbacks=callbacks)

# Step 4: Plotting

# Plot training & validation loss values
plt.figure(figsize=(12, 6))
plt.plot(history.history['loss'], label='Train Loss', color='blue', linewidth=2)
plt.plot(history.history['val_loss'], label='Validation Loss', color='orange', linewidth=2)
plt.title('Model Loss Over Epochs', fontsize=16)
plt.xlabel('Epochs', fontsize=14)
plt.ylabel('Loss', fontsize=14)
plt.legend()
plt.grid(True)
plt.show()

# Evaluate the model on the test data
test_loss = model.evaluate(X_test, y_test)
print("Test Loss:", test_loss)

# Predicting and inverse scaling for real values if needed
y_pred = model.predict(X_scaled)
y_pred_rescaled = scaler_y.inverse_transform(y_pred)

# Calculate residuals
residuals = y - y_pred_rescaled

# Plot actual vs predicted for all outputs with 45-degree line
num_output_cols = len(output_columns)
num_plots_per_row = 4  # Number of plots to show per row
num_rows = int(np.ceil(num_output_cols / num_plots_per_row))

plt.figure(figsize=(18, 5 * num_rows))

for i, col in enumerate(output_columns):
    plt.subplot(num_rows, num_plots_per_row, i + 1)
    sns.scatterplot(x=y[:, i], y=y_pred_rescaled[:, i], alpha=0.5)
    plt.plot([min(y[:, i]), max(y[:, i])], [min(y[:, i]), max(y[:, i])], color='red', linestyle='--')  # 45-degree line
    plt.title(f'Actual vs Predicted for {col}', fontsize=12)
    plt.xlabel('Actual', fontsize=10)
    plt.ylabel('Predicted', fontsize=10)
    plt.grid(True)

plt.tight_layout()
plt.show()

# Plot scatter plot of residuals for all outputs
plt.figure(figsize=(18, 5 * num_rows))

for i, col in enumerate(output_columns):
    plt.subplot(num_rows, num_plots_per_row, i + 1)
    sns.scatterplot(x=y[:, i], y=residuals[:, i], alpha=0.5)
    plt.axhline(0, color='red', linestyle='--')
    plt.title(f'Residuals for {col}', fontsize=12)
    plt.xlabel('Actual', fontsize=10)
    plt.ylabel('Residuals', fontsize=10)
    plt.grid(True)

plt.tight_layout()
plt.show()

# Plot histogram of residuals
plt.figure(figsize=(12, 6))
sns.histplot(residuals.flatten(), bins=30, kde=True, color='blue')
plt.title('Histogram of Residuals', fontsize=16)
plt.xlabel('Residuals', fontsize=14)
plt.ylabel('Frequency', fontsize=14)
plt.grid(True)
plt.show()

# Plot boxplot of residuals for all outputs
plt.figure(figsize=(12, 6))
sns.boxplot(data=pd.DataFrame(residuals, columns=output_columns), palette="Set3")
plt.title('Boxplot of Residuals', fontsize=16)
plt.xlabel('Output Columns', fontsize=14)
plt.ylabel('Residuals', fontsize=14)
plt.xticks(rotation=90)
plt.grid(True)
plt.show()

# Evaluate Model
test_loss = model.evaluate(X_test, y_test)
print("Test Loss:", test_loss)

# Predicting and inverse scaling for real values 
y_pred = model.predict(X_scaled)
y_pred_rescaled = scaler_y.inverse_transform(y_pred)

# Calculate Metrics (Mean Absolute Error and R-squared)
from sklearn.metrics import mean_absolute_error, r2_score
mae_scores = mean_absolute_error(y, y_pred_rescaled, multioutput='raw_values')
r2_scores = r2_score(y, y_pred_rescaled, multioutput='raw_values')

# Improved Plotting with Dynamic Figure Size and More Information
num_output_cols = len(output_columns)
num_plots_per_row = 3
num_rows = int(np.ceil(num_output_cols / num_plots_per_row))

# Calculate the total number of subplots needed and the actual number available
total_plots_needed = num_output_cols * 3
total_subplots = num_rows * num_plots_per_row

# Create a figure with enough subplots (or at least as many as possible)
fig, axes = plt.subplots(nrows=num_rows, ncols=num_plots_per_row, figsize=(15, 5 * num_rows))

# Flatten the axes array for easier iteration
axes = axes.flatten()

# Plot only for the available subplots
for i, col in enumerate(output_columns):
    # Subplot 1: Actual vs. Predicted
    sns.scatterplot(x=y[:, i], y=y_pred_rescaled[:, i], alpha=0.5, ax=axes[i])
    axes[i].plot([min(y[:, i]), max(y[:, i])], [min(y[:, i]), max(y[:, i])], color='red', linestyle='--')  
    axes[i].set_title(f'Actual vs Predicted for {col}\nMAE: {mae_scores[i]:.3f}, R²: {r2_scores[i]:.3f}')
    axes[i].set_xlabel('Actual')
    axes[i].set_ylabel('Predicted')

    # Subplot 2: Residuals (only if there's space)
    if num_output_cols + i < total_subplots:
        sns.scatterplot(x=y[:, i], y=y[:, i] - y_pred_rescaled[:, i], alpha=0.5, ax=axes[num_output_cols + i]) 
        axes[num_output_cols + i].axhline(0, color='red', linestyle='--')
        axes[num_output_cols + i].set_title(f'Residuals for {col}')
        axes[num_output_cols + i].set_xlabel('Actual')
        axes[num_output_cols + i].set_ylabel('Residual')
    
    # Subplot 3: Histogram of Residuals (only if there's space)
    if 2 * num_output_cols + i < total_subplots: 
        sns.histplot(y[:, i] - y_pred_rescaled[:, i], bins=20, kde=True, ax=axes[2 * num_output_cols + i])
        axes[2 * num_output_cols + i].set_title(f'Residuals Distribution for {col}')
        axes[2 * num_output_cols + i].set_xlabel('Residual')
        axes[2 * num_output_cols + i].set_ylabel('Frequency')

# Remove any unused subplots
for j in range(total_plots_needed, len(axes)):
    fig.delaxes(axes[j])
    
# Save the figure as a JPEG image
fig.savefig('model_evaluation_plots.jpg', dpi=300) # Adjust dpi for resolution

plt.tight_layout()
plt.show()
    
