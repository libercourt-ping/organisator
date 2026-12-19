new Joueur("Théo Benoît");
new Joueur("Mano Fuchs", 0.75);
new Joueur("Ludo Dervaux");
new Joueur("Vincent Pierson");
new Joueur("Eric Hilaire");
new Joueur("Hamed Atmane");
new Joueur("Quentin Dubrulle", 0);
new Joueur("Nathalie Milles", 0);
new Joueur("Yolan Wac", 0.5);
new Joueur("Steven Tomassone");
new Joueur("Yohan Guilbert");
new Joueur("Léo Benoît", 0.25);
new Joueur("Cédric Bouquet");
new Joueur("Tony Delaval", 0.75);
new Joueur("Lucas Delgehier");

//const regional = [
  new Joueur("Thierry Guilbert");
  new Joueur("Thierry Jeanssens");
  new Joueur("Jean-Louis Rousselle");
  new Joueur("Vincent Darul");
//];
//regional.forEach((el) => r4.addPlayer(el));

//const _d1 = [
  new Joueur("Sylvain Ghesquier");
  new Joueur("Christophe Ghesquier");
  new Joueur("Yves Wacrenier");
  new Joueur("Jean-Marc Carion");
  new Joueur("Christopher Guilbert");
//];
//_d1.forEach((el) => d1.addPlayer(el));

//const _d3 = [
  new Joueur("Sébastien Jeanssens");
  new Joueur("Claude Dutemple", 0.1);
  new Joueur("Mathéo Dervaux");
  new Joueur("Jean-Michel Cormont");
  new Joueur("Bruno Roger");
//];
//_d3.forEach((el) => d3.addPlayer(el));

// const _j1 = [
  new Joueur("Florine Lavoisier");
  new Joueur("Hugo Dubrulle");
  new Joueur("Brünnhilde Stehle");
//];
//_j1.forEach((el) => j1.addPlayer(el));

Joueur.all.forEach((el) => {
  //if (!Equipe.all.some((tm) => tm.players.includes(el))) {
    unattributed.addPlayer(el);
  //}
});
  
