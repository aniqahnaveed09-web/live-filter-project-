const items = ["cake",
  "chocolate",
  "croissant",
  "cookie",
  "candy",
  "brownie",
  "cupcake",
  "donut",
  "macaron",
  "muffin",
  "tart",
  "waffle"];
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("search");
const itemsList = document.getElementById("itemsList");

function renderItems(arrayToDisplay) {
  itemsList.replaceChildren(); // Clears the old list first

  if (arrayToDisplay.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No items found";
    itemsList.append(li);
    return;
  }

  arrayToDisplay.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    li.classList.add("item");
    itemsList.append(li);
  });
}

// Runs when you click the Search button or press Enter
searchForm.addEventListener("submit", (e) => {
  e.preventDefault(); // Stops the page from reloading
  const searchText = searchInput.value.trim().toLowerCase();

  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(searchText)
  );

  renderItems(filteredItems);
});

// Show all items initially
renderItems(items);