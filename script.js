// ===============================
// Welcome Message
// ===============================

window.onload = function () {
    console.log("Portfolio Loaded Successfully!");
};

// ===============================
// Smooth Scroll
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior: "smooth"

        });

    });

});

// ===============================
// Contact Form Validation
// ===============================

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let name = form.querySelector('input[type="text"]').value.trim();
    let email = form.querySelector('input[type="email"]').value.trim();
    let message = form.querySelector("textarea").value.trim();

    if(name==="" || email==="" || message===""){

        alert("Please fill all fields.");

        return;

    }

    alert("Message Sent Successfully!");

    form.reset();

});

// ===============================
// Navbar Shadow on Scroll
// ===============================

window.addEventListener("scroll", function(){

    const nav=document.querySelector(".navbar");

    if(window.scrollY>50){

        nav.style.boxShadow="0 5px 20px rgba(0,0,0,.2)";

    }

    else{

        nav.style.boxShadow="none";

    }

});