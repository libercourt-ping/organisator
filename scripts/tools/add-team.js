function addTeam() {
  createDialog(
    "Ajouter une équipe",
    `
    ${selectForDivision()}

    <div>
        <label for="team">Nom</label>
        <input id="team" type="string"/>
    </div>
    `,
    () => {
      const division = document.getElementById("division").value;
      const name = document.getElementById("team").value;
      if (division || name) {
        new Equipe(division ?? null, name);
        Equipe.showTeam();
      }
    },
  );
}

function initAddTeamButton(destination) {
  createButton("+ Équipe", destination, () => addTeam(), "é");
}
