(function initManagement() {
  const browser = document.querySelector("[data-management-browser]");
  const tabs = window.RESELLIO_PROJECT_DOC?.tabs;
  if (!browser || !tabs?.length) return;

  const nav = browser.querySelector("[data-management-nav]");
  const picker = browser.querySelector("[data-management-select]");
  const article = browser.querySelector(".management-article");
  const context = browser.querySelector("[data-management-context]");
  const title = browser.querySelector("[data-management-title]");
  const summary = browser.querySelector("[data-management-summary]");
  const content = browser.querySelector("[data-management-content]");
  const records = new Map(tabs.map((tab) => [tab.id, tab]));
  const links = new Map();
  const overviewGroup = "Project Overview";
  const defaultGroup = "Project Management";
  const groupOrder = [
    overviewGroup,
    "Product Management",
    defaultGroup,
    "Sprint Retrospectives",
    "Unrelated"
  ];
  const groups = new Map(groupOrder.map((name) => [name, []]));

  function element(tag, text) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  for (const tab of tabs) {
    const groupName = tab.group || defaultGroup;
    if (!groups.has(groupName)) groups.set(groupName, []);
    groups.get(groupName).push(tab);
  }

  for (const [groupName, groupTabs] of groups) {
    if (!groupTabs.length) continue;
    const list = element("ul");
    let options = picker;
    if (groupName !== overviewGroup) {
      const label = element("p", groupName);
      label.className = "management-group";
      nav.append(label);
      options = element("optgroup");
      options.label = groupName;
      picker.append(options);
    }
    nav.append(list);

    for (const tab of groupTabs) {
      const item = element("li");
      const link = element("a", tab.title);
      link.href = "#" + tab.id;
      link.dataset.documentId = tab.id;
      links.set(tab.id, link);
      item.append(link);
      list.append(item);

      const option = element("option", tab.title);
      option.value = tab.id;
      options.append(option);
    }
  }

  function renderTable(block, tabTitle) {
    const wrapper = element("div");
    wrapper.className = "table-wrap";
    wrapper.tabIndex = 0;
    wrapper.setAttribute("role", "region");
    wrapper.setAttribute("aria-label", block.caption || tabTitle + " table");

    const table = element("table");
    if (block.caption) table.append(element("caption", block.caption));
    const head = table.createTHead();
    const header = head.insertRow();
    for (const value of block.rows[0]) {
      const cell = element("th", value);
      cell.scope = "col";
      header.append(cell);
    }
    const body = table.createTBody();
    for (const values of block.rows.slice(1)) {
      const row = body.insertRow();
      values.forEach((value, index) => {
        if (index === 0) {
          const cell = element("th", value);
          cell.scope = "row";
          row.append(cell);
        } else {
          row.insertCell().textContent = value;
        }
      });
    }
    wrapper.append(table);
    return wrapper;
  }

  function renderBlock(block, tabTitle, firstHeadingLevel) {
    if (block.kind === "heading") {
      return element(Number(block.level) > firstHeadingLevel ? "h4" : "h3", block.text);
    }
    if (block.kind === "list") {
      const list = element(block.ordered ? "ol" : "ul");
      block.items.forEach((item) => list.append(element("li", item)));
      return list;
    }
    if (block.kind === "table" && block.rows?.length) {
      return renderTable(block, tabTitle);
    }
    if (block.kind === "code") {
      const pre = element("pre");
      pre.append(element("code", block.text));
      return pre;
    }
    return element("p", block.text || "");
  }

  const findId = (pattern) => tabs.find((tab) => pattern.test(tab.title))?.id;
  const previousLinks = new Map([
    ["delivery", findId(/deliverables|status/i)],
    ["rice", findId(/^rice\b/i)],
    ["raci", findId(/^raci\s+matrix\s*$/i)],
    ["risks", findId(/risk matrix|risk register|potential risks/i)]
  ]);

  function fromHash() {
    const hash = window.location.hash.slice(1);
    return records.has(hash) ? hash : previousLinks.get(hash) || tabs[0].id;
  }

  let openDocumentId;
  function openDocument(id, { focus = false, changeUrl = false } = {}) {
    const tab = records.get(id);
    if (!tab) return;

    if (id !== openDocumentId) {
      links.get(openDocumentId)?.removeAttribute("aria-current");
      links.get(id).setAttribute("aria-current", "location");
      picker.value = id;
      context.textContent = [tab.group || defaultGroup, tab.date].filter(Boolean).join(" · ");
      title.textContent = tab.title;
      summary.textContent = tab.summary || "";
      summary.hidden = !tab.summary;
      const firstHeadingLevel = Number(tab.blocks.find((block) => block.kind === "heading")?.level) || 3;
      content.replaceChildren(...tab.blocks.map((block) => renderBlock(block, tab.title, firstHeadingLevel)));
      openDocumentId = id;
    }

    if (changeUrl && window.location.hash !== "#" + id) {
      try {
        history.pushState(null, "", "#" + id);
      } catch {
        window.location.hash = id;
      }
    }
    if (focus) {
      title.focus({ preventScroll: true });
      article.scrollIntoView({ block: "start" });
    }
  }

  nav.addEventListener("click", (event) => {
    const link = event.target.closest("[data-document-id]");
    if (!link || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    openDocument(link.dataset.documentId, { focus: true, changeUrl: true });
  });
  picker.addEventListener("change", () => openDocument(picker.value, { focus: true, changeUrl: true }));
  window.addEventListener("hashchange", () => openDocument(fromHash()));
  window.addEventListener("popstate", () => openDocument(fromHash()));

  openDocument(fromHash());
  document.querySelector("[data-management-fallback]").hidden = true;
  browser.hidden = false;
})();
