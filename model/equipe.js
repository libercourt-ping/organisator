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
    Equipe.all = Equipe.all.sort((a,b) => {
      if (a.players.length > 0 && b.players.length == 0 ) {
        return -1;
      }
      if (b.players.length > 0 && a.players.length == 0 ) {
        return 1;
      }
      if ((a.players.length == 0 && b.players.length == 0) || (a.players.length > 0 && b.players.length > 0 )) {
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
    Equipe.all.forEach((tm) => {
      const team = document.createElement("div");
      const titleTeam = document.createElement("div");
      const compoTeam = document.createElement("div");
      compoTeam.classList.add("zone");
      compoTeam.id = "zone_" + tm.name;
      titleTeam.innerHTML = tm.division ? `<span>${tm.division} - ${tm.name}</span>` : `<span>${tm.name}</span>`;
      team.appendChild(titleTeam);
      team.appendChild(compoTeam);
      containers.appendChild(team);
      intoZone(compoTeam);
      tm.players.forEach((el) => {
        const playerCard = document.createElement("div");
        playerCard.classList.add("card");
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
        playerCard.innerHTML = `<span class="${clazz}">${el.name}</span>`;
        playerCard.draggable = "true";
        compoTeam.appendChild(playerCard);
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
