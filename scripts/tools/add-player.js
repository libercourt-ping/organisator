function addPlayer() {
  createDialog(
    "Ajouter un joueur",
    `
    <div>
        <label for="player">Nom</label>
        <input id="player" type="string"/>
    </div>
    <div>
        <label for="rank">Participation</label>
        <input id="rank" type="number" min="0" max="100" step="25" value="100"/>
    </div>`,
    () => {
      const valuePlayer = document.getElementById("player").value;
      const rankPlayer = parseInt(document.getElementById("rank").value) / 100;
      const team = Equipe.all.find((el) => !el.division);
      const pl = new Joueur(valuePlayer, rankPlayer);
      if (team) {
        team.addPlayer(pl);
      } else {
        const unattr = new Equipe(null, "Non attribué");
        unattr.addPlayer(pl);
      }

      Equipe.showTeam();
    },
  );
}

function initAddPlayerButton(destination) {
  createButton("+ Joueur", destination, () => addPlayer(), "j");
}
