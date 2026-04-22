from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import random

app = Flask(__name__)
CORS(app)

# =========================
# AI ROUTE (UNCHANGED)
# =========================

GEMINI_API_KEY = "AIzaSyD1vlDrsrkh9IWFknAb1OXxVm-9_tAQX08   "
GEMINI_URL = f"https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key={GEMINI_API_KEY}"

@app.route("/ask-ai", methods=["POST"])
def ask_ai():
    try:
        data = request.json
        question = data.get("question")

        payload = {
            "contents": [
                {
                    "parts": [
                        {"text": f"Explain clearly for pharmacy students:\n\n{question}"}
                    ]
                }
            ]
        }

        headers = {"Content-Type": "application/json"}
        response = requests.post(GEMINI_URL, headers=headers, json=payload)

        if response.status_code == 200:
            result = response.json()
            answer = result["candidates"][0]["content"]["parts"][0]["text"]
            return jsonify({"answer": answer})
        else:
            return jsonify({"error": response.text}), 500

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# =========================
# LAB SIMULATION ROUTES
# =========================

@app.route("/api/lab/blood-group", methods=["GET"])
def blood_group():
    groups = ["A+", "B+", "O+", "AB+", "A-", "B-", "O-", "AB-"]
    result = random.choice(groups)

    return jsonify({
        "value": result,
        "procedure": "Anti-A and Anti-B sera added. Agglutination observed.",
        "interpretation": f"Patient blood group is {result}."
    })


@app.route("/api/lab/hemoglobin", methods=["GET"])
def hemoglobin():
    value = round(random.uniform(10, 16), 1)
    status = "Normal" if 12 <= value <= 16 else "Low"

    return jsonify({
        "value": f"{value} g/dL",
        "normal_range": "12 – 16 g/dL",
        "status": status,
        "interpretation": "Hemoglobin level evaluated for anemia screening."
    })


@app.route("/api/lab/pulse", methods=["GET"])
def pulse():
    value = random.randint(60, 100)

    return jsonify({
        "value": f"{value} BPM",
        "normal_range": "60 – 100 BPM",
        "status": "Normal" if 60 <= value <= 100 else "Abnormal",
        "interpretation": "Pulse rate indicates cardiovascular condition."
    })

@app.route("/api/lab/blood-group-guided", methods=["GET"])
def blood_group_guided():
    import random

    # Define possible blood groups and reaction patterns
    blood_groups = {
        "A+": {"Anti-A": "+", "Anti-B": "-", "Anti-D": "+"},
        "B+": {"Anti-A": "-", "Anti-B": "+", "Anti-D": "+"},
        "AB+": {"Anti-A": "+", "Anti-B": "+", "Anti-D": "+"},
        "O+": {"Anti-A": "-", "Anti-B": "-", "Anti-D": "+"},
        "A-": {"Anti-A": "+", "Anti-B": "-", "Anti-D": "-"},
        "B-": {"Anti-A": "-", "Anti-B": "+", "Anti-D": "-"},
        "AB-": {"Anti-A": "+", "Anti-B": "+", "Anti-D": "-"},
        "O-": {"Anti-A": "-", "Anti-B": "-", "Anti-D": "-"},
    }

    group = random.choice(list(blood_groups.keys()))

    return jsonify({
        "group": group,
        "reactions": blood_groups[group],
        "interpretation": f"The blood group is {group} based on observed agglutination pattern."
    })

if __name__ == "__main__":
    app.run(debug=True)
