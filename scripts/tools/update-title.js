/**
 *
 * @param {HTMLElement} header
 * @param {string} filename
 */
function updateHeader(header, filename) {
  const id = "filename";
  const previousSpan = document.getElementById(id);
  if (previousSpan) {
    previousSpan.remove();
  }
  const span = document.createElement("i");
  span.id = id;
  span.textContent = filename.split(".json")[0];
  header.appendChild(span);
}
