const projectData = require("../src/public/project-data.json");

const midpoint = Math.ceil(projectData.length / 2);
const set1 = projectData.slice(0, midpoint);
const set2 = projectData.slice(midpoint);
const sets = [set1, set2];

const buildProjectSection = (templateCheerio, set, setIndex) => {
  const projectsSection = templateCheerio(
    `[data-projects-section-${setIndex + 1}]`
  );

  projectsSection.empty();

  set.forEach((project, index) => {
    const isEven = index % 2 === 0;
    const lineDirection = isEven ? "left" : "right";
    const scrollSpeed = isEven ? 8 : -8;
    const scrollDirection = isEven ? "right" : "left";
    const featured = setIndex === 0 && index === 0;

    // Add line before project
    const lineBefore = `<span class="home__projects__line ${lineDirection}"><span></span></span>`;
    projectsSection.append(lineBefore);

    const labelInner = featured
      ? `<div class="label__inner label-1">
         <p>FEATURED <br /> PROJECTS (${projectData.length})</p>
         <p>${project.role}</p>
       </div>`
      : `<div class="label__inner">
         <p>${project.role}</p>
       </div>`;

    const label = `
    <div class="home__projects__project__label">
      ${labelInner}
    </div>`;

    const hasLink = Boolean(project.link && project.link.trim());
    const heading = `
      <h2 class="home__projects__project__title"
          data-scroll=""
          data-scroll-direction="horizontal"
          data-scroll-speed="${scrollSpeed}">
        <span class="inline-ovh">
          <div class="title__main ${scrollDirection}">
            <span class="slide-up"
                  data-content="${project.title}"
                  aria-hidden="true"></span>
            ${project.title}
          </div>
        </span>
      </h2>`;

    const title = hasLink
      ? `
    <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="home__projects__project__link">${heading}
    </a>`
      : `
    <div class="home__projects__project__link">${heading}
    </div>`;

    const badges = (project.tags || [])
      .map((tag) => `<span class="badge">${tag}</span>`)
      .join("");
    const cta = hasLink
      ? `
        <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="project__cta">
          <span>${project.link.includes("github.com") ? "GitHub" : "Live Site"}</span>
          <span class="share-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13.337 7.845l-7.173 7.173-1.178-1.179 7.172-7.172H5.837V5h9.166v9.167h-1.666V7.845z" fill="currentColor"/>
            </svg>
          </span>
        </a>`
      : "";

    const meta = `
    <div class="project__meta">
      <p class="project__desc">${project.description}</p>
      <div class="project__footer">
        <div class="project__badges">${badges}</div>${cta}
      </div>
    </div>`;

    // Build project block
    const projectEl = `<div class="home__projects__project ${scrollDirection}">
      ${label}
      ${title}
      ${meta}
    </div>`;
    projectsSection.append(projectEl);
  });

  // Add final line
  const finalLine = `<span class="home__projects__line ${
    set.length % 2 === 0 ? "left" : "right"
  }"><span></span></span>`;
  projectsSection.append(finalLine);
};

const buildProjectsSection = async (templateCheerio) => {
  sets.forEach((set, index) => {
    buildProjectSection(templateCheerio, set, index);
  });
};

module.exports = {
  buildProjectsSection,
};
