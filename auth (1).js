// ================= USERS STORAGE =================
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// ================= REGISTER =================
function register() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("authEmail").value;
  const password = document.getElementById("authPassword").value;
  const course = document.getElementById("course").value;
  const year = document.getElementById("year").value;
  const dept = document.getElementById("dept").value;

  if (!name ||!email||!password) {
    alert("Fill all fields!");
    return;
  }

  let users = getUsers();

  // check if user already exists
  const exists = users.find(u => u.email === email);
  if (exists) {
    alert("User already exists ❌");
    return;
  }

  const newUser = { name, email, password, course, year, dept };
  users.push(newUser);
  saveUsers(users);

  alert("Registered Successfully ✅");
}

// ================= LOGIN =================
function login(e) {
  e.preventDefault();

  const email = document.getElementById("authEmail").value;
  const password = document.getElementById("authPassword").value;

  let users = getUsers();

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user));

    alert("Login Successful ✅");
    window.location.href = "profile.html";
  } else {
    alert("Invalid credentials ❌");
  }
}

// ================= AUTO LOGIN =================
window.addEventListener("DOMContentLoaded", () => {
  const currentUser = localStorage.getItem("currentUser");

  // if already logged in → go to profile
  if (currentUser && window.location.pathname.includes("auth")) {
    window.location.href = "profile.html";
  }
});