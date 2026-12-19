function exportComposition() {
  createDialog(
    "Exporter les équipes",
    `
      <div>
        <label for="file">Nom du fichier</label>
        <input type="string" id="file"></input>
      </div>
      
      <div>
        <input type="checkbox" id="emptyTeams"></input>
        <label for="emptyTeams">Inclure les équipes vides</label>
      </div>
    `,
    () => {
      const filename = document.getElementById("file").value;
      const checkbox = document.getElementById("emptyTeams");
      const isChecked = checkbox.checked;

      if (filename === null) {
        return;
      }

      const data = isChecked
        ? Equipe.all
        : Equipe.all.filter((el) => el.players.length > 0);
      const jsonArr = JSON.stringify(data);
      const blob = new Blob([jsonArr], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (filename) {
        const h1 = document.getElementsByTagName("h1").item(0);
        updateHeader(h1.parentElement, filename);
      }
    },
  );
}

/**
 *
 * @param {HTMLElement} destination
 * @returns
 */
function initExportButton(destination) {
  setInterval(function () {
    let controller = new AbortController();
    const equipe = Equipe.all.length;
    const exportButton = document.getElementById("export-button");
    if (equipe > 0) {
      if (!exportButton) {
        const button = createButton(
          "Export",
          destination,
          exportComposition,
          "e",
          controller,
        );
        button.id = "export-button";
      }
      if (window["keytool-export"] == false) {
        controller = new AbortController();
        addKeytool("e", exportComposition, controller);
        window["keytool-export"] = true;
      }
    } else {
      if (exportButton) {
        exportButton.remove();
        controller.abort();
        window["keytool-export"] = false;
      }
    }
  }, 10);
}
