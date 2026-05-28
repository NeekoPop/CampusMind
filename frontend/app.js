const API_URL = "http://127.0.0.1:10000";


// =========================
// SHOW SECTION
// =========================
function showSection(sectionId) {

  const sections =
    document.querySelectorAll(".section");

  sections.forEach(section => {
    section.classList.add("hidden");
  });

  document
    .getElementById(sectionId)
    .classList.remove("hidden");
}


// =========================
// GENERATE SUMMARY
// =========================
async function sendPrompt() {

  const prompt =
    document.getElementById("prompt").value;

  const loading =
    document.getElementById("loading");

  const result =
    document.getElementById("result");

  loading.style.display = "block";

  result.innerHTML = "";

  try {

    const response = await fetch(
      `${API_URL}/generate`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          prompt: prompt
        })
      }
    );

    const data = await response.json();

    loading.style.display = "none";

    result.innerHTML =
      marked.parse(data.result);

  } catch (error) {

    loading.style.display = "none";

    result.innerHTML =
      "Error connecting to backend.";

    console.error(error);
  }
}


// =========================
// COPY RESULT
// =========================
function copyResult() {

  const result =
    document.getElementById("result")
    .innerText;

  navigator.clipboard.writeText(result);

  alert("Result copied!");
}


// =========================
// DOWNLOAD TXT
// =========================
function downloadTXT() {

  const result =
    document.getElementById("result")
    .innerText;

  if (!result) {

    alert("No result to download!");

    return;
  }

  const blob = new Blob(
    [result],
    {
      type: "text/plain"
    }
  );

  const link =
    document.createElement("a");

  link.href =
    URL.createObjectURL(blob);

  link.download =
    "CampusMind_Result.txt";

  link.click();
}


// =========================
// UPLOAD PDF SUMMARIZER
// =========================
async function uploadPDF() {

  const fileInput =
    document.getElementById("pdfFile");

  const file =
    fileInput.files[0];

  if (!file) {

    alert("Please upload a PDF first!");

    return;
  }

  const formData = new FormData();

  formData.append("pdf", file);

  const loading =
    document.getElementById("loading");

  const result =
    document.getElementById("result");

  loading.style.display = "block";

  result.innerHTML = "";

  try {

    const response = await fetch(
      `${API_URL}/upload-pdf`,
      {
        method: "POST",
        body: formData
      }
    );

    const data = await response.json();

    loading.style.display = "none";

    result.innerHTML =
      marked.parse(data.result);

  } catch (error) {

    loading.style.display = "none";

    result.innerHTML =
      "Error uploading PDF.";

    console.error(error);
  }
}


// =========================
// SHOW PDF FILE NAME
// =========================
document
  .getElementById("pdfFile")
  .addEventListener("change", function () {

    const fileName =
      this.files[0]?.name ||
      "No file selected";

    document
      .getElementById("fileName")
      .innerText = fileName;
});


// =========================
// GENERATE QUIZ
// =========================
async function generateQuiz() {

  const prompt =
    document.getElementById("quizPrompt").value;

  const loading =
    document.getElementById("quizLoading");

  const result =
    document.getElementById("quizResult");

  loading.style.display = "block";

  result.innerHTML = "";

  try {

    const response = await fetch(
      `${API_URL}/generate-quiz`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          prompt: prompt
        })
      }
    );

    const data = await response.json();

    loading.style.display = "none";

    result.innerHTML =
      marked.parse(data.result);

  } catch (error) {

    loading.style.display = "none";

    result.innerHTML =
      "Error generating quiz.";

    console.error(error);
  }
}


// =========================
// GENERATE FLASHCARDS
// =========================
async function generateFlashcards() {

  const prompt =
    document.getElementById("flashcardPrompt").value;

  const loading =
    document.getElementById("flashcardLoading");

  const result =
    document.getElementById("flashcardResult");

  loading.style.display = "block";

  result.innerHTML = "";

  try {

    const response = await fetch(
      `${API_URL}/generate-flashcards`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          prompt: prompt
        })
      }
    );

    const data = await response.json();

    loading.style.display = "none";

    result.innerHTML =
      marked.parse(data.result);

  } catch (error) {

    loading.style.display = "none";

    result.innerHTML =
      "Error generating flashcards.";

    console.error(error);
  }
}


// =========================
// QUIZ PDF FILE NAME
// =========================
document
  .getElementById("quizPdfFile")
  .addEventListener("change", function () {

    const fileName =
      this.files[0]?.name ||
      "No file selected";

    document
      .getElementById("quizFileName")
      .innerText = fileName;
});


// =========================
// FLASHCARD PDF FILE NAME
// =========================
document
  .getElementById("flashcardPdfFile")
  .addEventListener("change", function () {

    const fileName =
      this.files[0]?.name ||
      "No file selected";

    document
      .getElementById("flashcardFileName")
      .innerText = fileName;
});


// =========================
// UPLOAD QUIZ PDF
// =========================
async function uploadQuizPDF() {

  const fileInput =
    document.getElementById("quizPdfFile");

  const file =
    fileInput.files[0];

  if (!file) {

    alert("Please upload a PDF first!");

    return;
  }

  const formData = new FormData();

  formData.append("pdf", file);

  const loading =
    document.getElementById("quizLoading");

  const result =
    document.getElementById("quizResult");

  loading.style.display = "block";

  result.innerHTML = "";

  try {

    const response = await fetch(
      `${API_URL}/upload-pdf`,
      {
        method: "POST",
        body: formData
      }
    );

    const data = await response.json();

    loading.style.display = "none";

    result.innerHTML =
      marked.parse(data.result);

  } catch (error) {

    loading.style.display = "none";

    result.innerHTML =
      "Error uploading PDF.";

    console.error(error);
  }
}


// =========================
// UPLOAD FLASHCARD PDF
// =========================
async function uploadFlashcardPDF() {

  const fileInput =
    document.getElementById("flashcardPdfFile");

  const file =
    fileInput.files[0];

  if (!file) {

    alert("Please upload a PDF first!");

    return;
  }

  const formData = new FormData();

  formData.append("pdf", file);

  const loading =
    document.getElementById("flashcardLoading");

  const result =
    document.getElementById("flashcardResult");

  loading.style.display = "block";

  result.innerHTML = "";

  try {

    const response = await fetch(
      `${API_URL}/upload-pdf`,
      {
        method: "POST",
        body: formData
      }
    );

    const data = await response.json();

    loading.style.display = "none";

    result.innerHTML =
      marked.parse(data.result);

  } catch (error) {

    loading.style.display = "none";

    result.innerHTML =
      "Error uploading PDF.";

    console.error(error);
  }
}


// =========================
// ENTER TO GENERATE SUMMARY
// =========================
document
  .getElementById("prompt")
  .addEventListener("keydown", function(event) {

    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {

      event.preventDefault();

      sendPrompt();
    }
});


// =========================
// ENTER TO GENERATE QUIZ
// =========================
document
  .getElementById("quizPrompt")
  .addEventListener("keydown", function(event) {

    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {

      event.preventDefault();

      generateQuiz();
    }
});


// =========================
// ENTER TO GENERATE FLASHCARDS
// =========================
document
  .getElementById("flashcardPrompt")
  .addEventListener("keydown", function(event) {

    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {

      event.preventDefault();

      generateFlashcards();
    }
});