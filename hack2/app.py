from flask import Flask, render_template, request, jsonify
import joblib

app = Flask(__name__)

# Load trained model
model = joblib.load("student_model.pkl")


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/predict", methods=["POST"])
def predict():

    data = request.get_json()

    attendance = float(data["attendance"])
    study_hours = float(data["study_hours"])
    assignment_score = float(data["assignment_score"])
    quiz_score = float(data["quiz_score"])
    previous_score = float(data["previous_score"])

    features = [[
        attendance,
        study_hours,
        assignment_score,
        quiz_score,
        previous_score
    ]]

    prediction = model.predict(features)[0]

    prediction = round(max(0, min(100, prediction)), 2)

    # Risk classification
    if prediction >= 75:
        risk = "Low Risk"
    elif prediction >= 50:
        risk = "Medium Risk"
    else:
        risk = "High Risk"

    # Recommendation
    if prediction >= 85:
        recommendation = "Excellent performance. Maintain your current study routine."
    elif prediction >= 70:
        recommendation = "Good progress. Focus more on weak subjects and practice regularly."
    elif prediction >= 50:
        recommendation = "Performance needs improvement. Increase study time and complete assignments."
    else:
        recommendation = "High attention required. Follow a personalized study plan and seek teacher support."

    return jsonify({
        "predicted_score": prediction,
        "risk": risk,
        "recommendation": recommendation
    })


if __name__ == "__main__":
    app.run(debug=True)