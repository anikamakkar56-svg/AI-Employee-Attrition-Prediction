from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd

app = Flask(__name__)
CORS(app)

# Load trained model
model = joblib.load("model/model.pkl")


@app.route("/")
def home():
    return jsonify({
        "message": "AI Employee Attrition Prediction API Running 🚀"
    })


@app.route("/predict", methods=["POST"])
def predict():

    try:
        data = request.json

        df = pd.DataFrame([data])

        prediction = model.predict(df)[0]

        result = "Yes" if prediction == 1 else "No"

        return jsonify({
            "prediction": result
        })

    except Exception as e:
        return jsonify({
            "error": str(e)
        })


if __name__ == "__main__":
    app.run(debug=True)