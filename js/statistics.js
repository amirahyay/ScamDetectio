// n8n Statistics Production Webhook
const STATS_URL = "https://n8n.aailab.cloud/webhook/scam-statistics";

// Load feedback statistics
async function loadStatistics() {

  const totalElement =
    document.getElementById("total-feedback");

  const averageElement =
    document.getElementById("average-rating");

  const statusElement =
    document.getElementById("stats-status");

  try {

    const response = await fetch(STATS_URL);

    if (!response.ok) {
      throw new Error("Failed to retrieve statistics");
    }

    const data = await response.json();

    const total = Number(data.totalFeedback);
    const average = Number(data.averageRating);

    if (
      !Number.isInteger(total) ||
      total < 0 ||
      !Number.isFinite(average) ||
      average < 0 ||
      average > 5
    ) {
      throw new Error("Invalid statistics received");
    }

    totalElement.textContent = total;

    averageElement.textContent =
      average.toFixed(1) + "/5";

    statusElement.textContent = "";

  } catch (error) {

    console.error("Statistics Error:", error);

    totalElement.textContent = "Unavailable";
    averageElement.textContent = "Unavailable";

    statusElement.textContent =
      "Unable to load statistics. Please try again later.";

  }

}

// Run automatically when the page loads
document.addEventListener("DOMContentLoaded", loadStatistics);