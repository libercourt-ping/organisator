class Joueur {
  /**
   * @type {Joueur[]}
   */
  static all = [];

  /**
   *
   * @param {string} name
   * @param {number} motivationRank
   */
  constructor(name, motivationRank = 1) {
    this.name = name;
    this.motivationRank = motivationRank;
    Joueur.all.push(this);
  }

  static clear() {
    Joueur.all.forEach((el) => {
      delete el.name;
      delete el.motivationRank;
    });
    Joueur.all = [];
  }
}
