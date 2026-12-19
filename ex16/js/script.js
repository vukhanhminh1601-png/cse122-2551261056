'use strict';

const STORAGE_KEY = 'cse122-ex16-todos';
const MAX_TASK_LENGTH = 120;

const INITIAL_TASKS = [
    { id: 1, text: 'Đọc chương HTML5 cơ bản', done: true },
    { id: 2, text: 'Làm bài tập CSS Grid', done: false },
    { id: 3, text: 'Quay video OBS nộp bài', done: false },
];

/**
 * Thêm công việc mới vào mảng trạng thái (thuần, không mutate mảng gốc).
 * @param {Array<{id: number, text: string, done: boolean}>} tasks
 * @param {string} rawText
 * @param {number} nextId
 * @returns {Array<{id: number, text: string, done: boolean}>}
 */
const addTask = (tasks, rawText, nextId) => {
    const text = String(rawText).trim().slice(0, MAX_TASK_LENGTH);
    if (!text) {
        return tasks;
    }
    return [...tasks, { id: nextId, text, done: false }];
};

/**
 * Bật/tắt trạng thái hoàn thành của một công việc theo id.
 * @param {Array<{id: number, text: string, done: boolean}>} tasks
 * @param {number} id
 * @returns {Array<{id: number, text: string, done: boolean}>}
 */
const toggleTask = (tasks, id) =>
    tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task));

/**
 * Xoá một công việc khỏi danh sách theo id.
 * @param {Array<{id: number, text: string, done: boolean}>} tasks
 * @param {number} id
 * @returns {Array<{id: number, text: string, done: boolean}>}
 */
const deleteTask = (tasks, id) => tasks.filter((task) => task.id !== id);

/**
 * Đếm số công việc chưa hoàn thành.
 * @param {Array<{id: number, text: string, done: boolean}>} tasks
 * @returns {number}
 */
const countRemaining = (tasks) => tasks.filter((task) => !task.done).length;

/**
 * Định dạng dòng thống kê chân danh sách.
 * @param {number} count
 * @returns {string}
 */
const formatRemainingText = (count) => `Còn ${count} việc chưa hoàn thành`;

const cloneInitialTasks = () => INITIAL_TASKS.map((task) => ({ ...task }));

const loadTasks = () => {
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            return cloneInitialTasks();
        }
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
            return cloneInitialTasks();
        }
        return parsed.filter(
            (item) =>
                item &&
                typeof item.id === 'number' &&
                typeof item.text === 'string' &&
                typeof item.done === 'boolean'
        );
    } catch (_err) {
        return cloneInitialTasks();
    }
};

const saveTasks = (tasks) => {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (_err) {
        // Bỏ qua khi trình duyệt chặn localStorage (ví dụ chế độ riêng tư nghiêm ngặt).
    }
};

const createTaskItem = (task) => {
    const li = document.createElement('li');
    li.className = task.done ? 'done' : '';
    li.setAttribute('data-id', String(task.id));

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'task-toggle';
    toggleBtn.setAttribute('data-action', 'toggle');
    toggleBtn.setAttribute('data-id', String(task.id));
    toggleBtn.setAttribute('aria-pressed', String(task.done));

    const checkbox = document.createElement('span');
    checkbox.className = 'o-kiem';
    checkbox.setAttribute('aria-hidden', 'true');

    const title = document.createElement('span');
    title.className = 'ten-viec';
    title.textContent = task.text;

    toggleBtn.appendChild(checkbox);
    toggleBtn.appendChild(title);

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'nut-xoa';
    deleteBtn.setAttribute('data-action', 'delete');
    deleteBtn.setAttribute('data-id', String(task.id));
    deleteBtn.setAttribute('aria-label', `Xoá ${task.text}`);
    deleteBtn.textContent = 'Xoá';

    li.appendChild(toggleBtn);
    li.appendChild(deleteBtn);
    return li;
};

const initTodoApp = () => {
    const formEl = document.getElementById('todo-form');
    const inputEl = document.getElementById('todo-input');
    const listEl = document.getElementById('todo-list');
    const counterEl = document.getElementById('todo-counter');

    if (!formEl || !inputEl || !listEl || !counterEl) {
        return;
    }

    let tasks = loadTasks();
    let nextId = tasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;

    const render = () => {
        listEl.textContent = '';

        if (tasks.length === 0) {
            const emptyLi = document.createElement('li');
            emptyLi.className = 'empty-state';
            emptyLi.textContent = 'Chưa có công việc nào. Hãy thêm việc mới!';
            listEl.appendChild(emptyLi);
        } else {
            const fragment = document.createDocumentFragment();
            tasks.forEach((task) => {
                fragment.appendChild(createTaskItem(task));
            });
            listEl.appendChild(fragment);
        }

        counterEl.textContent = formatRemainingText(countRemaining(tasks));
    };

    formEl.addEventListener('submit', (event) => {
        event.preventDefault();
        const updated = addTask(tasks, inputEl.value, nextId);
        if (updated === tasks) {
            inputEl.value = '';
            inputEl.focus();
            return;
        }
        tasks = updated;
        nextId += 1;
        inputEl.value = '';
        saveTasks(tasks);
        render();
        inputEl.focus();
    });

    listEl.addEventListener('click', (event) => {
        const deleteBtn = event.target.closest('button[data-action="delete"]');
        if (deleteBtn) {
            const id = Number(deleteBtn.getAttribute('data-id'));
            tasks = deleteTask(tasks, id);
            saveTasks(tasks);
            render();
            return;
        }

        const rowOrToggle = event.target.closest('button[data-action="toggle"], li[data-id]');
        if (!rowOrToggle) {
            return;
        }
        const id = Number(rowOrToggle.getAttribute('data-id'));
        if (!Number.isInteger(id)) {
            return;
        }
        tasks = toggleTask(tasks, id);
        saveTasks(tasks);
        render();
    });

    render();
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTodoApp);
} else {
    initTodoApp();
}
