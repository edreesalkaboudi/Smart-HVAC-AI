from flask import Flask, request, jsonify, render_template

from src.prediction_service import predict_action
from src.room_simulator import update_temperature


app = Flask(__name__)


# =========================================================
# Home Page
# =========================================================

@app.route("/")
def home():
    return render_template("index.html")


# =========================================================
# Prediction API
# =========================================================

@app.route("/predict", methods=["POST"])
def predict():

    data = request.get_json()

    zone_id = int(data["zone_id"])
    product_type = data["product_type"]

    min_temp = float(data["min_temp"])
    max_temp = float(data["max_temp"])

    current_temp = float(data["current_temp"])


    # -----------------------------------------------------
    # AI Agent Prediction
    # -----------------------------------------------------

    action = predict_action(
        zone_id,
        product_type,
        min_temp,
        max_temp,
        current_temp
    )


    # -----------------------------------------------------
    # Temperature Simulation
    # -----------------------------------------------------

    new_temperature = update_temperature(
        current_temp,
        action
    )


    # -----------------------------------------------------
    # Convert Action Number
    # -----------------------------------------------------

    action_names = {

        0: "OFF",

        1: "HEATING",

        2: "COOLING"
    }


    # -----------------------------------------------------
    # Response
    # -----------------------------------------------------

    return jsonify({

        "zone_id": zone_id,

        "current_temp": current_temp,

        "new_temperature": new_temperature,

        "action": action,

        "action_name": action_names[action],

        "min_temp": min_temp,

        "max_temp": max_temp
    })


# =========================================================
# Run Application
# =========================================================

if __name__ == "__main__":

    app.run(
        debug=True,
        host="127.0.0.1",
        port=5000
    )