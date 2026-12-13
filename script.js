const gradesTable = document.querySelector("#grades-table");
const sortButton = document.querySelector("#sort-modules");

let ascending = true;

sortButton.addEventListener("click", () => {
  for (const yearGroup of gradesTable.tBodies) {
    // Sort module rows, not the Year 3 or Year 4 heading.
    const rows = Array.from(yearGroup.rows).filter(
      (row) => row.cells[0].tagName === "TD"
    );

    rows.sort((a, b) => {
      const nameA = a.cells[0].textContent.trim();
      const nameB = b.cells[0].textContent.trim();

      return ascending
        ? nameA.localeCompare(nameB)
        : nameB.localeCompare(nameA);
    });

    // Move the whole row so the grade stays with its module.
    rows.forEach((row) => yearGroup.appendChild(row));
  }

  ascending = !ascending;
  sortButton.textContent = ascending ? "Sort modules A–Z" : "Sort modules Z–A";
});

const projectSearch = document.querySelector("#project-search");
const searchResults = document.querySelector("#project-search-results");
const projectCards = document.querySelectorAll("#projects article");

function searchProjects() {
  const searchTerm = projectSearch.value.trim().toLowerCase();
  let visibleCount = 0;

  projectCards.forEach((card) => {
    // Search the text already inside each card.
    const matches = card.textContent.toLowerCase().includes(searchTerm);
    card.hidden = !matches;

    if (matches) visibleCount++;
  });

  searchResults.textContent = visibleCount === 0
    ? "No matching projects. Try a different search."
    : `Showing ${visibleCount} of ${projectCards.length} projects.`;
}

projectSearch.addEventListener("input", searchProjects);
searchProjects();

