let contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    let userEmail = document.getElementById("email").value.trim();

    // Email format validation
    if (!validateEmail(userEmail)) {
      alert("❌ Please enter a valid email address.");
      return;
    }

    // Check if email exists
    let exists = await checkEmailExists(userEmail);
    if (!exists) {
      alert("❌ This email does not exist. Please enter a valid one.");
      return;
    }

    emailjs.init("ncww58uXMzbs1Vtj5");

    emailjs
      .send("gourav_email", "template_8ksi1of", {
        user_name: document.getElementById("name").value,
        user_email: userEmail,
        user_phone: document.getElementById("phone").value,
        brochure_link:
          "https://docs.google.com/document/d/1F72RIn-b-dICK7W7YOApjlYjoJ-vwCfCyW8dpG4D89o/edit?usp=drive_link",
      })
      .then(
        function (response) {
          console.log("SUCCESS!", response.status, response.text);
          let popup = document.getElementById("popupMessage");
          if (popup) {
            popup.style.display = "block";
            setTimeout(() => (popup.style.display = "none"), 4000);
          }
          contactForm.reset();
        },
        function (error) {
          console.log("FAILED...", error.status, error.text);
          alert("❌ Failed to send brochure. Please try again.");
        }
      );
  });
}

// Function to validate email format
function validateEmail(email) {
  let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Function to check if email exists using an API
async function checkEmailExists(email) {
  const apiKey = "ecdead10c0f24c5b95feb51b18d1ff6f"; // Replace with a real API key
  const url = `https://emailvalidation.abstractapi.com/v1/?api_key=${apiKey}&email=${email}`;

  try {
    let response = await fetch(url);
    let data = await response.json();
    console.log("Email Verification Data:", data);

    // If email is deliverable, return true
    return data.deliverability === "DELIVERABLE";
  } catch (error) {
    console.error("Error verifying email:", error);
    return false;
  }
}
