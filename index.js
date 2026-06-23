document.addEventListener("DOMContentLoaded", function () {

  /* --- Rotating Welcome Text --- */
  document.addEventListener("DOMContentLoaded", function () {

  /* --- Rotating Welcome Text --- */
  const titles = [
    "Welcome to Kioo Chetu 👋",
    "Karibu sana",
    "Your Glass Solutions Partner",
    "We’ve got you covered"
  ];

  const messages = [
    "Search anything from glass types, aluminium, silicones to installations.",
    "Feel at home, explore our services easily.",
    "Did you know? Glass improves natural lighting in homes.",
    "We can help you with installation, repair, and design."
  ];

  let index = 0;
  const titleEl = document.getElementById("welcomeTitle");
  const messageEl = document.getElementById("welcomeMessage");

  function rotateText() {
    if (!titleEl || !messageEl) return;
    index = (index + 1) % titles.length;
    titleEl.style.opacity = "0";
    messageEl.style.opacity = "0";
    setTimeout(() => {
      titleEl.textContent = titles[index];
      messageEl.textContent = messages[index];
      titleEl.style.opacity = "1";
      messageEl.style.opacity = "1";
    }, 400);
  }
  setInterval(rotateText, 4000);

  /* --- Avatar / Logo Toggle --- */
  // … continue with the rest of your code here …

}); // <-- make sure this closes at the very end of the file

  /* --- Avatar / Logo Toggle --- */
  const avatar = document.getElementById("avatar");
  const logo = document.getElementById("logo");
  let showingAvatar = true;
  if (avatar && logo) {
    avatar.classList.add("show");
    logo.classList.remove("show");
    setInterval(() => {
      if (showingAvatar) {
        avatar.classList.remove("show");
        logo.classList.add("show");
      } else {
        logo.classList.remove("show");
        avatar.classList.add("show");
      }
      showingAvatar = !showingAvatar;
    }, 4000);
  }
/* --- Product Pages --- */
const productPages = {
  "clear glass": "clear-glass.html",
  "tempered glass": "tempered-glass.html",
  "frosted glass": "frosted-glass.html",
  "laminated glass": "laminated-glass.html",
  "tinted glass": "tinted-glass.html",
  "decorative glass": "decorative-glass.html",
  "energy efficient glass": "energy-efficient-glass.html",

  "mirror": "mirror.html",
  "window": "window.html",
  "door": "door.html",

  "silicone sealant": "silicone.html",
  "neutral cure silicone": "neutral-silicone.html",
  "acetoxy silicone": "acetoxy-silicone.html",
  "structural silicone": "structural-silicone.html",
  "weatherproofing silicone": "weatherproof-silicone.html",
  "glass bonding silicone": "bonding-silicone.html",

  "glazing tape": "glazing-tape.html",
  "rubber gasket": "rubber-gasket.html",
  "spacer bar": "spacer-bar.html",
  "putty": "putty.html",
  "adhesive": "adhesive.html",
  "foam filler": "foam-filler.html",
  "expansion joint material": "expansion-joint.html",

  "aluminium profiles": "aluminium-profiles.html",
  "aluminium frames": "aluminium-frames.html",
  "aluminium doors": "aluminium-doors.html",
  "aluminium windows": "aluminium-windows.html",
  "aluminium partitions": "aluminium-partitions.html",
  "aluminium curtain wall": "aluminium-curtain-wall.html"
};


/* --- SEARCH SYSTEM --- */
document.addEventListener("DOMContentLoaded", function () {

  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  const searchButton = document.getElementById("searchButton");

  function showResults(matches) {
    if (!searchResults) return;

    if (matches.length === 0) {
      searchResults.innerHTML = "<li class='no-results'>No matching products found</li>";
      searchResults.classList.add("show");
      return;
    }

    searchResults.innerHTML = matches
      .map(product => `<li><a href="${productPages[product]}">${product}</a></li>`)
      .join("");

    searchResults.classList.add("show");
  }

  function hideResults() {
    if (!searchResults) return;
    searchResults.innerHTML = "";
    searchResults.classList.remove("show");
  }

  function handleSearch() {
    const query = (searchInput.value || "").trim().toLowerCase();

    if (!query) {
      hideResults();
      return;
    }

    const matches = Object.keys(productPages).filter(product =>
      product.toLowerCase().includes(query)
    );

    showResults(matches);
  }

  /* EVENTS */
  searchButton.addEventListener("click", handleSearch);

  searchInput.addEventListener("input", handleSearch);

  searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearch();
    }
  });

  /* CLICK OUTSIDE CLOSE */
  document.addEventListener("click", function (e) {
    if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
      hideResults();
    }
  });

});


  /* --- Login & Signup --- */
  const emailInput = document.getElementById("emailInput");
  const loginBtn = document.getElementById("loginBtn");
  const signUpBtn = document.getElementById("signUpBtn");
  const enterPassword = document.getElementById("enterPassword");

  function hasUpperCase(str) { return /[A-Z]/.test(str); }
  function hasLowerCase(str) { return /[a-z]/.test(str); }
  function hasDigit(str) { return /\d/.test(str); }
  function hasSpecialChar(str) { return /[^A-Za-z0-9]/.test(str); }

  if (loginBtn && signUpBtn && emailInput && enterPassword) {
    loginBtn.addEventListener("click", function () {
      let email = emailInput.value;
      let password = enterPassword.value;

      if (!email.includes("@")) {
        alert("Email must contain @");
        console.error("Invalid email format");
        return;
      }

      if (
        password.length >= 6 &&
        hasUpperCase(password) &&
        hasLowerCase(password) &&
        hasDigit(password) &&
        hasSpecialChar(password)
      ) {
        alert("Login successful with strong password");
        console.log("Login successful");
      } else {
        alert("Password must be at least 6 characters long and contain uppercase, lowercase, digit, and special character");
        console.error("Weak password");
      }
    });

    signUpBtn.addEventListener("click", function () {
      let email = emailInput.value;
      if (email.includes("@")) {
        alert("Sign up successful");
        console.log("Sign up successful");
      } else {
        alert("Email must contain @");
        console.log("Sign up failed");
      }
    });
  }

  /* --- Slider --- */
  let currentIndex = 0;
  const slides = document.querySelectorAll(".slide");

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }

  if (slides.length > 0) {
    showSlide(currentIndex);
    setInterval(nextSlide, 4000);
  }

  /* --- Working Hours Toggle --- */
  const hoursBtn = document.getElementById("hoursBtn");
  const hoursContent = document.getElementById("hoursContent");

  if (hoursBtn && hoursContent) {
    hoursBtn.addEventListener("click", function () {
      hoursContent.classList.toggle("active");
      hoursBtn.classList.toggle("active");
    });
  }
}); // closes the DOMContentLoaded
/*--onewayglass slider--*/
/*--onewayglass slider--*/
document.querySelectorAll('.slider').forEach(slider => {
  const onewaySlides = slider.querySelectorAll('.slide');
  let onewayIndex = 0;

  setInterval(() => {
    onewaySlides.forEach((s, i) => s.classList.toggle('active', i === onewayIndex));
    onewayIndex = (onewayIndex + 1) % onewaySlides.length;
  }, 3000);
});

/*--laminated glass slider--*/
const laminatedSlides = document.querySelectorAll('.slider1 .slide');
let laminatedIndex = 0;

function showLaminatedSlide(index) {
  laminatedSlides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
}

function nextLaminatedSlide() {
  laminatedIndex = (laminatedIndex + 1) % laminatedSlides.length;
  showLaminatedSlide(laminatedIndex);
}

showLaminatedSlide(laminatedIndex);
setInterval(nextLaminatedSlide, 2000);


// tinted glass //

const slides1 = document.querySelectorAll('.slider1 .slide1');
let currentIndex1 = 0;

function showSlide1(index) {
    slides1.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
}

function nextSlide1() {
    currentIndex1 = (currentIndex1 + 1) % slides1.length;
    showSlide1(currentIndex1);
}

// Show first slide
showSlide1(currentIndex1);

// Auto-slide every 3 seconds
setInterval(nextSlide1, 3000);

// tinted glass slider2//
const slides2 = document.querySelectorAll('.slider2 .slide2');
let currentIndex2 = 0;

function showSlide2(index) {
    slides2.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
}

function nextSlide2() {
    currentIndex2 = (currentIndex2 + 1) % slides2.length;
    showSlide2(currentIndex2);
}

// Show first slide
showSlide2(currentIndex2);

// Auto-slide every 3 seconds
setInterval(nextSlide2, 3000);



const slidesContainer = document.querySelector('.slides3');
const slides = document.querySelectorAll('.slide3');

let currentIndex = 0;

function showSlide(index) {
  slidesContainer.style.transform = `translateX(-${index * 100}%)`;
}

setInterval(() => {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}, 3000);
