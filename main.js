window.onload = () => {

  const currentUser =
  JSON.parse(localStorage.getItem("currentUser"));

  if(currentUser){

    document
      .getElementById("authSection")
      .classList.add("hidden");

    document
      .getElementById("dashboardContainer")
      .classList.remove("hidden");

    checkAdmin();

    loadTickets();

    loadFeedbacks();

    updateDashboard();
  }
};