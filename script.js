let tasks = [];


window.onload = () => {
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks = savedTasks;
    renderTasks();
};


function saveToStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}


function addTask() {
    const input = document.getElementById('task-input');
    const text = input.value.trim();
    if (!text) {
        alert('Please, write a task!');
        return;
    }

    const task = {
        id: Date.now(),
        text,
        completed: false,
        category: 'DESIGN'
    };

    tasks.push(task);
    saveToStorage();
    renderTasks();
    input.value = '';
}

function renderTasks() {
    const containers = document.querySelectorAll('.task-container');
    containers.forEach(c => c.innerHTML = '');

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.draggable = true;
        li.dataset.id = task.id;

        if (task.completed) li.classList.add('completed');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => toggleTask(task.id));

        const p = document.createElement('p');
        p.textContent = task.text;

        li.appendChild(checkbox);
        li.appendChild(p);

        const container = document.querySelector(`.task-container[data-category="${task.category}"]`);
        container.appendChild(li);

        li.addEventListener('dragstart', () => li.classList.add('dragging'));
        li.addEventListener('dragend', () => li.classList.remove('dragging'));
    });

    containers.forEach(c => {
        c.addEventListener('dragover', e => e.preventDefault());
        c.addEventListener('drop', () => {
            const dragging = document.querySelector('.dragging');
            if (!dragging) return;

            const taskId = Number(dragging.dataset.id);
            const task = tasks.find(t => t.id === taskId);
            task.category = c.dataset.category;
            saveToStorage();
            renderTasks();
        });
    });
}

function toggleTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;
    task.completed = !task.completed;
    saveToStorage();
    renderTasks();
}
