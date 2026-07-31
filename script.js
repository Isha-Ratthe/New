// Floating Hearts

const hearts = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);

}

setInterval(createHeart, 300);


// Submit Button

function submitDate() {

    const date = document.getElementById("date").value;

    const time = document.getElementById("time").value;

    const ampm = document.getElementById("ampm").value;

    const plan = document.querySelector('input[name="plan"]:checked');

    if (date === "" || time === "" || ampm === "" || !plan) {

        alert("Please select Date, Time, AM/PM and Date Plan ❤️");

        return;

    }

    document.getElementById("details").innerHTML = `
        💖 <b>Date:</b> ${date}<br><br>

        ⏰ <b>Time:</b> ${time} ${ampm}<br><br>

        🌹 <b>Date Plan:</b> ${plan.value}<br><br>

        🥰 Yay! Our special date is officially planned.<br>
        I can't wait to spend this beautiful moment with you ❤️
    `;

    document.getElementById("popup").style.display = "flex";

    confetti({
        particleCount: 180,
        spread: 100,
        origin: {
            y: 0.6
        }
    });

}


// Close Popup

function closePopup() {

    document.getElementById("popup").style.display = "none";

}


// Close Popup when clicking outside

window.onclick = function(e){

    const popup = document.getElementById("popup");

    if(e.target === popup){

        popup.style.display = "none";

    }

}