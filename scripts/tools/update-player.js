/**
 *
 * @param {Joueur} player
 */
function updatePlayer(player) {
  createDialog(
    "Modifier un joueur",
    `
    <div>
        <label for="player">Nom</label>
        <input id="player" type="string" value="${player.name}"/>
    </div>
    <div>
        <label for="rank">Participation</label>
        <input id="rank" type="number" min="0" max="100" step="25" value="${player.motivationRank * 100}"/>
    </div>`,
    () => {
      const valuePlayer = document.getElementById("player").value;
      const rankPlayer = parseInt(document.getElementById("rank").value) / 100;

      if (player) {
        player.name = valuePlayer;
        player.motivationRank = rankPlayer;
        Equipe.showTeam();
      }
    },
  );
}
