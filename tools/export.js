function exportComposition() {
  const filename = prompt("Nom du fichier : ");
  const data = Equipe.all;
  const jsonArr = JSON.stringify(data);
  console.log(jsonArr);
  const blob = new Blob([jsonArr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 *
 * @param {HTMLElement} destination
 * @returns
 */
function initExportButton(destination) {
  const button = document.createElement("button");
  button.addEventListener("click", exportComposition);
  button.textContent = "Export";
  destination.appendChild(button);
}
