let tasks = {
    todo: [],
    inprogress: [],
    done: []
};

// Add task from dropdown
function addTaskFromDropdown() {
    let dropdown = document.getElementById("taskDropdown");
    let taskName = dropdown.value;
    if (!taskName) return alert("Please select a task!");

    let task = {
        id: Date.now(),
        name: taskName,
        started: false,
        completed: false,
        returnedOnce: false // ✅ new flag
    };

    tasks.todo.push(task);
    renderTasks();
    dropdown.selectedIndex = 0; // reset dropdown
}

// Move task between columns
function moveTask(taskId, from, to) {
    let index = tasks[from].findIndex(t => t.id === taskId);
    if (index === -1) return;

    let [task] = tasks[from].splice(index, 1);

    // Reset flags when moving back
    if (to === 'todo') {
        task.started = false;
        task.completed = false;
        task.returnedOnce = false; // can reset if needed
    }

    // If moving to inprogress from done
    if (from === 'done' && to === 'inprogress') {
        // Mark that it's returned once
        task.returnedOnce = true;
        task.completed = false;
    }

    tasks[to].push(task);
    renderTasks();
}

// Delete task
function deleteTask(taskId, column) {
    tasks[column] = tasks[column].filter(t => t.id !== taskId);
    renderTasks();
}

// Start task → move to In Progress
function startTask(taskId) {
    let index = tasks.todo.findIndex(t => t.id === taskId);
    if (index !== -1) {
        let task = tasks.todo[index];
        task.started = true;
        tasks.todo.splice(index, 1);
        tasks.inprogress.push(task);
        renderTasks();
    }
}

// Mark task as completed
function completeTask(taskId) {
    let task = tasks.done.find(t => t.id === taskId);
    if (task && !task.completed) {
        task.started = false;
        task.completed = true;
        alert(`Task was Completed Successfully!`);
        renderTasks();
    }
}

// Render all tasks
function renderTasks() {
    ['todo', 'inprogress', 'done'].forEach(column => {
        let list = document.getElementById(column).querySelector('.task-list');
        list.innerHTML = '';

        tasks[column].forEach(task => {
            let div = document.createElement('div');
            div.className = 'task';

            // Task name
            let nameSpan = document.createElement('span');
            nameSpan.textContent = task.name;

            // Started label
            if (task.started && !task.completed) {
                let startedLabel = document.createElement('span');
                startedLabel.textContent = ' (Started)';
                startedLabel.style.color = '#4CAF50';
                startedLabel.style.fontSize = '13px';
                startedLabel.style.fontStyle = 'italic';
                nameSpan.appendChild(startedLabel);
            }

            // Completed label
            if (task.completed) {
                let completedLabel = document.createElement('span');
                completedLabel.textContent = ' (Finished)';
                completedLabel.style.color = '#4CAF50';
                completedLabel.style.fontSize = '13px';
                completedLabel.style.fontStyle = 'italic';
                nameSpan.appendChild(completedLabel);
            }

            // Buttons
            let btns = document.createElement('div');

            // To Do column
            if (column === 'todo') {
                let startBtn = document.createElement('button');
                startBtn.textContent = 'Start';
                startBtn.disabled = task.started;
                startBtn.style.backgroundColor = task.started ? '#aaa' : '#4CAF50';
                startBtn.style.cursor = task.started ? 'not-allowed' : 'pointer';
                startBtn.onclick = () => startTask(task.id);
                btns.appendChild(startBtn);

                let delBtn = document.createElement('button');
                delBtn.textContent = 'Delete';
                delBtn.className = 'delete-btn';
                delBtn.onclick = () => deleteTask(task.id, 'todo');
                btns.appendChild(delBtn);
            }

            // In Progress column
            if (column === 'inprogress') {
                let backBtn = document.createElement('button');
                backBtn.textContent = 'ToDo';
                backBtn.style.backgroundColor = '#206ef3ff';
                backBtn.onclick = () => moveTask(task.id, 'inprogress', 'todo');
                btns.appendChild(backBtn);

                let forwardBtn = document.createElement('button');
                forwardBtn.textContent = 'Complete';
                forwardBtn.style.backgroundColor = '#4CAF50';
                forwardBtn.onclick = () => moveTask(task.id, 'inprogress', 'done');
                btns.appendChild(forwardBtn);

                let delBtn = document.createElement('button');
                delBtn.textContent = 'Delete';
                delBtn.style.backgroundColor = '#ed3a34ff';
                delBtn.className = 'delete-btn';
                delBtn.onclick = () => deleteTask(task.id, 'inprogress');
                btns.appendChild(delBtn);
            }

            // Done column
            if (column === 'done') {
                // ✅ If task is completed → show only "Task Over" label (no OK button)
                if (task.completed) {
                    let doneLabel = document.createElement('span');
                    doneLabel.textContent = ' ✅ Task Over';
                    doneLabel.style.color = 'green';
                    doneLabel.style.fontWeight = 'bold';
                    doneLabel.style.marginLeft = '10px';
                    doneLabel.style.paddingLeft = '100px';
                    nameSpan.appendChild(doneLabel);
                }

                else {
                    // ✅ Allow "InProgress" only once
                    if (!task.returnedOnce) {
                        let backBtn = document.createElement('button');
                        backBtn.textContent = 'InProgress';
                        backBtn.style.backgroundColor = '#206ef3ff';
                        backBtn.onclick = () => moveTask(task.id, 'done', 'inprogress');
                        btns.appendChild(backBtn);
                    }

                    // ✅ OK button only when not completed
                    let okBtn = document.createElement('button');
                    okBtn.textContent = 'OK';
                    okBtn.style.backgroundColor = '#4CAF50';
                    okBtn.onclick = () => completeTask(task.id);
                    btns.appendChild(okBtn);

                    let delBtn = document.createElement('button');
                    delBtn.textContent = 'Delete';
                    delBtn.style.backgroundColor = '#ed3a34';
                    delBtn.className = 'delete-btn';
                    delBtn.onclick = () => deleteTask(task.id, 'done');
                    btns.appendChild(delBtn);
                }
            }

            div.appendChild(nameSpan);
            div.appendChild(btns);
            list.appendChild(div);
        });
    });
}

// Initial render
renderTasks();
