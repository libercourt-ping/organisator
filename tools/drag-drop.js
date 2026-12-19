function initZones() {
  document.addEventListener("dragstart", (event) => {
    const carte = event.target.closest('[draggable="true"]');
    if (!carte) return;

    event.dataTransfer.setData("text/plain", carte.id);
    event.dataTransfer.effectAllowed = "move";
    carte.classList.add("is-dragging");
  });

  document.addEventListener("dragend", (event) => {
    const carte = event.target.closest('[draggable="true"]');
    if (carte) carte.classList.remove("is-dragging");
  });
}

function intoZone(zone) {
  zone.addEventListener("dragenter", (event) => {
    event.preventDefault();
    zone.classList.add("is-over");
  });

  zone.addEventListener("dragover", (event) => {
    event.preventDefault(); // Obligatoire pour autoriser le drop
    event.dataTransfer.dropEffect = "move";
  });

  zone.addEventListener("dragleave", (event) => {
    if (!zone.contains(event.relatedTarget)) {
      zone.classList.remove("is-over");
    }
  });

  zone.addEventListener("drop", (event) => {
    event.preventDefault();
    zone.classList.remove("is-over");

    const id = event.dataTransfer.getData("text/plain");
    Equipe.dropPlayerInIdCard(zone, id);
  });
}
