const currentAdmin =
JSON.parse(localStorage.getItem("currentUser"));

if(
  !currentAdmin ||
  currentAdmin.role !== "admin"
){

  window.location.href =
  "index.html";
}

loadAdminTickets();

updateDashboard();

loadUsers();

function loadAdminTickets(){

  const tickets =
  JSON.parse(localStorage.getItem("tickets")) || [];

  const adminTickets =
  document.getElementById("adminTickets");

  adminTickets.innerHTML = "";

  tickets.forEach(ticket => {

    adminTickets.innerHTML += `

      <div class="ticket-card">

        <h3>${ticket.subject}</h3>

        <p>${ticket.issue}</p>

        <p>User: ${ticket.user}</p>

        <p>Status: ${ticket.status}</p>

        <button
          onclick="resolveTicket(${ticket.id})">

          Resolve

        </button>

      </div>

    `;
  });
}

function resolveTicket(id){

  const tickets =
  JSON.parse(localStorage.getItem("tickets")) || [];

  const updated = tickets.map(ticket => {

    if(ticket.id === id){

      ticket.status = "Resolved";
    }

    return ticket;
  });

  localStorage.setItem(
    "tickets",
    JSON.stringify(updated)
  );

  loadAdminTickets();

  updateDashboard();
}

function loadUsers(){

  const users =
  JSON.parse(localStorage.getItem("users")) || [];

  const usersList =
  document.getElementById("usersList");

  usersList.innerHTML = "";

  users.forEach(user => {

    usersList.innerHTML += `

      <div class="ticket-card">

        <h3>${user.name}</h3>

        <p>${user.email}</p>

        <p>Role: ${user.role}</p>

      </div>

    `;
  });
}