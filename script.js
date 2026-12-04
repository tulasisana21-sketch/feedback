const feedbackForm = document.getElementById("feedbackForm");
const formMessage = document.getElementById("formMessage");

feedbackForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const formData = new FormData(feedbackForm);
  const feedback = {
    studentName: formData.get("studentName").trim(),
    studentId: formData.get("studentId").trim(),
    department: formData.get("department"),
    rating: formData.get("rating"),
    comments: formData.get("comments").trim()
  };

  if (!feedback.studentName || !feedback.department || !feedback.rating || !feedback.comments) {
    formMessage.textContent = "Please complete all required fields.";
    formMessage.style.color = "#c2414b";
    return;
  }

  // Demo only: store submitted feedback in this browser's local storage.
  const savedFeedback = JSON.parse(localStorage.getItem("studentFeedback") || "[]");
  savedFeedback.push({ ...feedback, submittedAt: new Date().toISOString() });
  localStorage.setItem("studentFeedback", JSON.stringify(savedFeedback));

  formMessage.textContent = "Thank you! Your feedback has been saved in this browser.";
  formMessage.style.color = "#27835d";
  feedbackForm.reset();
});
