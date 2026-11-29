import joblib
import pandas as pd


# Load trained model
model = joblib.load("models/random_forest.pkl")


def predict_action(
    zone_id,
    product_type,
    min_temp,
    max_temp,
    current_temp
):
    # Calculate engineered feature
    range_size = max_temp - min_temp
    if range_size == 0:
        relative_position = 0.5
    else:
        relative_position = (current_temp - min_temp) / range_size

    # Prepare input
    data = pd.DataFrame([{
        "zone_id": zone_id,
        "product_type": product_type,
        "min_temp": min_temp,
        "max_temp": max_temp,
        "current_temp": current_temp,
        "relative_position":relative_position
    }])

    # Predict
    prediction = model.predict(data)[0]

    return int(prediction)