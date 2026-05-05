function runProject() {
    const name = document.getElementById('project-name').value;
    const desc = document.querySelector('.edit-area').value;
    const subject = document.getElementById('subject-select').value;
    const classVal = document.getElementById('class-select').value;

    if (!name) {
        alert("Введите название проекта!");
        return;
    }

    const newProject = {
        id: Date.now().toString(),
        name: name,
        description: desc,
        subject: subject === 'custom' ? document.getElementById('custom-subject').value : subject,
        audience: classVal
    };

    let projects = JSON.parse(localStorage.getItem('userProjects')) || [];
    projects.push(newProject);
    localStorage.setItem('userProjects', JSON.stringify(projects));

    window.location.href = 'index.html';
}

function renderProjects(isEditMode = false) {
    const container = document.getElementById('projects-container');
    const projects = JSON.parse(localStorage.getItem('userProjects')) || [];

    if (projects.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-folder-open"></i>
                <p>Пока нет рабочих проектов</p>
            </div>`;
        return;
    }

    container.innerHTML = projects.map(p => `
        <div class="card ${isEditMode ? 'edit-mode-active' : ''}" id="${p.id}">
            <div class="card-header">
                <div class="card-icon">🚀</div>
                <button class="delete-btn" onclick="deleteProject('${p.id}')" style="${isEditMode ? 'display:block' : 'display:none'}">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
            <h4>${p.name}</h4>
            <p>${p.description.substring(0, 100)}...</p>
            <div class="card-tags">
                <span class="mini-tag">${p.subject}</span>
                <span class="mini-tag">${p.audience}</span>
            </div>
            <div class="card-dot"></div>
        </div>
    `).join('');
}

function showMyProjects() {
    renderProjects(true); 
}

function showDefaultProjects() {
    renderProjects(false); 
}

function deleteProject(id) {
    if (confirm("Удалить этот проект?")) {
        let projects = JSON.parse(localStorage.getItem('userProjects')) || [];
        projects = projects.filter(p => p.id !== id);
        localStorage.setItem('userProjects', JSON.stringify(projects));
        renderProjects(true);
    }
}
function handleSubjectChange() {
    const select = document.getElementById('subject-select');
    const customInput = document.getElementById('custom-subject-input');
    
    if (select.value === 'custom') {
        customInput.style.display = 'block';
        customInput.focus();
    } else {
        customInput.style.display = 'none';
    }
}

function runProject() {
    const name = document.getElementById('project-name').value;
    const desc = document.getElementById('project-desc').value;
    const select = document.getElementById('subject-select');
    const classVal = document.getElementById('class-select').value;
    
    let finalSubject = select.value;
    if (select.value === 'custom') {
        finalSubject = document.getElementById('custom-subject-input').value;
    }

    if (!name || !finalSubject || !classVal) {
        alert("Заполните все поля (Название, Предмет и Курс)!");
        return;
    }

    const newProject = {
        id: Date.now().toString(),
        name: name,
        description: desc,
        subject: finalSubject,
        audience: classVal
    };

    let projects = JSON.parse(localStorage.getItem('userProjects')) || [];
    projects.push(newProject);
    localStorage.setItem('userProjects', JSON.stringify(projects));

    window.location.href = 'index.html';
}