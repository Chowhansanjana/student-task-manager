
const API_URL = 'http://localhost:3000/tasks';


// FUNCTION 1: ADD TASK
async function addTask() {

    const titleInput = document.getElementById('title');
    const descriptionInput = document.getElementById('description');

    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();

    if (title === '') {
        alert('Please enter a task title!');
        return;
    }

    try {

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: title,
                description: description
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || 'Error adding task');
            return;
        }

        alert('Task added successfully!');

        titleInput.value = '';
        descriptionInput.value = '';

        loadTasks();

    } catch (error) {

        console.log(error);
        alert('Unable to connect to backend!');

    }
}


// FUNCTION 2: DISPLAY ALL TASKS
async function loadTasks() {

    const taskList = document.getElementById('taskList');

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error('Unable to fetch tasks');
        }

        const tasks = await response.json();

        taskList.innerHTML = '';

        if (tasks.length === 0) {

            taskList.textContent = 'No tasks available. Add your first task!';

            return;
        }

        tasks.forEach(task => {

            const taskCard = document.createElement('div');
            taskCard.className = 'task-card';

            const heading = document.createElement('h3');
            heading.textContent = task.title;

            const description = document.createElement('p');
            description.textContent = task.description || 'No description';

            const status = document.createElement('span');
            status.className = 'status';
            status.textContent = 'Status: ' + task.status;


            // EDIT BUTTON
            const editButton = document.createElement('button');

            editButton.textContent = 'Edit';

            editButton.onclick = () => editTask(task);


            // DELETE BUTTON
            const deleteButton = document.createElement('button');

            deleteButton.textContent = 'Delete';

            deleteButton.style.background = '#ef4444';

            deleteButton.onclick = () => deleteTask(task.id);


            taskCard.appendChild(heading);
            taskCard.appendChild(description);
            taskCard.appendChild(status);
            taskCard.appendChild(editButton);
            taskCard.appendChild(deleteButton);

            taskList.appendChild(taskCard);

        });

    } catch (error) {

        console.log(error);

        taskList.textContent =
            'Unable to load tasks. Please check your backend.';

    }
}


// FUNCTION 3: EDIT / UPDATE TASK
async function editTask(task) {

    const newTitle = prompt('Enter new task title:', task.title);

    if (newTitle === null || newTitle.trim() === '') {
        return;
    }

    const newDescription = prompt(
        'Enter new description:',
        task.description || ''
    );

    if (newDescription === null) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${task.id}`, {

            method: 'PUT',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                title: newTitle.trim(),
                description: newDescription.trim(),
                status: task.status
            })

        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || 'Unable to update task');
            return;
        }

        alert('Task updated successfully!');

        loadTasks();

    } catch (error) {

        console.log(error);

        alert('Unable to connect to backend!');

    }
}


// FUNCTION 4: DELETE TASK
async function deleteTask(id) {

    const confirmDelete = confirm(
        'Are you sure you want to delete this task?'
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${id}`, {

            method: 'DELETE'

        });

        const data = await response.json();

        if (!response.ok) {

            alert(data.message || 'Unable to delete task');

            return;
        }

        alert('Task deleted successfully!');

        loadTasks();

    } catch (error) {

        console.log(error);

        alert('Unable to connect to backend!');

    }
}


// LOAD TASKS WHEN WEBSITE OPENS
loadTasks();
