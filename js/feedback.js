console.log("Feedback JS loaded successfully!");
const feedbackForm = document.getElementById("feedback-form");
const feedbackStatus = document.getElementById("feedback-status");
const submitButton = document.getElementById("submit-btn");

// Replace with your n8n Webhook URL
const WEBHOOK_URL = "https://n8n.aailab.cloud/webhook-test/feedback-submission";

feedbackForm.addEventListener("submit", async function(event) {

  event.preventDefault();
  console.log("Feedback form submitted!");


  const detectionAccuracy =
    document.getElementById("detectionAccuracy").value;

  const rating =
    Number(document.getElementById("rating").value);

  const category =
    document.getElementById("category").value;

  const comments =
    document.getElementById("comments").value.trim();

  const feedbackData = {
    detectionAccuracy: detectionAccuracy,
    rating: rating,
    category: category,
    comments: comments
  };

  feedbackStatus.textContent = "Submitting feedback...";
  submitButton.disabled = true;

  try {

    const response = await fetch(WEBHOOK_URL, {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(feedbackData)

    });

    if (!response.ok) {
      throw new Error("Feedback submission failed");
    }

    const result = await response.json();

    if (result.success !== true) {
      throw new Error("Feedback was not accepted");
    }

    feedbackStatus.textContent =
      "Thank you! Your feedback has been submitted successfully.";

    feedbackForm.reset();

  } catch (error) {

    feedbackStatus.textContent =
      "Unable to submit feedback. Please try again.";

    console.error(error);

  } finally {

    submitButton.disabled = false;

  }

});