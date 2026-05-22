const ticketForm =
document.getElementById("ticketForm");

if(ticketForm){

  ticketForm.addEventListener(
    "submit",
    function(e){

      e.preventDefault();

      const currentUser =
      JSON.parse(
        localStorage.getItem("currentUser")
      );

      const subject =
      document.getElementById("subject").value;

      const issue =
      document.getElementById("issue").value;

      const priority =
      document.getElementById("priority").value;

      const tickets =
      JSON.parse(
        localStorage.getItem("tickets")
      ) || [];

      tickets.push({
        id:Date.now(),
        user:currentUser.email,
        subject,
        issue,
        priority,
        status:"Pending"
      });

      localStorage.setItem(
        "tickets",
        JSON.stringify(tickets)
      );

      alert("Ticket Submitted");

      ticketForm.reset();

      loadTickets();

      updateDashboard();
    }
  );
}

function loadTickets(){

  const currentUser =
  JSON.parse(localStorage.getItem("currentUser"));

  const tickets =
  JSON.parse(localStorage.getItem("tickets")) || [];

  const ticketList =
  document.getElementById("ticketList");

  if(!ticketList) return;

  ticketList.innerHTML = "";

  const filtered =
  tickets.filter(
    ticket =>
      ticket.user === currentUser.email
  );

  filtered.forEach(ticket => {

    ticketList.innerHTML += `

      <div class="ticket-card">

        <h3>${ticket.subject}</h3>

        <p>${ticket.issue}</p>

        <p>Priority: ${ticket.priority}</p>

        <span class="badge
        ${ticket.status === "Resolved"
        ? "resolved"
        : "pending"}">

          ${ticket.status}

        </span>

      </div>

    `;
  });
}

function updateDashboard(){

  const tickets =
  JSON.parse(localStorage.getItem("tickets")) || [];

  const total =
  document.getElementById("ticketCount");

  const pending =
  document.getElementById("pendingCount");

  const resolved =
  document.getElementById("resolvedCount");

  if(total){

    total.innerText = tickets.length;
  }

  if(pending){

    pending.innerText =
    tickets.filter(
      t => t.status === "Pending"
    ).length;
  }

  if(resolved){

    resolved.innerText =
    tickets.filter(
      t => t.status === "Resolved"
    ).length;
  }
}