const repositoryList = document.querySelector("#repositories");
const statusMessage = document.querySelector("#status");

function formatDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(date);
}

function renderRepositories(repositories) {
  const fragment = document.createDocumentFragment();

  repositories.forEach((repository) => {
    const item = document.createElement("li");
    item.className = "repository-card";

    const link = document.createElement("a");
    link.className = "repository-name";
    link.href = repository.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = repository.name;

    const description = document.createElement("p");
    description.className = "repository-description";
    description.textContent = repository.description;

    const metadata = document.createElement("p");
    metadata.className = "repository-meta";

    const language = document.createElement("span");
    language.textContent = repository.language;

    const date = document.createElement("span");
    date.textContent = `收藏于 ${formatDate(repository.starredAt)}`;

    metadata.append(language, date);
    item.append(link, description, metadata);
    fragment.append(item);
  });

  repositoryList.replaceChildren(fragment);
}

async function loadRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`无法读取收藏记录（${response.status}）`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("收藏记录格式无效");
    }

    renderRepositories(repositories);
    statusMessage.textContent = repositories.length
      ? ""
      : "还没有收藏记录。";
  } catch (error) {
    statusMessage.textContent = "加载收藏记录失败，请稍后重试。";
    console.error("Failed to load starred repositories:", error);
  }
}

loadRepositories();
