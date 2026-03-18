/* =========================
   UNIVERSITY DATA
========================= */

const universityName = "EDUFORD University";
const highestPackage = 2400000;
const placementRate = 95;


/* =========================
   FORMAT CURRENCY
========================= */

function formatCurrency(amount){
    return amount.toLocaleString("en-IN");
}


/* =========================
   PAGE LOAD EVENTS
========================= */

document.addEventListener("DOMContentLoaded", function(){

    /* =========================
       DARK MODE SYSTEM
    ========================= */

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


    /* =========================
       LIVE NAME PREVIEW
    ========================= */

    const nameInput = document.getElementById("name");
    const preview = document.getElementById("previewName");

    if(nameInput && preview){

        nameInput.addEventListener("input", function(){

            if(nameInput.value === ""){
                preview.textContent = "";
            } 
            else{
                preview.textContent = "Typing: " + nameInput.value;
            }

        });

    }


    /* =========================
       DISPLAY UNIVERSITY INFO
    ========================= */

    const uniName = document.getElementById("uniName");
    const packageDisplay = document.getElementById("highestPackage");
    const placementDisplay = document.getElementById("placementRate");

    if(uniName){
        uniName.textContent = universityName;
    }

    if(packageDisplay){
        packageDisplay.textContent = "₹" + formatCurrency(highestPackage);
    }

    if(placementDisplay){
        placementDisplay.textContent = placementRate + "%";
    }

});


/* =========================
   FORM VALIDATION
========================= */

function validateForm(){

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if(name === "" || email === ""){
        alert("All fields are required!");
        return false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,3}$/;

    if(!email.match(emailPattern)){
        alert("Enter a valid email address!");
        return false;
    }

    alert("Form Submitted Successfully!");

    return true;

}

// Scroll animation
const elements = document.querySelectorAll(".fade-in");

window.addEventListener("scroll", () => {
  elements.forEach(el => {
    const position = el.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (position < screenHeight - 100) {
      el.classList.add("show");
    }
  });
});