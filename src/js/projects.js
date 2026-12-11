export const projects = [
  {
    title: 'FoodLink',
    mark: 'FL',
    image: '/images/projects/foodlink.jpg',
    imageAlt: 'FoodLink project logo',
    description: 'A Figma prototype for a smart food donation and rescue app, including donor login, dashboard, donations, pickup requests, and profile screens.',
    status: 'Under development · Figma prototype',
    technologies: ['Figma', 'UI/UX', 'Planned Web App'],
    github: 'https://github.com/Iqtedar-Hassan/FoodLink---Smart-Food-Donation-Rescue-App',
  },
  {
    title: 'UrbanRoute AI',
    mark: 'UR',
    image: '/images/projects/urbanroute.png',
    imageAlt: 'UrbanRoute AI route-planning project graphic',
    imageClass: 'project-image--trim-transparent-margin',
    description: 'An intelligent traffic route optimization concept focused on graph representations, Dijkstra’s algorithm, A* search, and route comparison.',
    status: 'Academic algorithm project',
    technologies: ['Graph Algorithms', 'Dijkstra', 'A* Search'],
    github: 'https://github.com/Iqtedar-Hassan/UrbanRoute-AI',
  },
  {
    title: 'EduCore',
    mark: 'EC',
    image: '/images/projects/educore.jpg',
    imageAlt: 'EduCore academic management project logo',
    description: 'A full-stack smart university management system with role-based dashboards, academic records, attendance, fees, analytics, and SQL database features.',
    status: 'Implemented academic project',
    technologies: ['React', 'Node.js', 'Express.js', 'MySQL', 'SQL'],
    github: 'https://github.com/Iqtedar-Hassan/EduCore',
  },
  {
    title: 'Campus Explorer',
    mark: 'CE',
    image: '/images/projects/campus-explorer.png',
    imageAlt: 'Campus Explorer project logo',
    description: 'A cross-platform Flutter application for exploring campus facilities with navigation, animated UI, facility details, and responsive layouts.',
    status: 'Implemented Flutter project',
    technologies: ['Flutter', 'Dart', 'Material Design'],
    github: 'https://github.com/Iqtedar-Hassan/Campus-Explorer',
  },
  {
    title: 'My-Profile',
    mark: 'MP',
    description: 'A Flutter and Dart personal profile application featuring demo login, profile navigation, animated transitions, and contact information.',
    status: 'Implemented learning project',
    technologies: ['Flutter', 'Dart', 'Material Design'],
    github: 'https://github.com/Iqtedar-Hassan/My-Profile',
  },
  {
    title: 'DiceUp',
    mark: 'DU',
    image: '/images/projects/diceup.jpg',
    imageAlt: 'DiceUp Ludo-style project illustration',
    description: 'An offline-first Flutter Ludo game with AI opponents, pass-and-play for 2–4 players, configurable rules, and SQLite match history and saved-game recovery. Online multiplayer and Flutter-to-backend integration are not implemented.',
    status: 'In Development',
    technologies: ['Flutter', 'Dart', 'SQLite', 'NestJS (auth)'],
    github: 'https://github.com/Iqtedar-Hassan/DiceUp',
    githubLabel: 'View GitHub (empty repository) ↗',
  },
]

export function renderProjects() {
  const grid = document.querySelector('#projects-grid')
  if (!grid) return

  grid.innerHTML = projects.map((project) => `
    <article class="project-card">
      <div class="project-preview">
        ${project.image
          ? `<img${project.imageClass ? ` class="${project.imageClass}"` : ''} src="${project.image}" alt="${project.imageAlt}" loading="lazy" />`
          : `<div class="project-preview-mark" aria-hidden="true">${project.mark}</div>`}
      </div>
      <div class="project-body">
        <p class="project-status">${project.status}</p>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-tags" aria-label="Technologies">
          ${project.technologies.map((technology) => `<span>${technology}</span>`).join('')}
        </div>
        ${project.github || project.live
          ? `<div class="project-links">
              ${project.github ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer">${project.githubLabel || 'View GitHub ↗'}</a>` : ''}
              ${project.live ? `<a href="${project.live}" target="_blank" rel="noopener noreferrer">View Live Demo ↗</a>` : ''}
            </div>`
          : ''}
      </div>
    </article>
  `).join('')
}
