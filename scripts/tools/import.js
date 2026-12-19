function importComposition() {
  const input = document.createElement("input");
  input.type = "file";
  input.id = "importJson";
  input.accept = ".json";
  input.style.display = "none";
  document.body.appendChild(input);
  input.click();
  input.addEventListener("change", async (event) => {
    /**
     * @type {File}
     */
    const fichier = event.target.files[0];
    if (!fichier) {
      document.body.removeChild(input);
      return;
    }

    try {
      Equipe.clear();
      Joueur.clear();
      Equipe.showTeam();
      const text = await fichier.text();
      const data = JSON.parse(text);
      document.body.removeChild(input);
      const teams = Array.from(data);
      teams.forEach((el) => {
        const team = new Equipe(el.division, el.name);
        el.players.forEach((pl) => {
          const joueur = new Joueur(pl.name, pl.motivationRank);
          team.addPlayer(joueur);
        });
      });

      Equipe.showTeam();
      const h1 = document.getElementsByTagName("h1").item(0);
      updateHeader(h1.parentElement, fichier.name);
    } catch (e) {
      console.error("Le fichier JSON n'est pas valide", e);
      document.body.removeChild(input);
    }
  });
}

/**
 *
 * @param {HTMLElement} destination
 */
function initImportButton(destination) {
  createButton("Import", destination, () => importComposition(), "i");
}
