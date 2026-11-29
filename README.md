# Smart HVAC AI

An AI-powered Smart HVAC system for monitoring and managing temperature across multiple storage zones.

## Project Overview

Smart HVAC uses a Machine Learning model to predict appropriate heating and cooling actions based on product requirements and current environmental conditions.

## Features

- Multi-zone temperature monitoring simulation.
- Machine Learning predictions using Random Forest.
- Temperature range validation.
- Automated heating and cooling recommendations.
- Interactive web dashboard.
- Training and testing datasets.

## Technologies

- Python
- Flask
- Scikit-learn
- Pandas
- NumPy
- HTML, CSS and JavaScript
- Jupyter Notebook

## Project Structure

- `app.py` - Main Flask application.
- `src/` - Prediction service and room simulator.
- `models/` - Trained Random Forest model.
- `data/` - Training, cleaned and testing datasets.
- `train_model.ipynb` - Model training notebook.
- `templates/` - HTML interface.
- `static/` - CSS and JavaScript files.

## Installation

1. Install Python 3.10 or later.
2. Open a terminal in the project directory.
3. Install dependencies:

   `pip install -r requirements.txt`

## Run

Start the application:

`python app.py`

Open the local address displayed in the terminal.

## Model Information

The project uses a Random Forest model for temperature-control predictions.

The reported model accuracy is based on the project's evaluation results and should be interpreted in the context of its dataset and testing methodology.

## Disclaimer

This is an educational AI project using simulated multi-zone HVAC conditions. It is not a certified industrial temperature-control system.

## License

This project is provided for educational purposes.
