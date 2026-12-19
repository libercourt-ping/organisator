function importComposition(containers) {
  const input = document.createElement("input");
  input.type = "file";
  input.id = "importJson";
  input.accept = ".json";
  input.style.display = "none";
  document.body.appendChild(input);
  input.click();
  input.addEventListener("change", async function () {
    const fichier = event.target.files[0];
    if (!fichier) {
      document.body.removeChild(input);
      return;
    }

    try {
      Equipe.clear();
      Joueur.clear();
      Equipe.showTeam(containers);
      const text = await fichier.text();
      const data = JSON.parse(text);
      document.body.removeChild(input);
      const teams = Array.from(data);
      console.log(teams);
      teams.forEach((el) => {
        const team = new Equipe(el.division, el.name);
        el.players.forEach((pl) => {
          const joueur = new Joueur(pl.name, pl.motivationRank);
          team.addPlayer(joueur);
        });
      });

      Equipe.showTeam(containers);
    } catch (e) {
      console.error("Le fichier JSON n'est pas valide", e);
      document.body.removeChild(input);
    }
  });
}

/**
 *
 * @param {HTMLElement} destination
 * @param {HTMLElement} containers
 * @returns
 */
function initImportButton(destination, containers) {
  const button = document.createElement("button");
  button.addEventListener("click", () => importComposition(containers));
  button.textContent = "Import";
  destination.appendChild(button);
}
