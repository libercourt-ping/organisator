/**
 * @param {string} title
 * @param {string} bodyModal
 * @param {() => void} fun
 */
function createDialog(title, bodyModal, fun) {
  if (window["isModalActive"] === true) {
    return;
  }
  const dialog = document.createElement("dialog");
  dialog.classList.add("dialog");
  dialog.setAttribute("aria-labelledby", "dialog-title");
  dialog.innerHTML = `
    <h2>${title}</h2>
    ${bodyModal}
    <form method="dialog">
        <button id="cancel" value="cancel">Annuler</button>
        <button id="confirm" value="confirm">Valider</button>
    </form>
  `;
  document.body.appendChild(dialog);
  dialog.showModal();
  window["isModalActive"] = true;
  dialog.addEventListener(
    "close",
    () => {
      window["isModalActive"] = false;
      dialog.remove();
    },
    { once: true },
  );
  document.getElementById("cancel").addEventListener("click", function () {
    window["isModalActive"] = false;
    dialog.remove();
  });
  document.getElementById("confirm").addEventListener("click", function () {
    fun();
    window["isModalActive"] = false;
    dialog.remove();
  });
  return dialog;
}
