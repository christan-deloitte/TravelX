/* ========== Helpers ========== */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));


// LocalStorage keys
const LS = {
  users: "wlx_users",
  current: "wlx_current_user",
  bookings: "wlx_bookings",
  newsletter: "wlx_newsletter",
  contact: "wlx_contacts",
};

function getJSON(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch (e) {
    return fallback;
  }
}
function setJSON(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

/* ========== Nav + Mobile Menu ========== */
function setupNav() {
  const btn = $("#mobileMenuBtn");
  const menu = $("#navMenu");
  if (btn && menu) {
    btn.addEventListener("click", () => menu.classList.toggle("active"));
  }

  const path = location.pathname.split("/").pop() || "index.html";
  $$(".nav-menu .nav-link").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === path) a.classList.add("active");
    else a.classList.remove("active");
  });

  // Show current user or Login
  const authLink = $("#headerAuthLink"); // updated ID
  const user = getJSON(LS.current, null);
  if (authLink) {
    if (user) {
      authLink.textContent = `Hi, ${user.name.split(" ")[0]}`;
      authLink.classList.add("user");
      authLink.href = "#";
      authLink.addEventListener("click", (e) => {
        e.preventDefault();
        const sure = confirm("Log out of TravelX?");
        if (sure) {
          localStorage.removeItem(LS.current);
          location.reload();
        }
      });
    } else {
      authLink.textContent = "Login";
      authLink.href = "auth.html";
    }
  }
}

/* ========== Carousel ========== */
let slideIndex = 0,
  slideTimer;
function initCarousel() {
  const container = $("#carousel");
  if (!container) return;
  const slides = $$(".carousel-slide", container);
  const dotsWrap = $("#carouselDots");
  if (dotsWrap) {
    dotsWrap.innerHTML = slides
      .map((_, i) => `<button data-idx="${i}"></button>`)
      .join("");
    dotsWrap.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      goToSlide(+b.dataset.idx);
    });
  }
  function show(i) {
    slides.forEach((s, idx) => s.classList.toggle("active", idx === i));
    if (dotsWrap)
      $$(".carousel-dots button").forEach((d, idx) =>
        d.classList.toggle("active", idx === i)
      );
  }
  window.changeSlide = (dir) => {
    goToSlide((slideIndex + dir + slides.length) % slides.length);
  };
  function goToSlide(i) {
    slideIndex = i;
    show(i);
    clearInterval(slideTimer);
    slideTimer = setInterval(() => changeSlide(1), 5000);
  }
  goToSlide(0);
}

/* ========== Data Rendering ========== */
const DATA = {
  packages: [
    {
      title: "Bali Escape",
      price: "₹89,999",
      nights: "6 Nights",
      rating: 4.8,
      location: "Bali, Indonesia",
      img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
    },
    {
      title: "Paris & Alps",
      price: "₹1,49,999",
      nights: "7 Nights",
      rating: 4.9,
      location: "France & Switzerland",
      img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200",
    },
    {
      title: "Tokyo Discovery",
      price: "₹1,29,500",
      nights: "5 Nights",
      rating: 4.7,
      location: "Tokyo, Japan",
      img: "https://images.unsplash.com/photo-1549693578-d683be217e58?w=1200",
    },
    {
      title: "Maldives Luxe",
      price: "₹1,79,000",
      nights: "4 Nights",
      rating: 4.9,
      location: "Maldives",
      img: "https://images.unsplash.com/photo-1505764706515-aa95265c5abc?w=1200",
    },
    {
      title: "Dubai Adventures",
      price: "₹79,999",
      nights: "5 Nights",
      rating: 4.6,
      location: "Dubai, UAE",
      img: "https://media.istockphoto.com/id/467829216/photo/dubai-marina.jpg?s=612x612&w=0&k=20&c=5KNh7wGSoP9i-UJzT-LtUfXgLHKKoBlPAK67R0LHRQY=",
    },
    {
      title: "Santorini Sunset",
      price: "₹1,39,999",
      nights: "6 Nights",
      rating: 4.8,
      location: "Greece",
      img: "https://www.shutterstock.com/image-photo/europe-summer-destination-traveling-tourism-260nw-2461128857.jpg",
    },
  ],
  testimonials: [
    {
      name: "Aisha Khan",
      role: "Designer",
      rating: 5,
      quote:
        "The Bali package was a dream. Flawless service and breathtaking views!",
      initials: "AK",
    },
    {
      name: "Rahul Mehta",
      role: "Product Manager",
      rating: 5,
      quote:
        "Seamless booking and top-notch support. Already planning my next trip.",
      initials: "RM",
    },
    {
      name: "Saanvi Iyer",
      role: "Engineer",
      rating: 4,
      quote: "Loved the curated experiences in Tokyo—worth every rupee!",
      initials: "SI",
    },
  ],
  destinations: [
    {
      title: "Bali",
      location: "Indonesia",
      rating: 4.8,
      img: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=1200",
      desc: "Temples, beaches, and hidden waterfalls.",
    },
    {
      title: "Paris",
      location: "France",
      rating: 4.9,
      img: "https://images.unsplash.com/photo-1461319805560-d7d0d4a38b6c?w=1200",
      desc: "Art, fashion and croissants for days.",
    },
    {
      title: "Kyoto",
      location: "Japan",
      rating: 4.7,
      img: "https://images.unsplash.com/photo-1545569341-9eb8b30979d5?w=1200",
      desc: "Shrines, gardens, and tea ceremonies.",
    },
    {
      title: "Santorini",
      location: "Greece",
      rating: 4.8,
      img: "https://images.unsplash.com/photo-1505739773434-c7c2972b99d7?w=1200",
      desc: "White-washed villages and sunsets.",
    },
    {
      title: "Maasai Mara",
      location: "Kenya",
      rating: 4.6,
      img: "https://images.unsplash.com/photo-1497979410514-7c58b6b3eaa1?w=1200",
      desc: "Big Five safaris and golden savannahs.",
    },
    {
      title: "Reykjavík",
      location: "Iceland",
      rating: 4.7,
      img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
      desc: "Northern Lights and hot springs.",
    },
  ],
};

function renderPackages() {
  const grid = $("#packagesGrid");
  if (!grid) return;
  grid.innerHTML = DATA.packages
    .map(
      (p) => `
    <div class="package-card">
      <div class="package-image">
        <img src="${p.img}" alt="${p.title}">
        <span class="package-price">${p.price}</span>
      </div>
      <div class="package-content">
        <h3>${p.title}</h3>
        <p>Curated stays, activities, and transfers included.</p>
        <div class="package-info">
          <span>⏱️ ${p.nights}</span>
          <span>📍 ${p.location}</span>
          <span>⭐ ${p.rating}</span>
        </div>
        <a class="book-btn" href="booking.html">Book Now</a>
      </div>
    </div>
  `
    )
    .join("");
}

function renderTestimonials() {
  const grid = $("#testimonialsGrid");
  if (!grid) return;
  grid.innerHTML = DATA.testimonials
    .map(
      (t) => `
    <div class="testimonial-card">
      <div class="testimonial-rating">${"★".repeat(t.rating)}${"☆".repeat(
        5 - t.rating
      )}</div>
      <p class="testimonial-quote">“${t.quote}”</p>
      <div class="testimonial-author">
        <div class="author-avatar">${t.initials}</div>
        <div class="author-info">
          <h4>${t.name}</h4>
          <p>${t.role}</p>
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

function renderDestinations() {
  const grid = $("#destinationsGrid");
  if (!grid) return;
  grid.innerHTML = DATA.destinations
    .map(
      (d) => `
    <div class="destination-card">
      <div class="destination-image">
        <img src="${d.img}" alt="${d.title}">
        <div class="destination-rating">⭐ ${d.rating}</div>
        <div class="destination-overlay">
          <h3>${d.title}</h3>
          <div class="destination-location">📍 ${d.location}</div>
        </div>
      </div>
      <div class="destination-content">
        <p>${d.desc}</p>
      </div>
    </div>
  `
    )
    .join("");
}

/* ========== Auth (Signup & Login) ========== */
function setupAuth() {
  const sForm = $("#signupForm");
  if (sForm)
    sForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("#sname").value.trim();
      const email = $("#semail").value.trim().toLowerCase();
      const pass = $("#spass").value;
      const cpass = $("#scpass").value;
      const msg = $("#signupMessage");
      if (pass !== cpass) {
        msg.textContent = "Passwords do not match.";
        msg.className = "form-message error";
        return;
      }
      const users = getJSON(LS.users, []);
      if (users.some((u) => u.email === email)) {
        msg.textContent = "An account with this email already exists.";
        msg.className = "form-message error";
        return;
      }
      const ph = pass;
      users.push({ name, email, ph, createdAt: new Date().toISOString() });
      setJSON(LS.users, users);
      setJSON(LS.current, { name, email });
      msg.textContent = "Account created! You are now logged in.";
      msg.className = "form-message success";
      setTimeout(() => {
        location.href = "index.html";
      }, 800);
    });

  const lForm = $("#loginForm");
  if (lForm)
    lForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = $("#lemail").value.trim().toLowerCase();
      const pass = $("#lpass").value;
      const msg = $("#loginMessage");
      const ph = pass;
      const users = getJSON(LS.users, []);
      const user = users.find((u) => u.email === email && u.ph === ph);
      if (!user) {
        msg.textContent = "Invalid email or password.";
        msg.className = "form-message error";
        return;
      }
      setJSON(LS.current, { name: user.name, email: user.email });
      msg.textContent = "Logged in successfully! Redirecting...";
      msg.className = "form-message success";
      setTimeout(() => {
        location.href = "index.html";
      }, 800);
    });
}

function setupNewsletter() {
  const form = $("#newsletterForm");
  const email = $("#newsletterEmail");
  const msg = $("#newsletterMessage");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const list = getJSON(LS.newsletter, []);
    list.push({ email: email.value.trim(), at: new Date().toISOString() });
    setJSON(LS.newsletter, list);
    msg.textContent = "Subscribed! Check your inbox for a welcome email.";
    msg.className = "form-message success";
    form.reset();
  });
}

/* ========== Init ========== */
document.addEventListener("DOMContentLoaded", () => {
  setupNav();
  initCarousel();
  renderPackages();
  renderTestimonials();
  renderDestinations();
  // setupContact();
  // setupBooking();
  setupNewsletter();
  setupAuth();
});
