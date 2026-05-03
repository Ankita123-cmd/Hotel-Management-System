// Function for smooth scrolling
function scrollToBooking() {
  const bookingSection = document.getElementById("booking");
  if (bookingSection) {
    bookingSection.scrollIntoView({ behavior: 'smooth' });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("bookingForm");
  const msgDisplay = document.getElementById("msg");

  if (!form) {
    console.error("Critical Error: 'bookingForm' not found in HTML!");
    return;
  }

  form.addEventListener("submit", async function (e) {
    // 1. Prevent the page from reloading
    e.preventDefault();

    // 2. Clear previous messages and show loading state
    msgDisplay.innerText = "Processing your booking...";
    msgDisplay.style.color = "blue";

    // 3. Collect form data
    const data = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      checkin: document.getElementById("checkin").value,
      checkout: document.getElementById("checkout").value,
      room_type: document.getElementById("room").value
    };

    console.log("Sending data to server:", data);

    try {
      // 4. Send request to the backend
      // Using 127.0.0.1 is more reliable than 'localhost' on many systems
      const res = await fetch("http://127.0.0.1:3000/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      // 5. Handle the server's response
      if (res.ok) {
        const resultText = await res.text();
        
        // Success UI update
        msgDisplay.innerText = "✅ " + resultText;
        msgDisplay.style.color = "green";
        
        // Reset the form after successful booking
        form.reset();
        console.log("Success:", resultText);
      } else {
        // Handle server errors (like 404 or 500)
        const errorText = await res.text();
        msgDisplay.innerText = "❌ Error: " + errorText;
        msgDisplay.style.color = "red";
      }

    } catch (error) {
      // 6. Handle network/connection failures
      console.error("Full Connection Error:", error);
      
      msgDisplay.innerText = "❌ Connection failed. Is the server running?";
      msgDisplay.style.color = "red";
      
      alert("Backend not reachable! Please make sure your terminal shows 'Server running on port 5000'.");
    }
  });
});