/// Initial welcome message prompt
welcomeMessage();

/// Function to display welcome message
function welcomeMessage() {
    ///prompt user for their name
    let userResponse = prompt ("Welcome to our website! Input your name:");

    ///if user cancels or inputs empty string, set default to "Guest"
    if (userResponse === null || userResponse.trim() === "") {
        userResponse = "Guest";
    }

    ///Display personalized welcome message on the webpage
    document .getElementById("welcome-speech").innerHTML ="Hello, " + userResponse + "! welcome to our website!";
}


/// Form validation function

function validateForm() {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    // Menghapus error lama
    clearError(nameInput);
    clearError(emailInput);
    clearError(messageInput);

    let isValid = true;

    // Validasi Nama
    if (nameInput.value.trim() === "") {
        showError(nameInput, "Nama tidak boleh kosong.");
        isValid = false;
    }

    // Validasi Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
        showError(emailInput, "Email tidak valid.");
        isValid = false;
    }

    // Validasi Pesan
    if (messageInput.value.trim().length < 5) {
        showError(messageInput, "Pesan minimal 5 karakter.");
        isValid = false;
    }

    if (isValid) {
        alert(
            "Form Berhasil Dikirim!\n\n" +
            "Nama   : " + nameInput.value + "\n" +
            "Email  : " + emailInput.value + "\n" +
            "Pesan  : " + messageInput.value
        );
        form.reset();
    }
}

// Fungsi menampilkan error
function showError(input, message) {
    const error = document.createElement("span");
    error.classList.add("text-red-500", "text-sm");
    error.innerText = message;
    error.style.display = "block";
    error.style.marginTop = "4px";
    input.insertAdjacentElement("afterend", error);
}

// Fungsi membersihkan error sebelumnya
function clearError(input) {
    const nextElement = input.nextElementSibling;
    if (nextElement && nextElement.tagName === "SPAN") {
        nextElement.remove();
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");

    // Buat container untuk menampilkan hasil input
    const outputContainer = document.createElement("div");
    outputContainer.id = "form-output";
    outputContainer.classList.add("mt-6", "p-4", "border", "rounded");

    // Sisipkan container di bawah form
    form.insertAdjacentElement("afterend", outputContainer);

    form.onsubmit = function (event) {
        event.preventDefault();
        validateForm();
    };
});
