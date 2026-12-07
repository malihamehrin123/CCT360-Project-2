//Card for each recipe
function cardHTML(item) {
    return `
    <div class="col-12 md:col-6 lg:col-3">
    <div class="card h-100">
    <img src="${item.image}" class="w-100" alt="${item.title}">

    <div class="card-body d-flex flex-column">
    <h3 class="card-title">${item.title}</h3>
    <p>${item.category} . ${item.time} . ${item.difficulty}</p>
    <p>${item.description}</p>
    <a href="detail.html" class="btn-solid theme-primary">
    Details
    </a>
    <button type="button" class="btn-solid theme-primary mt-auto save-btn"
    data-id="${item.id}" aria-pressed="false">
    Save
    </button>
    </div>
    </div>
    </div>`;
}
const itemList = document.querySelector("#itemList");
itemList.innerHTML = items.map(cardHTML).join("");