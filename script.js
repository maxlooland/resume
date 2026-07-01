document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('theme-toggle');
  const printBtn = document.getElementById('print-btn');
  const body = document.body;

  // --- Theme Management ---
  const savedTheme = localStorage.getItem('theme') || 'dark';
  if (savedTheme === 'light') {
    body.classList.remove('dark-theme');
    body.classList.add('light-theme');
  } else {
    body.classList.add('dark-theme');
    body.classList.remove('light-theme');
  }

  themeToggle.addEventListener('click', () => {
    if (body.classList.contains('dark-theme')) {
      body.classList.replace('dark-theme', 'light-theme');
      localStorage.setItem('theme', 'light');
    } else {
      body.classList.replace('light-theme', 'dark-theme');
      localStorage.setItem('theme', 'dark');
    }
  });

  // --- Print Management ---
  printBtn.addEventListener('click', () => {
    window.print();
  });

  // --- Interactive Skill Highlighting ---
  const highlightableTags = document.querySelectorAll('.tag.highlightable');
  const inlineSkills = document.querySelectorAll('.inline-skill');

  function addHighlight(skillName) {
    if (!skillName) return;
    
    // Highlight sidebar tags
    highlightableTags.forEach(tag => {
      if (tag.getAttribute('data-skill') === skillName) {
        tag.classList.add('highlighted-tag');
      }
    });

    // Highlight experience text skills
    inlineSkills.forEach(skill => {
      if (skill.getAttribute('data-skill') === skillName) {
        skill.style.color = 'var(--accent)';
        skill.style.fontWeight = 'bold';
      }
    });
  }

  function removeHighlight(skillName) {
    if (!skillName) return;

    highlightableTags.forEach(tag => {
      if (tag.getAttribute('data-skill') === skillName) {
        tag.classList.remove('highlighted-tag');
      }
    });

    inlineSkills.forEach(skill => {
      if (skill.getAttribute('data-skill') === skillName) {
        skill.style.color = '';
        skill.style.fontWeight = '';
      }
    });
  }

  // Sidebar tags listeners
  highlightableTags.forEach(tag => {
    const skill = tag.getAttribute('data-skill');
    tag.addEventListener('mouseenter', () => addHighlight(skill));
    tag.addEventListener('mouseleave', () => removeHighlight(skill));
  });

  // Inline experience skills listeners
  inlineSkills.forEach(skill => {
    const skillName = skill.getAttribute('data-skill');
    skill.addEventListener('mouseenter', () => addHighlight(skillName));
    skill.addEventListener('mouseleave', () => removeHighlight(skillName));
  });
});
