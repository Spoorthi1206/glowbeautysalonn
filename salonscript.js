document.getElementById("feedbackForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let message = document.getElementById("message").value;

    let feedbackText =
        "Name: " + name + "\n" +
        "Feedback: " + message + "\n" +
        "--------------------------\n";

    let blob = new Blob([feedbackText], { type: "text/plain" });
    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "feedback.txt";

    link.click();

    document.getElementById("successMsg").innerText =
        "Feedback saved to Notebook file successfully!";

    document.getElementById("feedbackForm").reset();
});
document.getElementById("appointmentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("appName").value;
    let phone = document.getElementById("appPhone").value;
    let date = document.getElementById("appDate").value;
    let time = document.getElementById("appTime").value;
    let service = document.getElementById("appService").value;

    let appointmentText =
        "Appointment Booking\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Date: " + date + "\n" +
        "Time: " + time + "\n" +
        "Service: " + service + "\n" +
        "--------------------------\n";

    let blob = new Blob([appointmentText], { type: "text/plain" });
    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "appointments.txt";

    link.click();

    document.getElementById("appMsg").innerText =
        "Appointment booked and saved successfully!";

    document.getElementById("appointmentForm").reset();
});
