export const skillCategories = [
  { title: 'Programming Languages', skills: ['JavaScript'] },
  { title: 'Frontend Development', skills: ['HTML5', 'CSS3', 'React'] },
  { title: 'Backend Development', skills: ['Node.js', 'Express.js'] },
  { title: 'Databases', skills: ['SQL', 'MySQL'] },
  { title: 'Mobile App Development', skills: ['Flutter', 'Dart'] },
  { title: 'Computer Science Fundamentals', skills: ['Database Design'] },
  { title: 'Development Tools', skills: ['VS Code', 'Git', 'GitHub'] },
]

export function renderSkills() {
  const grid = document.querySelector('#skills-grid')
  if (!grid) return

  grid.innerHTML = skillCategories.map((category) => `
    <article class="skill-category">
      <h3>${category.title}</h3>
      <div class="skill-items">
        ${category.skills.map((skill) => `<span>${skill}</span>`).join('')}
      </div>
    </article>
  `).join('')
}
