document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("reportForm");
  const message = document.getElementById("formMessage");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        message.style.color = "green";
        message.textContent = "✅ Report submitted successfully!";
        form.reset();
      } else {
        message.style.color = "red";
        message.textContent = "❌ " + result.message;
      }
    } catch (err) {
      message.style.color = "red";
      message.textContent = "⚠️ Error submitting report. Try again later.";
    }
  });
});
