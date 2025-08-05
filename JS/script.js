// Typing Animation Function
function consoleText(words, id, colors) {
  if (colors === undefined) colors = ['#fff']; 
  let visible = true;
  let con = document.getElementById('console');
  let letterCount = 1;
  let x = 1;
  let waiting = false;
  let target = document.getElementById(id);
  
  target.setAttribute('style', 'color:' + colors[0]);

  // Typing Effect Interval
  window.setInterval(function() {
    if (letterCount === 0 && waiting === false) {
      waiting = true;
      target.innerHTML = words[0].substring(0, letterCount);
      
      window.setTimeout(function() {
        let usedColor = colors.shift();
        colors.push(usedColor);
        let usedWord = words.shift();
        words.push(usedWord);
        x = 1;
        target.setAttribute('style', 'color:' + colors[0]);
        letterCount += x;
        waiting = false;
      }, 1000);
    } else if (letterCount === words[0].length + 1 && waiting === false) {
      waiting = true;
      
      window.setTimeout(function() {
        x = -1;
        letterCount += x;
        waiting = false;
      }, 1000);
    } else if (waiting === false) {
      target.innerHTML = words[0].substring(0, letterCount);
      letterCount += x;
    }
  }, 120);

  // Blinking Cursor Effect
  window.setInterval(function() {
    if (visible === true) {
      con.className = 'console-underscore hidden';
      visible = false;
    } else {
      con.className = 'console-underscore';
      visible = true;
    }
  }, 400);
}


// Smooth Scroll Function
document.addEventListener("DOMContentLoaded", function() {
  let scrollBtn = document.getElementById("scroll");
  let aboutSection = document.getElementById("about");

  if (scrollBtn && aboutSection) {  // Check if both elements exist
      scrollBtn.addEventListener("click", function() {
          aboutSection.scrollIntoView({ behavior: "smooth" });
      });
  } else {
      console.log("Element(s) missing: 'scroll' or 'about'");
  }
});


// Admission Modal Auto Open on Page Load
window.onload = function() {
  document.getElementById("admissionModal").style.display = "block";
};

// Function to Close the Admission Modal
function closeModal() {
  document.getElementById("admissionModal").style.display = "none";
}

// Initialize Typing Animation on Page Load
window.onload = function() {
  consoleText(['Welcome to SMD College.', 'Welcome to Sri Maata Degree College.'], 'text');
};

/*Testimonals Trasnisition*/
let container = document.querySelector(".testimonial-container");
let cards = document.querySelectorAll(".testimonial-card");
let index = 0;
let interval;

// Function to Move Right (Next Testimonial)
function moveRight() {
    if (index < cards.length - 1) {
        index++;
    } else {
        index = 0;
    }
    updateSlider();
}

// Function to Move Left (Previous Testimonial)
function moveLeft() {
    if (index > 0) {
        index--;
    } else {
        index = cards.length - 1;
    }
    updateSlider();
}

// Function to Update Slider Position
function updateSlider() {
    let cardWidth = cards[0].offsetWidth + 20; // Include gap
    container.style.transform = `translateX(-${index * cardWidth}px)`;
}

// Auto-slide every 3 seconds
function startAutoSlide() {
    interval = setInterval(() => {
        moveRight();
    }, 3000);
}

// Stop auto-slide on manual interaction
function stopAutoSlide() {
    clearInterval(interval);
    setTimeout(startAutoSlide, 5000); // Restart after 5 seconds
}

// Start auto-slide
startAutoSlide();
 