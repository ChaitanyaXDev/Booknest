// Replace this with your shop's WhatsApp number, including country code, without + or spaces.
const WHATSAPP_NUMBER = "910000000000";

const books = [
  {title:"The Silent Patient",author:"Alex Michaelides",category:"Fiction",price:"₹399",tag:"Reader favourite",cover:"c1",display:"THE<br>SILENT<br>PATIENT"},
  {title:"Atomic Habits",author:"James Clear",category:"Self-growth",price:"₹499",tag:"Popular",cover:"c2",display:"ATOMIC<br>HABITS"},
  {title:"The Great Gatsby",author:"F. Scott Fitzgerald",category:"Classics",price:"₹299",tag:"Timeless",cover:"c3",display:"THE GREAT<br>GATSBY"},
  {title:"The Psychology of Money",author:"Morgan Housel",category:"Business",price:"₹399",tag:"Bestseller",cover:"c4",display:"THE<br>PSYCHOLOGY<br>OF MONEY"},
  {title:"It Ends with Us",author:"Colleen Hoover",category:"Fiction",price:"₹349",tag:"",cover:"c5",display:"IT ENDS<br>WITH US"},
  {title:"Ikigai",author:"Héctor García & Francesc Miralles",category:"Self-growth",price:"₹299",tag:"",cover:"c6",display:"IKIGAI"},
  {title:"Pride and Prejudice",author:"Jane Austen",category:"Classics",price:"₹249",tag:"Classic pick",cover:"c7",display:"PRIDE AND<br>PREJUDICE"},
  {title:"The Lean Startup",author:"Eric Ries",category:"Business",price:"₹450",tag:"",cover:"c8",display:"THE LEAN<br>STARTUP"}
];

const grid = document.getElementById("bookGrid");
const searchInput = document.getElementById("bookSearch");
let activeCategory = "All";

function renderBooks() {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = books.filter(book =>
    (activeCategory === "All" || book.category === activeCategory) &&
    `${book.title} ${book.author} ${book.category}`.toLowerCase().includes(term)
  );
  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state">No matching books found. Try another title or ask us to source it for you.</div>';
    return;
  }
  grid.innerHTML = filtered.map(book => `
    <article class="book-card">
      <div class="cover-wrap">
        ${book.tag ? `<span class="book-tag">${book.tag}</span>` : ""}
        <div class="cover ${book.cover}"><span>${book.display}</span><small>BOOKNEST EDITION</small></div>
      </div>
      <div class="book-info">
        <span class="book-category">${book.category}</span>
        <h3>${book.title}</h3>
        <p class="book-author">by ${book.author}</p>
        <div class="book-bottom"><span class="book-price">${book.price}</span><a class="enquire-link" href="${whatsappLink(`Hi BookNest! I'm interested in "${book.title}" by ${book.author}. Is it available?`)}" target="_blank" rel="noopener">Enquire ↗</a></div>
      </div>
    </article>`).join("");
}

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest(".filter");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderBooks();
});
searchInput.addEventListener("input", renderBooks);

document.getElementById("menuToggle").addEventListener("click", () => {
  const nav = document.getElementById("nav");
  const open = nav.classList.toggle("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("nav").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
}));

document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = `Hello BookNest!%0AName: ${form.get("name")}%0APhone: ${form.get("phone")}%0AEnquiry: ${form.get("message")}`;
  window.open(whatsappLink(decodeURIComponent(message)), "_blank", "noopener");
});

document.getElementById("whatsappFloat").href = whatsappLink("Hello BookNest! I'd like to know more about your books.");
document.getElementById("year").textContent = new Date().getFullYear();
renderBooks();
