function submitFeedback(){

  const feedback =
  document.getElementById("feedbackText").value;

  if(!feedback){

    alert("Enter Feedback");
    return;
  }

  const currentUser =
  JSON.parse(localStorage.getItem("currentUser"));

  const feedbacks =
  JSON.parse(localStorage.getItem("feedbacks")) || [];

  feedbacks.push({
    user:currentUser.email,
    text:feedback
  });

  localStorage.setItem(
    "feedbacks",
    JSON.stringify(feedbacks)
  );

  document.getElementById(
    "feedbackText"
  ).value = "";

  loadFeedbacks();
}

function loadFeedbacks(){

  const feedbacks =
  JSON.parse(localStorage.getItem("feedbacks")) || [];

  const feedbackList =
  document.getElementById("feedbackList");

  feedbackList.innerHTML = "";

  feedbacks.forEach(item => {

    feedbackList.innerHTML += `

      <div class="feedback-item">

        <strong>${item.user}</strong>

        <p>${item.text}</p>

      </div>

    `;
  });
}

loadFeedbacks();