const volunteerForm = document.getElementById("volunteerForm");

volunteerForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("volunteerName").value;
  const message = document.getElementById("registrationMessage");

  message.textContent = "Thank you, " + name + "! Your registration has been received.";

  volunteerForm.reset();
});

document.getElementById("generateButton").addEventListener("click", function() {
  const date = document.getElementById("eventDate").value.trim();
  const location = document.getElementById("eventLocation").value.trim();
  const result = document.getElementById("announcement");

  if (!date || !location) {
    result.textContent = "Please enter the event date and beach location.";
    return;
  }

  const announcement =
    "🌊 BEACH CLEANUP VOLUNTEER EVENT 🌊\n\n" +
    "Join us for a beach cleanup event!\n\n" +
    "Date: " + date + "\n" +
    "Location: " + location + "\n\n" +
    "Bring gloves, water, and comfortable shoes.\n" +
    "Everyone is welcome! Let's protect our ocean together!";

  result.textContent = announcement;
});