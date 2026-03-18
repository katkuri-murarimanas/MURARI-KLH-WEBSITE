const user = JSON.parse(localStorage.getItem("currentUser"));

if (!user) {
  window.location.href = "auth.html";
} else {
  document.getElementById("name").innerText = user.name;
  document.getElementById("email").innerText = user.email;
  document.getElementById("course").innerText = "Course: " + user.course;
  document.getElementById("year").innerText = "Year: " + user.year;
  document.getElementById("dept").innerText = "Dept: " + user.dept;
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "auth.html";
}

  const toggleBtn = document.getElementById("themeToggle");

    // Load saved theme
    const savedTheme = localStorage.getItem("theme");

    if(savedTheme === "dark"){
        document.body.classList.add("dark-mode");
        if(toggleBtn){
            toggleBtn.textContent = "LIGHT MODE☀️";
        }
    }

    // Toggle theme
    if(toggleBtn){

        toggleBtn.addEventListener("click", function(){

            document.body.classList.toggle("dark-mode");

            if(document.body.classList.contains("dark-mode")){
                localStorage.setItem("theme","dark");
                toggleBtn.textContent = "LIGHT MODE☀️";
            } 
            else{
                localStorage.setItem("theme","light");
                toggleBtn.textContent = "DARK MODE🌙";
            }

        });

    }