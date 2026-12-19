/**
 *
 * @param {string} title
 * @param {HTMLElement} destination
 * @param {() => void} fun
 * @param {string | null} keytool
 * @param {AbortController} controller
 */
function createButton(title, destination, fun, keytool, controller) {
  const button = document.createElement("button");
  button.classList.add("button-tool");
  button.addEventListener("click", () => {
    fun();
  });
  button.textContent = title;
  destination.appendChild(button);
  if (keytool) {
    const absoluteSpan = document.createElement("span");
    absoluteSpan.id = "key_" + keytool;
    absoluteSpan.textContent = keytool;
    absoluteSpan.classList.add("keytool");
    button.style.position = "relative";
    button.appendChild(absoluteSpan);
  }
  addKeytool(keytool, fun, controller);
  document.addEventListener("keyup", (event) => {
    if (!event.ctrlKey || !event.metaKey) {
      Array.from(document.getElementsByClassName("keytool")).forEach(
        (el) => (el.style.display = "none"),
      );
    }
  });
  return button;
}

function addKeytool(keytool, fun, controller) {
  const absoluteSpan = document.getElementById("key_" + keytool);
  document.addEventListener(
    "keydown",
    (event) => {
      const isMod = event.ctrlKey || event.metaKey;
      if (isMod) {
        absoluteSpan.style.display = "block";
      } else {
        absoluteSpan.style.display = "none";
      }

      if (
        isMod &&
        !event.shiftKey &&
        !event.altKey &&
        event.key.toLowerCase() === keytool
      ) {
        event.preventDefault();
        setTimeout(fun, 200);
      }
    },
    controller ? { signal: controller.signal } : {},
  );
}
