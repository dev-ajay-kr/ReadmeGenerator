export const generateMarkdown = (
    profile,
    socials,
    skills,
    widgets,
    projects
) => {
    const { name, tagline, githubUsername, summary } = profile;

    const intro = `
<h1 align="center">Hi there, I'm ${name} 👋</h1>
<h3 align="center">${tagline}</h3>
`;

    const aboutMe = summary ? `
---

### 🧐 About Me

${summary}
` : '';

    const projectsSection = projects && projects.length > 0 ? `
### 🚀 My Projects

${projects.map(p => p.url && p.name ? `- **[${p.name}](${p.url})**: ${p.description || ''}` : '').filter(Boolean).join('\n')}
` : '';

    const widgetsMap = widgets.reduce((acc, widget) => {
        acc[widget.id] = widget.enabled;
        return acc;
    }, {});

    const profileViews = widgetsMap.profileViews ? `
<p align="left">
  <img src="https://komarev.com/ghpvc/?username=${githubUsername}&label=Profile%20views&color=0e75b6&style=flat-square" alt="${githubUsername}" />
</p>` : '';

    const trophy = widgetsMap.trophy ? `
<p align="center">
  <a href="https://github.com/ryo-ma/github-profile-trophy">
    <img src="https://github-profile-trophy.vercel.app/?username=${githubUsername}&theme=radical&no-frame=true&no-bg=true&margin-w=4" alt="${githubUsername}" />
  </a>
</p>` : '';

    const socialLinks = `
### 🤝 Connect with Me

<p align="left">
${socials
    .filter(s => s.enabled && s.url)
    .map(s => `  <a href="${s.url}" target="_blank" rel="noreferrer"><img src="https://img.shields.io/badge/${s.name.replace(/\s/g, '_')}-20232A?style=for-the-badge&logo=${s.id}&logoColor=white" alt="${s.name}"/></a>`)
    .join('\n')}
</p>
`;

    const skillsSection = `
### 🛠️ Languages and Tools

<p align="left">
${skills
    .filter(skill => skill.enabled)
    .map(skill => `  <a href="#" target="_blank" rel="noreferrer"><img src="${skill.iconUrl}" alt="${skill.name}" width="40" height="40"/></a>`)
    .join('\n')}
</p>
`;

    const statsCards = `
### 📊 GitHub Stats

<p align="center">
${widgetsMap.topLangs ? `<img align="center" src="https://github-readme-stats.vercel.app/api/top-langs?username=${githubUsername}&show_icons=true&locale=en&layout=compact&theme=radical" alt="${githubUsername}" />` : ''}
${widgetsMap.statsCard ? `<img align="center" src="https://github-readme-stats.vercel.app/api?username=${githubUsername}&show_icons=true&locale=en&theme=radical" alt="${githubUsername}" />` : ''}
${widgetsMap.streakStats ? `<img align="center" src="https://github-readme-streak-stats.herokuapp.com/?user=${githubUsername}&theme=radical" alt="${githubUsername}" />` : ''}
${widgetsMap.activityGraph ? `<img align="center" src="https://github-readme-activity-graph.vercel.app/graph?username=${githubUsername}&bg_color=1e293b&color=ffffff&line=0891b2&point=ffffff&area=true&hide_border=true" alt="activity graph" />` : ''}
${widgetsMap.profileDetails ? `<img align="center" src="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=${githubUsername}&theme=radical" alt="profile details" />` : ''}
${widgetsMap.productiveTime ? `<img align="center" src="https://github-profile-summary-cards.vercel.app/api/cards/productive-time?username=${githubUsername}&theme=radical&utcOffset=0" alt="productive time" />` : ''}
${widgetsMap.reposPerLang ? `<img align="center" src="https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=${githubUsername}&theme=radical" alt="repos per language" />` : ''}
${widgetsMap.mostCommitLang ? `<img align="center" src="https://github-profile-summary-cards.vercel.app/api/cards/most-commit-language?username=${githubUsername}&theme=radical" alt="most commit language" />` : ''}
</p>
`;
    
    return [
        intro,
        profileViews,
        trophy,
        aboutMe,
        projectsSection,
        socialLinks,
        skillsSection,
        statsCards,
    ].filter(Boolean).join('\n\n');
};