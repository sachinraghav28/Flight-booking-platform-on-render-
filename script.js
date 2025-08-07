function validateForm() {
    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;
    const departureDate = document.getElementById("departureDate").value;
    const returnDate = document.getElementById("returnDate").value;
    const passengers = document.getElementById("passengers").value;
    const messageElement = document.getElementById("message");

    // Reset previous message
    messageElement.textContent = "";

    // Check if return date is after departure date
    if (new Date(returnDate) < new Date(departureDate)) {
        messageElement.textContent = "Return date cannot be before the departure date.";
        return false;
    }

    // Check if number of passengers is within limits
    if (passengers < 1 || passengers > 10) {
        messageElement.textContent = "Please enter between 1 and 10 passengers.";
        return false;
    }

    // If form is valid, display success message
    messageElement.style.color = "green";
    messageElement.textContent = "Booking successful!";
    return false;  // Prevent actual form submission for demonstration purposes
}
