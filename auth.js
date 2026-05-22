const users =
JSON.parse(localStorage.getItem("users")) || [];

if(users.length === 0){

  users.push({
    name:"Admin",
    email:"admin@gmail.com",
    password:"admin123",
    role:"admin"
  });

  localStorage.setItem(
    "users",
    JSON.stringify(users)
  );
}

function signup(){

  const name =
  document.getElementById("signupName").value;

  const email =
  document.getElementById("signupEmail").value;

  const password =
  document.getElementById("signupPassword").value;

  if(!name || !email || !password){

    alert("Fill all fields");
    return;
  }

  const exists = users.find(
    user => user.email === email
  );

  if(exists){

    alert("Email already exists");
    return;
  }

  users.push({
    name,
    email,
    password,
    role:"user"
  });

  localStorage.setItem(
    "users",
    JSON.stringify(users)
  );

  alert("Account Created");
}

function login(){

  const email =
  document.getElementById("loginEmail").value;

  const password =
  document.getElementById("loginPassword").value;

  const users =
  JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(
    u =>
      u.email === email &&
      u.password === password
  );

  if(!user){

    alert("Invalid Credentials");
    return;
  }

  localStorage.setItem(
    "currentUser",
    JSON.stringify(user)
  );

  if(user.role === "admin"){

    window.location.href =
      "admin-dashboard.html";

  }else{

    window.location.href =
      "user-dashboard.html";
  }
}

function logout(){

  localStorage.removeItem("currentUser");

  window.location.href = "index.html";
}