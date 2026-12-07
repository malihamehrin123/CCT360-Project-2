//Card for each recipe
function cardHTML(item) {
    return `
    <div class="col-12 md:col-6 lg:col-3">
    <div class="card h-100 recipe-${item.id}">
    <img src="${item.image}" class="w-100" alt="${item.title}">

    <div class="card-body d-flex flex-column">
    <h3 class="card-title">${item.title}</h3>
    <p class="recipe-meta">${item.category} . ${item.time} . ${item.difficulty}</p>
    <p>${item.description}</p>
    <div class="card-actions">
    <a href="detail.html" class="btn-solid theme-primary">
    Details
    </a>
    <button type="button" class="btn-solid theme-primary save-btn"
    data-id="${item.id}" aria-pressed="false">
    Save
    </button>
    </div>
    </div>
    </div>
    </div>`;
}
const itemList = document.querySelector("#itemList");
if (itemList) {
    itemList.innerHTML = items.map(cardHTML).join("");

const savedIds = [];
const savedCount = document.querySelector("#savedCount");

//Save buttons and saved counter
itemList.addEventListener("click", event => {
    const btn = event.target.closest(".save-btn");
    if (!btn) return;

    const id = Number(btn.dataset.id);
    const isSaved = btn.classList.toggle("is-saved");
    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", isSaved);

    if (isSaved) {
        savedIds.push(id);
    } else {
        savedIds.splice(savedIds.indexOf(id), 1);
    }
    savedCount.textContent = savedIds.length;
});
}

//Dark Mode
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", goDark);
});

//Read more and show less
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

if (noteBtn) {
    noteBtn.addEventListener("click", () => {
        const isHidden = note.classList.toggle("d-none");
        noteBtn.textContent = isHidden ? "Read more" : "Show less";
        noteBtn.setAttribute("aria-expanded", !isHidden);
    });
}

//Live character counter for the contact page 
const message = document.querySelector("#message");
const charCount = document.querySelector("#charCount");
if (message) {
    message.addEventListener("input", () => {
        charCount.textContent = message.value.length + " characters";
    });
}