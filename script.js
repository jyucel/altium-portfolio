let allProjects = [];

async function loadProjects() {
    try {
        const response = await fetch('projects.json');
        allProjects = await response.json();
        updateStats();
        renderProjects();
    } catch (error) {
        document.getElementById('projects-grid').innerHTML = 
            '<div class="empty">Kunde inte ladda projects.json. Se README för instruktioner.</div>';
        console.error(error);
    }
}

function updateStats() {
    const total = allProjects.length;
    const withThumbs = allProjects.filter(p => p.hasThumbnail).length;
    document.getElementById('project-count').textContent = 
        `${total} projekt • ${withThumbs} med preview`;
}

function renderProjects() {
    const grid = document.getElementById('projects-grid');
    const search = document.getElementById('search').value.toLowerCase();
    const category = document.getElementById('category-filter').value;
    const sortBy = document.getElementById('sort').value;
    
    let projects = allProjects.filter(p => {
        const matchesSearch = !search || 
            p.name.toLowerCase().includes(search) ||
            (p.description && p.description.toLowerCase().includes(search));
        const matchesCategory = category === 'all' || p.category === category;
        return matchesSearch && matchesCategory;
    });
    
    projects.sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        if (sortBy === 'date-desc') return (b.lastModified || '').localeCompare(a.lastModified || '');
        if (sortBy === 'date-asc') return (a.lastModified || '').localeCompare(b.lastModified || '');
        return 0;
    });
    
    if (projects.length === 0) {
        grid.innerHTML = '<div class="empty">Inga projekt matchar filtren.</div>';
        return;
    }
    
    grid.innerHTML = projects.map(p => renderCard(p)).join('');
}

function renderCard(p) {
    const thumbnail = p.hasThumbnail 
        ? `<img src="projects/${p.slug}/preview.png" alt="${p.name}" loading="lazy">`
        : `<div class="project-thumbnail-placeholder">Ingen preview än</div>`;
    
    const date = p.lastModified 
        ? new Date(p.lastModified).toLocaleDateString('sv-SE')
        : 'Okänt datum';
    
    const links = [];
    if (p.hasSchematic) {
        links.push(`<a href="projects/${p.slug}/schematic.pdf" class="project-link" target="_blank" rel="noopener">Schema</a>`);
    }
    if (p.hasBom) {
        links.push(`<a href="projects/${p.slug}/bom.csv" class="project-link" target="_blank" rel="noopener">BOM</a>`);
    }
    if (p.github) {
        links.push(`<a href="${p.github}" class="project-link" target="_blank" rel="noopener">GitHub</a>`);
    }
    
    return `
        <div class="project-card" onclick="window.location.href='projects/${p.slug}/'">
            <div class="project-thumbnail">
                ${thumbnail}
                <span class="category-badge ${p.category}">${p.category}</span>
            </div>
            <div class="project-info">
                <div class="project-name">${escapeHtml(p.name)}</div>
                <div class="project-description">${escapeHtml(p.description || '')}</div>
                <div class="project-meta">
                    <span>${date}</span>
                    <span>${p.revision || ''}</span>
                </div>
            </div>
            <div class="project-links" onclick="event.stopPropagation()">
                ${links.join('')}
            </div>
        </div>
    `;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

document.getElementById('search').addEventListener('input', renderProjects);
document.getElementById('category-filter').addEventListener('change', renderProjects);
document.getElementById('sort').addEventListener('change', renderProjects);

loadProjects();
