function init() {
  const mainContainer = document.createElement("div");
  mainContainer.id = "mainContainer";
  const containers = document.createElement("div");
  containers.id = "containers";
  document.body.appendChild(mainContainer);
  mainContainer.appendChild(containers);
  const tools = document.createElement("div");
  tools.id = "tools";
  mainContainer.appendChild(tools);
  Equipe.showTeam(containers);
  initExportButton(tools);
  initImportButton(tools, containers);
}

initZones();

window.onload = init;
