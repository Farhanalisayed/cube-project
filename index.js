async function loadComponent(placeholderId, componentPath) {
  try {
    const response = await fetch(componentPath);
    const html = await response.text();
    document.getElementById(placeholderId).innerHTML = html;
  } catch (error) {
    console.error(`Failed to load ${componentPath}:`, error);
  }
}

// Load all components on page load
document.addEventListener("DOMContentLoaded", async () => {
  await Promise.all([
    loadComponent("navbar-placeholder", "components/navbar.html"),
    loadComponent("article-placeholder", "components/article.html"),
    loadComponent("product-section-placeholder", "components/product-section.html"),
    loadComponent("collection-section", "components/collection.html"),
    loadComponent("table-section", "components/table.html"),
    loadComponent("footer-section", "components/footer.html")
  ]);

  const hamburger = document.getElementById("hamburger");
  const popup = document.getElementById("mobilePopup");

  hamburger.addEventListener("click", (e) => {
    e.stopPropagation(); // prevent document click
    popup.classList.toggle("active");
  });

  popup.addEventListener("click", (e) => {
    e.stopPropagation(); // clicking inside shouldn’t close
  });

  document.addEventListener("click", () => {
    popup.classList.remove("active");
  });

  document.querySelectorAll(".progress-circle").forEach(el => {
    const target = parseInt(el.dataset.value, 10);
    let count = 0;

    const interval = setInterval(() => {
      if (count >= target) {
        el.textContent = target + "%";
        clearInterval(interval);
      } else {
        count++;
        el.textContent = count + "%";
      }
    }, 20); // speed (smaller = faster)
  });

});

// document.querySelector(".cta-btn").addEventListener("click", () => {
//   alert("Redirecting to shop...");
// });

// Carousel scroll function
function scrollThumbs(direction) {
  const thumbnails = document.getElementById("thumbnails");
  if (!thumbnails) return;

  const thumb = thumbnails.children[0]; // Use first thumb for width calc
  const thumbWidth =
    thumb.offsetWidth + parseInt(getComputedStyle(thumbnails).gap || 0); // Include gap
  const scrollAmount = direction * thumbWidth;

  // Smooth scroll (use transform for better performance if many items)
  thumbnails.scrollLeft += scrollAmount;
}

// Your existing changeImg function (example if not already defined)
function changeImg(clickedThumb) {
  const mainImage = document.getElementById("mainImage");

  // Update background image
  mainImage.style.backgroundImage = `url(${clickedThumb.src})`;

  // Sync carousel index (important!)
  const index = images.findIndex(img => clickedThumb.src.includes(img));
  if (index !== -1) currentIndex = index;

  // Active thumbnail styling
  document.querySelectorAll(".thumbnails img").forEach(img =>
    img.classList.remove("active")
  );
  clickedThumb.classList.add("active");
}

// function togglePlan(type) {
//   document
//     .querySelectorAll(".plan")
//     .forEach((p) => p.classList.remove("active"));
//   event.target.closest(".plan").classList.add("active");

//   document.getElementById("singlePlan").classList.add("hidden");
//   document.getElementById("doublePlan").classList.add("hidden");

//   if (type === "single") {
//     document.getElementById("singlePlan").classList.remove("hidden");
//   } else {
//     document.getElementById("doublePlan").classList.remove("hidden");
//   }
// }

const images = [
  "assets/selected-perfume.png",
  "assets/listed-img1.svg",
  "assets/listed-img2.svg",
  "assets/listed-img3.svg",
];

let currentIndex = 0;
const mainImage = document.getElementById("mainImage");
const dotsContainer = document.getElementById("dots");

function renderCarousel() {
  // set bg image
  mainImage.style.backgroundImage = `url(${images[currentIndex]})`;

  // render dots
  dotsContainer.innerHTML = "";
  images.forEach((_, index) => {
    const dot = document.createElement("div");
    dot.className = "dot" + (index === currentIndex ? " active" : "");
    dot.onclick = () => {
      currentIndex = index;
      renderCarousel();
    };
    dotsContainer.appendChild(dot);
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % images.length;
  renderCarousel();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  renderCarousel();
}

// INIT
renderCarousel();

// Simple toggle for card expand/collapse (visual only, no content change for static mockup)
function toggleCard(clickedCard) {
  const allCards = document.querySelectorAll(".card");

  allCards.forEach((card) => {
    const desc = card.querySelector(".description");
    const btn = card.querySelector(".toggle-btn");

    if (card === clickedCard) {
      const isOpen = desc.style.display === "block";

      desc.style.display = isOpen ? "none" : "block";
      btn.textContent = isOpen ? "+" : "−";
      btn.style.transform = isOpen ? "rotate(0deg)" : "rotate(180deg)";
    } else {
      desc.style.display = "none";
      btn.textContent = "+";
      btn.style.transform = "rotate(0deg)";
    }
  });
}

// // Optional: Animate progress circles on load (for efficiency, only if needed)
// document.addEventListener('DOMContentLoaded', () => {
//     const circles = document.querySelectorAll('.progress-circle');
//     circles.forEach(circle => {
//         const progress = circle.dataset.progress;
//         circle.style.setProperty('--progress', `${progress}%`);
//     });
// });

let selectedPlan = "single";
let selectedFragrance1 = "original";
let selectedFragrance2 = "original";

function updateAddToCartLink() {
  const btn = document.getElementById("addToCart");

  btn.onclick = () => {
    let url = "cart.html?plan=" + selectedPlan;

    if (selectedPlan === "single") {
      url += `&fragrance=${selectedFragrance1}`;
    } else {
      url += `&fragrance1=${selectedFragrance1}&fragrance2=${selectedFragrance2}`;
    }

    window.location.href = url;
  };

  console.log("Cart URL:", btn.onclick);
}

updateAddToCartLink()

function togglePlan(type) {
  selectedPlan = type;
  updateAddToCartLink();

  document.querySelectorAll(".plan").forEach(p =>
    p.classList.remove("active")
  );
  event.target.closest(".plan").classList.add("active");

  document.getElementById("singlePlan").classList.add("hidden");
  document.getElementById("doublePlan").classList.add("hidden");

  if (type === "single") {
    document.getElementById("singlePlan").classList.remove("hidden");
  } else {
    document.getElementById("doublePlan").classList.remove("hidden");
  }
}

document.querySelectorAll("input[name='single1']").forEach(radio => {
  radio.addEventListener("change", () => {
    selectedFragrance1 = radio
      .closest(".label-cont")
      .querySelector("span")
      .textContent
      .toLowerCase();

    updateAddToCartLink();
  });
});

document.querySelectorAll("input[name='double1']").forEach(radio => {
  radio.addEventListener("change", () => {
    selectedFragrance1 = radio
      .closest(".label-cont")
      .querySelector("span")
      .textContent
      .toLowerCase();

    updateAddToCartLink();
  });
});

document.querySelectorAll("input[name='double2']").forEach(radio => {
  radio.addEventListener("change", () => {
    selectedFragrance2 = radio
      .closest(".label-cont")
      .querySelector("span")
      .textContent
      .toLowerCase();

    updateAddToCartLink();
  });
});
