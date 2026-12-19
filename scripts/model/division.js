function getAllDivisions() {
  return Array.from(new Set(Equipe.all.map((el) => el.division))).filter(
    (el) => !!el,
  );
}

/**
 *
 * @param {string | null} currentValue
 * @returns liste déroulante contenant les divisions actives
 */
function selectForDivision(currentValue) {
  const previousValue = (el) =>
    el === currentValue && currentValue != null ? "selected" : "";

  const listDivision = getAllDivisions();
  if (listDivision.length > 0) {
    const options = listDivision.map(
      (el) => `<option ${previousValue(el)} value="${el}">${el}</option>`,
    );
    const curr = currentValue ? `"${currentValue}"` : null;
    const change = `addFreeOption(this, "select-division", ${curr})`;
    return `
        <div id="select-division">
            <label id="label-division" for="division">Division</label>
            <select id="division" type="string" onchange='${change}'>
                ${options.join("\n")}
                <option value="null">Autre</option>
            </select>
        </div>
        `;
  }
  return `
        <div id="select-division">
                <label id="label-division" for="division">Division</label>
                <input id="division" type="string">
            </select>
        </div>
    `;
}

function addFreeOption(value, id, previousValue) {
  if (value.value == "null") {
    document.getElementById("label-division").htmlFor = "_division";
    value.id = "_division";
    const parent = document.getElementById(id);
    const freeOptionLabel = document.createElement("label");
    freeOptionLabel.textContent = Array("Division".length * 2 - 1)
      .fill("\u00A0")
      .join("");
    freeOptionLabel.htmlFor = "division";
    freeOptionLabel.id = "free-label-division";
    const freeOption = document.createElement("input");
    freeOption.id = "division";
    freeOption.value = previousValue;
    const divFree = document.createElement("div");
    divFree.id = "free-select";
    parent.insertAdjacentElement("afterend", divFree);
    divFree.appendChild(freeOptionLabel);
    divFree.appendChild(freeOption);
  } else {
    const element = document.getElementById("division");
    if (element.tagName === "INPUT") {
      document.getElementById("label-division").htmlFor = "division";
      const freeOptionDiv = document.getElementById("free-select");
      if (freeOptionDiv) {
        Array.from(freeOptionDiv.children).forEach((el) => el.remove());
        freeOptionDiv.remove();
      }
      value.id = "division";
    }
  }
}
