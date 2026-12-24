(() => {
  const script = document.currentScript;
  const current = document.documentElement.classList.contains("silver")
    ? "silver"
    : script.dataset.version;
  const versions = [
    ["silver", "銀白灰版", "./?theme=silver"],
    ["cards", "陽光卡片版", "./"],
    ["studio", "暖陽企業版", "studio/"],
    ["tech", "廣告科技版", "../"]
  ];

  const button = document.createElement("button");
  button.type = "button";
  button.className = "version-toggle";
  button.setAttribute("popovertarget", "versions");
  button.setAttribute("aria-label", "切換版本");
  button.innerHTML = '<span aria-hidden="true"></span>版本';

  const menu = document.createElement("nav");
  menu.id = "versions";
  menu.setAttribute("popover", "auto");
  menu.setAttribute("aria-label", "切換版本");
  for (const [id, label, path] of versions) {
    const link = document.createElement("a");
    link.href = new URL(path, script.src);
    link.textContent = label;
    if (id === current) link.setAttribute("aria-current", "page");
    menu.append(link);
  }
  document.body.append(button, menu);
})();
