
const projects = [
  {
    name: "Aurahub",
    description: "Video Streaming Platform",
    url: "https://aurahub.ashwathama249.workers.dev"
  },
  {
    name: "Stream Flow",
    description: "Live video streamer through link.",
    url: "https://stream-flow.ashwathama249.workers.dev"
  },
];

const projectList = document.getElementById("project-list");

document.getElementById("count").textContent =
  `${projects.length} PROJECTS`;

projectList.innerHTML = projects.map(project => `
  <article class="project">
    <div class="project-info">
      <h2>${project.name}</h2>
      <p>${project.description}</p>
    </div>

    <a href="${project.url}"
       target="_blank"
       rel="noopener noreferrer">
      Visit ↗
    </a>
  </article>
`).join("");
