
const jyucel = "jyucel";

async function loadProjects() {
    const container = document.getElementById('projects');
    
    try {
        // Läs manifest (genererad av GitHub Action, eller manuellt)
        const manifest = await fetch('manifest.json').then(r => r.json());
        
        if (!manifest.projects || manifest.projects.length === 0) {
            container.innerHTML = '<div class="loading">Inga projekt än. Lägg till mapp i projects/ och pusha.</div>';
            return;
        }
        
        container.innerHTML = '';
        
        for (const proj of manifest.projects) {
            const card = await renderProject(proj);
            container.appendChild(card);
        }
    } catch (error) {
        container.innerHTML = `<div class="error">Kunde inte ladda projekt. Se README.<br><small>${error.message}</small></div>`;
        console.error(error);
    }
}

async function renderProject(proj) {
    const div = document.createElement('article');
    div.className = 'project';
    
    // Hämta info.md om det finns
    let content = '';
    let title = proj.slug;
    try {
        const info = await fetch(`projects/${proj.slug}/info.md`).then(r => {
            if (!r.ok) throw new Error('no info.md');
            return r.text();
        });
        const parsed = parseMarkdown(info);
        title = parsed.title || proj.slug;
        content = parsed.html;
    } catch (e) {
        content = '<p><em>Ingen beskrivning än.</em></p>';
    }
    
    // Bilder
    const imagesHtml = proj.images.length > 0 
        ? `<div class="project-images">
             ${proj.images.map(img => 
                `<img src="projects/${proj.slug}/${img}" alt="${title}" loading="lazy" onclick="showLightbox(this.src)">`
             ).join('')}
           </div>`
        : '';
    
    // GitHub-repo-info (om vi vet slug)
    const githubUrl = `https://github.com/${jyucel}/${proj.slug}`;
    
    div.innerHTML = `
        <div class="project-header">
            <h2>${escapeHtml(title)}</h2>
            <div class="project-meta">${proj.slug}</div>
        </div>
        <div class="project-content">${content}</div>
        ${imagesHtml}
        <div class="project-links">
            <a href="${githubUrl}" target="_blank" rel="noopener">GitHub →</a>
        </div>
    `;
    
    return div;
}

function parseMarkdown(md) {
    // Väldigt enkel markdown-parser
    const lines = md.split('\n');
    let title = null;
    const bodyLines = [];
    
    for (const line of lines) {
        if (!title && line.startsWith('# ')) {
            title = line.substring(2).trim();
        } else {
            bodyLines.push(line);
        }
    }
    
    let html = bodyLines.join('\n');
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
    html = html.replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank">$1</a>');
    html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>.+<\/li>\n?)+/g, '<ul>$&</ul>');
    html = html.split(/\n\n+/).map(p => 
        p.startsWith('<ul>') || p.startsWith('<h') ? p : `<p>${p.replace(/\n/g, '<br>')}</p>`
    ).join('\n');
    
    return { title, html };
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showLightbox(src) {
    let lb = document.querySelector('.lightbox');
    if (!lb) {
        lb = document.createElement('div');
        lb.className = 'lightbox';
        lb.innerHTML = '<img>';
        lb.onclick = () => lb.classList.remove('active');
        document.body.appendChild(lb);
    }
    lb.querySelector('img').src = src;
    lb.classList.add('active');
}

loadProjects();
