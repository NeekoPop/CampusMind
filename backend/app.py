from flask import Flask, jsonify, request
from flask_cors import CORS
from groq import Groq
from dotenv import load_dotenv
import os
import PyPDF2

load_dotenv()

app = Flask(__name__)
CORS(app)

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

@app.route("/")
def home():
    return "CampusMind Backend Running!"


# =========================
# GENERATE AI TEXT
# =========================
@app.route("/generate", methods=["POST"])
def generate():

    data = request.json
    prompt = data["prompt"]

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",

        temperature=0.3,

        max_tokens=700,

        messages=[
            {
                "role": "system",
                "content":
                """
                You are CampusMind AI,
                an academic assistant for students.

                Your job is to:
                - summarize study material
                - explain concepts simply
                - help students learn faster
                - answer educational questions clearly

                Use markdown formatting.
                Use headings, bullet points,
                and clean explanations.
                """
            },

            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return jsonify({
        "result":
        response.choices[0].message.content
    })


# =========================
# UPLOAD PDF & SUMMARIZE
# =========================
@app.route("/upload-pdf", methods=["POST"])
def upload_pdf():

    file = request.files["pdf"]

    pdf_reader = PyPDF2.PdfReader(file)

    text = ""

    for page in pdf_reader.pages:

        extracted = page.extract_text()

        if extracted:
            text += extracted

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",

        temperature=0.3,

        max_tokens=700,

        messages=[
            {
                "role": "system",
                "content":
                """
                You are CampusMind AI,
                an academic assistant.

                Summarize study material clearly
                using markdown formatting.
                """
            },

            {
                "role": "user",
                "content":
                f"Summarize this material:\n\n{text}"
            }
        ]
    )

    return jsonify({
        "result":
        response.choices[0].message.content
    })


# =========================
# GENERATE QUIZ
# =========================
@app.route("/generate-quiz", methods=["POST"])
def generate_quiz():

    data = request.json

    material = data["prompt"]

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",

        temperature=0.3,

        max_tokens=1000,

        messages=[
            {
                "role": "system",
                "content":
                """
                You are CampusMind AI.

                Generate educational quizzes
                from study material.

                Use markdown formatting.

                Create:
                - 5 multiple choice questions
                - answer keys
                - clear formatting

                IMPORTANT RULES:
                - Generate exactly 5 questions
                - Each answer option MUST be on a separate line
                - Add line breaks between A, B, C, and D
                - Never combine options into one paragraph

                FORMAT EXAMPLE:

                ## Question 1

                What is AI?

                A. Artificial Intelligence

                B. Computer Network

                C. Database System

                D. Operating System

                **Answer:** A
                """
            },

            {
                "role": "user",
                "content":
                f"Generate quiz from this material:\n\n{material}"
            }
        ]
    )

    return jsonify({
        "result":
        response.choices[0].message.content
    })


# =========================
# GENERATE FLASHCARDS
# =========================
@app.route("/generate-flashcards", methods=["POST"])
def generate_flashcards():

    data = request.json

    material = data["prompt"]

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",

        temperature=0.3,

        max_tokens=1000,

        messages=[
            {
                "role": "system",
                "content":
                """
                You are CampusMind AI.

                Generate educational flashcards
                from study material.

                Use markdown formatting.

                IMPORTANT RULES:
                - Generate exactly 5 flashcards
                - Use question and answer format
                - Make explanations short and clear

                FORMAT EXAMPLE:

                ## Flashcard 1

                **Q:** What is AI?

                **A:** Artificial Intelligence is
                technology that enables machines
                to simulate human intelligence.

                ---

                ## Flashcard 2

                **Q:** What is Machine Learning?

                **A:** A subset of AI that allows
                systems to learn from data.
                """
            },

            {
                "role": "user",
                "content":
                f"Generate flashcards from this material:\n\n{material}"
            }
        ]
    )

    return jsonify({
        "result":
        response.choices[0].message.content
    })


# =========================
# RENDER DEPLOY CONFIG
# =========================
if __name__ == "__main__":
    port = int(os.environ.get("PORT", 10000))

    app.run(
        host="0.0.0.0",
        port=port
    )
