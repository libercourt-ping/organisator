class Equipe {
  /**
   * @type {Equipe[]}
   */
  static all = [];

  /**
   *
   * @param {string | null} division
   * @param {string} name
   */
  constructor(division, name) {
    /**
     * @type {string}
     */
    this.division = division;
    /**
     * @type {string}
     */
    this.name = name;
    /**
     * @type {Joueur[]}
     */
    this.players = [];

    Equipe.all.push(this);
  }

  /**
   *
   * @param {Joueur} joueur
   */
  addPlayer(joueur) {
    this.players.push(joueur);
  }

  /**
   *
   * @param {Joueur} joueur
   */
  removePlayer(joueur) {
    this.players = this.players.filter((el) => el != joueur);
  }

  static sortEquipes() {
    Equipe.all = Equipe.all.sort((a, b) => {
      if (a.players.length > 0 && b.players.length == 0) {
        return -1;
      }
      if (b.players.length > 0 && a.players.length == 0) {
        return 1;
      }
      if (
        (a.players.length == 0 && b.players.length == 0) ||
        (a.players.length > 0 && b.players.length > 0)
      ) {
        if (a.division && !b.division) {
          return 1;
        }
        if (b.division && !a.division) {
          return -1;
        }
        return a.name.localeCompare(b.name);
      }
      return 0;
    });
  }

  static showTeam() {
    const containers = document.getElementById("containers");
    const childrenToDelete = Array.from(containers.children);
    childrenToDelete.forEach((el) => el.remove());

    Equipe.sortEquipes();
    const elements = Equipe.all;

    if (elements.length == 0) {
      containers.classList.add("inactive");
      containers.innerHTML = `
      <div class="resume">
        <p>
          <strong>Organisator</strong> est un outil qui permet de <strong>prévisualiser le placement des joueurs dans les différentes équipes</strong>,
          <br/>d'un club de sport par exemple.
        </p>
        <p>
          Veuillez <strong>importer des données JSON</strong> pour pouvoir paramétrer les équipes et les joueurs.
          <br/>
        </p>
        <i>Le format du fichier est le suivant :</i>
        <pre>
          <code class="language-json">
          [
            {
              "division" : "Départemental 4",
              "name" : "Libercourt CP 4",
              "players" : [
                {
                  "name" : "Joueur 1", 
                  "motivationRank" : 100
                },
                ...
              ]
            },
            ...
          ]
          </code>
        </pre>
        <p>
          Vous pouvez également créer directement vos équipes manuellement, ainsi que vos joueurs.
          <br/> Vous pourrez alors ensuite <strong>exporter ces nouvelles données</strong> vers un fichier dédié, 
          <br/> qui pourra ensuite être <strong>réimporté</strong>.
        </p>
      </div>
        `;
      hljs.highlightAll();
      return;
    }
    containers.classList.remove("inactive");

    elements.forEach((tm) => {
      const team = document.createElement("div");
      const titleTeam = document.createElement("div");
      const compoTeam = document.createElement("div");
      compoTeam.classList.add("zone");
      compoTeam.id = "zone_" + tm.name;
      const idTeam = `team_${tm.name.replace(" ", "_")}`;
      const actionTeam = `
        <div class="action-team">
            <span class="edit" id="edit_${idTeam}">\u270E</span>
            <span class="cross-remove" id="delete_${idTeam}">\u2715</span>
        </div>`;
      titleTeam.innerHTML = tm.division
        ? `<span>${tm.division} - ${tm.name}</span>${actionTeam}`
        : `<span>${tm.name}</span>${actionTeam}`;
      team.appendChild(titleTeam);
      team.appendChild(compoTeam);
      containers.appendChild(team);
      intoZone(compoTeam);
      const spanRemoveTeam = document.getElementById("delete_" + idTeam);
      const spanEditTeam = document.getElementById("edit_" + idTeam);
      spanRemoveTeam.setAttribute("team", tm.division + "¤" + tm.name);
      spanEditTeam.setAttribute("team", tm.division + "¤" + tm.name);
      spanRemoveTeam.addEventListener("click", function () {
        const data = this.getAttribute("team");
        const [division, name] = data.split("¤");

        Equipe.all = Equipe.all.filter(
          (el) => !(el.name === name && el.division === division),
        );
        Equipe.showTeam();
      });
      spanEditTeam.addEventListener("click", function () {
        const data = this.getAttribute("team");
        const [division, name] = data.split("¤");

        const team = Equipe.all.find(
          (el) => el.name === name && el.division === division,
        );

        if (team) {
          updateTeam(team);
        }
      });
      tm.players
        .sort((a, b) => b.motivationRank - a.motivationRank)
        .forEach((el) => {
          const playerCard = document.createElement("div");
          playerCard.id = "card_" + el.name.replace(" ", "_");
          playerCard.setAttribute("player", el.name);
          const clazz =
            el.motivationRank === 1
              ? "full"
              : el.motivationRank === 0
                ? "empty"
                : el.motivationRank > 0.5
                  ? "unfull"
                  : "random";
          playerCard.classList.add("card", clazz);
          const name = el.name.split(" ");
          const idPlayer = `player_${el.name.replace(" ", "_")}`;
          const actionPlayer = `
            <div class="action-player">
                <span class="edit" id="edit_${idPlayer}">\u270E</span>
                <span class="cross-remove" id="delete_${idPlayer}">\u2715</span>
            </div>`;
          playerCard.innerHTML = `<span>${name[0]}</span><span>${name[1]}</span>${actionPlayer}`;
          playerCard.draggable = "true";
          compoTeam.appendChild(playerCard);

          const spanRemovePlayer = document.getElementById(
            "delete_" + idPlayer,
          );
          const spanEditPlayer = document.getElementById("edit_" + idPlayer);
          spanRemovePlayer.setAttribute("player", el.name);
          spanEditPlayer.setAttribute(
            "player",
            JSON.stringify([el.name, el.motivationRank]),
          );

          spanRemovePlayer.addEventListener("click", function () {
            const data = this.getAttribute("player");

            const equipe = Equipe.all.find((el) =>
              el.players.some((p) => p.name === data),
            );
            if (equipe) {
              equipe.players = equipe.players.filter((el) => el.name !== data);
            }
            Equipe.showTeam();
          });
          spanEditPlayer.addEventListener("click", function () {
            const data = JSON.parse(this.getAttribute("player"));
            const [name, rank] = data;

            const player = Joueur.all.find(
              (el) => el.name === name && el.motivationRank === rank,
            );

            if (player) {
              updatePlayer(player);
            }
          });
        });
    });
  }

  static clear() {
    Equipe.all.forEach((el) => {
      delete el.division;
      delete el.name;
      delete el.players;
    });
    Equipe.all = [];
  }

  /**
   *
   * @param {HTMLElement} zone
   * @param {string} id
   */
  static dropPlayerInIdCard(zone, id) {
    const carte = document.getElementById(id);
    if (carte) {
      const team = zone.id.split("zone_")[1];
      const equipe = Equipe.all.find((el) => el.name === team);
      const playerName = carte.getAttribute("player");
      const player = Joueur.all.find((el) => el.name === playerName);
      if (player) {
        const previousZone = Equipe.all.find((el) =>
          el.players.includes(player),
        );
        previousZone.removePlayer(player);
        equipe.addPlayer(player);
        Equipe.showTeam();
      }
      zone.appendChild(carte);
    }
  }
}
