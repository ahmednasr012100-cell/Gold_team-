/* =========================================================
   StudentHub - Main JavaScript File
   ========================================================= */

/* ---------- 1. Sample services data ----------
   All services are stored in one simple array of objects.
   Each page reads from this list to display cards. */
const services = [
  { id: 1, name: "Math Tutoring", category: "Tutoring", provider: "Omar Ali", year: "4th Year, Engineering", price: "100 EGP / hour",
    description: "One-on-one help with Calculus, Linear Algebra and Statistics, explained step by step.",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=900&q=80" },
  { id: 2, name: "Physics Tutoring", category: "Tutoring", provider: "Mariam Khaled", year: "3rd Year, Science", price: "110 EGP / hour",
    description: "Mechanics, electricity and waves made simple with solved exam problems.",
    image: "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=900&q=80" },
  { id: 3, name: "English Writing Coaching", category: "Tutoring", provider: "Nour Hany", year: "4th Year, Languages", price: "90 EGP / hour",
    description: "Improve essays, reports and academic writing with personal feedback.",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900&q=80" },
  { id: 4, name: "Logo Design", category: "Design", provider: "Sara Mohamed", year: "3rd Year, Fine Arts", price: "150 EGP",
    description: "A clean, modern logo for your club, project or small business with 2 revisions.",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=900&q=80" },
  { id: 5, name: "CV Design", category: "Design", provider: "Laila Samir", year: "4th Year, Business", price: "120 EGP",
    description: "A professional, ATS-friendly CV layout that helps you stand out for internships.",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=900&q=80" },
  { id: 6, name: "Presentation Slides Design", category: "Design", provider: "Karim Fathy", year: "2nd Year, Mass Communication", price: "80 EGP / 10 slides",
    description: "Beautiful, readable slides for your graduation project or class presentation.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=900&q=80" },
  { id: 7, name: "C++ Programming Help", category: "Programming", provider: "Ahmed Hassan", year: "4th Year, Computer Science", price: "120 EGP / hour",
    description: "Debugging, OOP concepts and data structures explained clearly for your assignments.",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=900&q=80" },
  { id: 8, name: "Web Development", category: "Programming", provider: "Mostafa Ibrahim", year: "4th Year, Computer Science", price: "500 EGP / project",
    description: "A responsive website using HTML, CSS and JavaScript for your portfolio or project.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&q=80" },
  { id: 9, name: "Python & Data Analysis", category: "Programming", provider: "Hana Tarek", year: "3rd Year, Data Science", price: "130 EGP / hour",
    description: "Learn Python basics, Pandas and charts for your data analysis course.",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=900&q=80" },
  { id: 10, name: "Document Printing", category: "Printing", provider: "Youssef Adel", year: "2nd Year, Commerce", price: "2 EGP / page",
    description: "Fast black & white printing of notes and assignments, ready on campus.",
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=900&q=80" },
  { id: 11, name: "Color Poster Printing", category: "Printing", provider: "Salma Nabil", year: "3rd Year, Applied Arts", price: "40 EGP / poster",
    description: "High-quality A3 color posters for events, research and exhibitions.",
    image: "https://images.unsplash.com/photo-1562564055-71e051d33c19?w=900&q=80" },
  { id: 12, name: "Project Binding", category: "Printing", provider: "Ali Mahmoud", year: "4th Year, Engineering", price: "35 EGP / copy",
    description: "Spiral or hard-cover binding for reports and graduation projects.",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=900&q=80" }
];

/* ---------- 2. Create the HTML for one service card ---------- */
function createServiceCard(service) {
  return `
    <article class="service-card">
      <img src="${service.image}" alt="${service.name}">
      <div class="card-body">
        <span class="badge">${service.category}</span>
        <h3>${service.name}</h3>
        <p>${service.description}</p>
        <div class="card-footer">
          <div class="provider">Provided by <strong>${service.provider}</strong></div>
          <div class="price">${service.price}</div>
        </div>
        <div class="card-actions">
          <a href="details.html?id=${service.id}" class="btn btn-primary btn-small">View Details</a>
        </div>
      </div>
    </article>`;
}

/* ---------- 3. Show a list of services inside a container ---------- */
function displayServices(list, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let html = "";
  for (let i = 0; i < list.length; i++) {
    html += createServiceCard(list[i]);
  }
  container.innerHTML = html;

  // Show a "no results" message if the list is empty
  const noResults = document.getElementById("noResults");
  if (noResults) noResults.style.display = list.length === 0 ? "block" : "none";
}

/* ---------- 4. Mobile navigation (hamburger menu) ---------- */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

if (hamburger) {
  hamburger.addEventListener("click", function () {
    navLinks.classList.toggle("open");
  });
}

/* ---------- 5. Services page: search + category filter ---------- */
let selectedCategory = "All";

function filterServices() {
  const searchInput = document.getElementById("searchInput");
  const searchText = searchInput.value.toLowerCase().trim();

  // Keep only services that match the search text AND the category
  const filtered = services.filter(function (service) {
    const matchesName = service.name.toLowerCase().includes(searchText);
    const matchesCategory = selectedCategory === "All" || service.category === selectedCategory;
    return matchesName && matchesCategory;
  });

  displayServices(filtered, "servicesGrid");
}

if (document.getElementById("servicesGrid")) {
  // If we came from the home page search, read the text from the URL (?search=...)
  const params = new URLSearchParams(window.location.search);
  const searchInput = document.getElementById("searchInput");
  if (params.get("search")) searchInput.value = params.get("search");

  // Filter every time the user types
  searchInput.addEventListener("input", filterServices);

  // Category buttons
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      filterButtons.forEach(function (b) { b.classList.remove("active"); });
      button.classList.add("active");
      selectedCategory = button.dataset.category;
      filterServices();
    });
  });

  filterServices();
}

/* ---------- 6. Category pages (Tutoring, Design, ...) ----------
   The grid has a data-category attribute that tells us what to show. */
const categoryGrid = document.getElementById("categoryGrid");
if (categoryGrid) {
  const category = categoryGrid.dataset.category;
  const list = services.filter(function (s) { return s.category === category; });
  displayServices(list, "categoryGrid");
}

/* ---------- 7. Home page search: go to services page ---------- */
const homeSearchForm = document.getElementById("homeSearchForm");
if (homeSearchForm) {
  homeSearchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const text = document.getElementById("homeSearch").value.trim();
    window.location.href = "services.html?search=" + encodeURIComponent(text);
  });
}

/* ---------- 8. Service details page ----------
   Reads the id from the URL (details.html?id=3) and fills the page. */
const detailsPage = document.getElementById("detailsPage");
if (detailsPage) {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id")) || 1;
  const service = services.find(function (s) { return s.id === id; }) || services[0];

  document.title = service.name + " | StudentHub";
  document.getElementById("detailImage").src = service.image;
  document.getElementById("detailImage").alt = service.name;
  document.getElementById("detailCategory").textContent = service.category;
  document.getElementById("detailTitle").textContent = service.name;
  document.getElementById("detailDescription").textContent = service.description +
    " Sessions and deliveries are arranged directly with the student provider at a time that suits you, either on campus or online.";
  document.getElementById("detailPrice").textContent = service.price;
  document.getElementById("detailProvider").textContent = service.provider;
  document.getElementById("detailYear").textContent = service.year;
  document.getElementById("detailCat2").textContent = service.category;

  // Simple email made from the provider's name, e.g. ahmed.hassan@studenthub.edu
  const email = service.provider.toLowerCase().replace(" ", ".") + "@studenthub.edu";
  document.getElementById("detailEmail").textContent = email;

  // The request button passes the service name to the request page
  document.getElementById("requestBtn").href = "request.html?service=" + encodeURIComponent(service.name);
}

/* ---------- 9. Fill the "Select Service" dropdown ---------- */
const serviceSelect = document.getElementById("service");
if (serviceSelect) {
  services.forEach(function (s) {
    const option = document.createElement("option");
    option.value = s.name;
    option.textContent = s.name + " - " + s.provider;
    serviceSelect.appendChild(option);
  });

  // Pre-select the service if it came from the details page
  const params = new URLSearchParams(window.location.search);
  if (params.get("service")) serviceSelect.value = params.get("service");
}

/* ---------- 10. Form validation (Request + Contact forms) ---------- */

// Show or hide the error style on one field
function setError(input, hasError) {
  const group = input.parentElement;
  if (hasError) group.classList.add("has-error");
  else group.classList.remove("has-error");
}

// Check that an email looks like name@domain.com
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Validate any form: every input with the "required" attribute must be filled
function validateForm(form) {
  let isValid = true;
  const fields = form.querySelectorAll("[required]");

  fields.forEach(function (field) {
    let fieldOk = field.value.trim() !== "";
    if (field.type === "email" && fieldOk) fieldOk = isValidEmail(field.value.trim());
    if (field.type === "tel" && fieldOk) fieldOk = /^[0-9+\s-]{8,15}$/.test(field.value.trim());
    setError(field, !fieldOk);
    if (!fieldOk) isValid = false;
  });

  return isValid;
}

// Connect a form to validation and a success message
function setupForm(formId, successText) {
  const form = document.getElementById(formId);
  if (!form) return;
  const message = form.querySelector(".form-message");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    if (validateForm(form)) {
      message.className = "form-message success";
      message.textContent = successText;
      form.reset();
    } else {
      message.className = "form-message error";
      message.textContent = "Please fill in all required fields correctly.";
    }
    message.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // Remove the red error as soon as the user fixes a field
  form.querySelectorAll("[required]").forEach(function (field) {
    field.addEventListener("input", function () { setError(field, false); });
  });
}

setupForm("requestForm", "Your service request has been submitted successfully.");
setupForm("contactForm", "Thank you! Your message has been sent. We will reply within 24 hours.");

/* ---------- 11. Back to top button ---------- */
const backToTop = document.getElementById("backToTop");
if (backToTop) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 400) backToTop.classList.add("show");
    else backToTop.classList.remove("show");
  });
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- 12. Footer year ---------- */
const yearSpan = document.getElementById("year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();
