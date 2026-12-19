/**
 *
 * @param {Equipe} team
 */
function updateTeam(team) {
  createDialog(
    "Modifier une équipe",
    `
    ${selectForDivision(team.division)}

    <div>
        <label for="team">Nom</label>
        <input id="team" type="string" value="${team.name}"/>
    </div>
    `,
    () => {
      const division = document.getElementById("division").value;
      const name = document.getElementById("team").value;
      if (name || division) {
        team.name = name;
        team.division = division;
        Equipe.showTeam();
      }
    },
  );
}
