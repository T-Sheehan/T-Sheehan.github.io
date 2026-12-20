function createProjectCard(projectId, isFeatured = false) {
    const project = projects[projectId];

    if (!project) {
        console.warn(`Project not found: ${projectId}`);
        return "";
    }

    const heading = isFeatured ? "h3" : "h2";

    const linkText = isFeatured
        ? "View Project"
        : "View Case Study";

    const roleText = isFeatured
        ? project.role
        : `${project.role} | ${project.year}`;

    const visibleTags = isFeatured
        ? project.tags.slice(0, 4)
        : project.tags;

    const tags = visibleTags
        .map(tag => `<span>${tag}</span>`)
        .join("");

    return `
        <article class="project-card">

            <a class="project-media ${projectId}"
               href="${project.url}"
               aria-label="View ${project.title}"
               style="background-image:
                   linear-gradient(
                       to top,
                       rgba(0, 0, 0, 0.85),
                       rgba(0, 0, 0, 0.05) 70%
                   ),
                   url('${project.image}');">

                <div class="project-media-label">
                    <strong>${project.title}</strong>

                    <span>
                        ${project.engine} | ${project.language}
                    </span>
                </div>

            </a>

            <div class="project-content">

                <span class="project-category">
                    ${project.type}
                </span>

                <${heading}>${project.title}</${heading}>

                <p class="project-role">
                    ${roleText}
                </p>

                <p class="project-description">
                    ${project.description}
                </p>

                <div class="tags">
                    ${tags}
                </div>

                <a class="project-link"
                   href="${project.url}">
                    ${linkText} &rarr;
                </a>

            </div>

        </article>
    `;
}


function renderProjects(containerId, projectIds, isFeatured = false) {
    const container = document.getElementById(containerId);

    if (!container) {
        return;
    }

    container.innerHTML = projectIds
        .map(id => createProjectCard(id, isFeatured))
        .join("");
}


document.addEventListener("DOMContentLoaded", () => {

    // Homepage.
    renderProjects(
        "featured-project-grid",
        featuredProjects,
        true
    );

    // Projects page.
    renderProjects(
        "all-projects-grid",
        Object.keys(projects)
    );

});