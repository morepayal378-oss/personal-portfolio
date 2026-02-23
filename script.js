// Default feedback stored in code
let defaultFeedback = [
    {
        name: "Amit Sharma",
        email: "amit@gmail.com",
        message: "Great portfolio design!"
    },
    {
        name: "Sneha Patil",
        email: "sneha@gmail.com",
        message: "Your projects are impressive!"
    }
];

// Load feedback when page loads
document.addEventListener("DOMContentLoaded", function () {

    // If no data in localStorage, store default data
    if (!localStorage.getItem("feedback")) {
        localStorage.setItem("feedback", JSON.stringify(defaultFeedback));
    }

    loadFeedback();
});

const form = document.getElementById("feedbackForm");
const feedbackList = document.getElementById("feedbackList");
const formMessage = document.getElementById("formMessage");

// Form Submit Event
form.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    // Validation
    if (name === "") {
        formMessage.textContent = "Name cannot be empty!";
        formMessage.style.color = "red";
        return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(emailPattern)) {
        formMessage.textContent = "Enter a valid email!";
        formMessage.style.color = "red";
        return;
    }

    const feedback = { name, email, message };

    let feedbackData = JSON.parse(localStorage.getItem("feedback"));
    feedbackData.push(feedback);

    localStorage.setItem("feedback", JSON.stringify(feedbackData));

    formMessage.textContent = "Feedback submitted successfully!";
    formMessage.style.color = "green";

    form.reset();
    loadFeedback();
});

// Display Feedback
function loadFeedback() {
    feedbackList.innerHTML = "";
    let feedbackData = JSON.parse(localStorage.getItem("feedback"));

    feedbackData.forEach(item => {
        let div = document.createElement("div");
        div.innerHTML = `
            <strong>${item.name}</strong> (${item.email})<br>
            ${item.message}
            <hr>
        `;
        feedbackList.appendChild(div);
    });
}