import joblib

model = joblib.load("model/model.pkl")

def predict_employee(data):
    prediction = model.predict([data])
    return prediction[0]