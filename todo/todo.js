class TodoApp {
    constructor() {
        this.tasks = JSON.parse(localStorage.getItem('todoTasks')) || [];
        this.currentFilter = 'all';
        this.currentSort = 'newest';
        this.editingTaskId = null;
        
        this.initializeElements();
        this.bindEvents();
        this.renderTasks();
        this.updateStats();
    }

    initializeElements() {
        // Input elements
        this.taskInput = document.getElementById('taskInput');
        this.prioritySelect = document.getElementById('prioritySelect');
        this.dueDateInput = document.getElementById('dueDateInput');
        this.addBtn = document.getElementById('addBtn');
        
        // Filter elements
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.sortSelect = document.getElementById('sortSelect');
        
        // Display elements
        this.tasksList = document.getElementById('tasksList');
        this.emptyState = document.getElementById('emptyState');
        this.totalTasks = document.getElementById('totalTasks');
        this.completedTasks = document.getElementById('completedTasks');
        this.pendingTasks = document.getElementById('pendingTasks');
        
        // Modal elements
        this.editModal = document.getElementById('editModal');
        this.confirmModal = document.getElementById('confirmModal');
        this.editTaskInput = document.getElementById('editTaskInput');
        this.editPrioritySelect = document.getElementById('editPrioritySelect');
        this.editDueDateInput = document.getElementById('editDueDateInput');
        this.editDescriptionInput = document.getElementById('editDescriptionInput');
    }

    bindEvents() {
        // Add task
        this.addBtn.addEventListener('click', () => this.addTask());
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });

        // Filter tasks
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.dataset.filter;
                this.renderTasks();
            });
        });

        // Sort tasks
        this.sortSelect.addEventListener('change', (e) => {
            this.currentSort = e.target.value;
            this.renderTasks();
        });

        // Modal events
        document.querySelectorAll('.close').forEach(closeBtn => {
            closeBtn.addEventListener('click', () => this.closeModals());
        });

        document.getElementById('cancelEdit').addEventListener('click', () => this.closeModals());
        document.getElementById('saveEdit').addEventListener('click', () => this.saveEdit());
        document.getElementById('cancelConfirm').addEventListener('click', () => this.closeModals());
        document.getElementById('confirmAction').addEventListener('click', () => this.confirmDelete());

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModals();
            }
        });
    }

    addTask() {
        const title = this.taskInput.value.trim();
        if (!title) {
            this.showNotification('Please enter a task title', 'error');
            return;
        }

        const task = {
            id: Date.now(),
            title,
            priority: this.prioritySelect.value,
            dueDate: this.dueDateInput.value,
            completed: false,
            createdAt: new Date().toISOString(),
            description: ''
        };

        this.tasks.unshift(task);
        this.saveTasks();
        this.renderTasks();
        this.updateStats();
        this.clearInputs();
        this.showNotification('Task added successfully!', 'success');
    }

    editTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (!task) return;

        this.editingTaskId = id;
        this.editTaskInput.value = task.title;
        this.editPrioritySelect.value = task.priority;
        this.editDueDateInput.value = task.dueDate;
        this.editDescriptionInput.value = task.description || '';
        
        this.editModal.style.display = 'block';
    }

    saveEdit() {
        const title = this.editTaskInput.value.trim();
        if (!title) {
            this.showNotification('Please enter a task title', 'error');
            return;
        }

        const taskIndex = this.tasks.findIndex(t => t.id === this.editingTaskId);
        if (taskIndex === -1) return;

        this.tasks[taskIndex] = {
            ...this.tasks[taskIndex],
            title,
            priority: this.editPrioritySelect.value,
            dueDate: this.editDueDateInput.value,
            description: this.editDescriptionInput.value
        };

        this.saveTasks();
        this.renderTasks();
        this.updateStats();
        this.closeModals();
        this.showNotification('Task updated successfully!', 'success');
    }

    toggleComplete(id) {
        const taskIndex = this.tasks.findIndex(t => t.id === id);
        if (taskIndex === -1) return;

        this.tasks[taskIndex].completed = !this.tasks[taskIndex].completed;
        this.saveTasks();
        this.renderTasks();
        this.updateStats();
        
        const status = this.tasks[taskIndex].completed ? 'completed' : 'pending';
        this.showNotification(`Task marked as ${status}!`, 'success');
    }

    deleteTask(id) {
        this.taskToDelete = id;
        document.getElementById('confirmMessage').textContent = 'Are you sure you want to delete this task?';
        this.confirmModal.style.display = 'block';
    }

    confirmDelete() {
        this.tasks = this.tasks.filter(t => t.id !== this.taskToDelete);
        this.saveTasks();
        this.renderTasks();
        this.updateStats();
        this.closeModals();
        this.showNotification('Task deleted successfully!', 'success');
    }

    filterTasks() {
        let filtered = [...this.tasks];

        // Apply filter
        switch (this.currentFilter) {
            case 'completed':
                filtered = filtered.filter(task => task.completed);
                break;
            case 'pending':
                filtered = filtered.filter(task => !task.completed);
                break;
        }

        return filtered;
    }

    sortTasks(tasks) {
        return tasks.sort((a, b) => {
            switch (this.currentSort) {
                case 'oldest':
                    return new Date(a.createdAt) - new Date(b.createdAt);
                case 'priority':
                    const priorityOrder = { high: 3, medium: 2, low: 1 };
                    return priorityOrder[b.priority] - priorityOrder[a.priority];
                case 'dueDate':
                    if (!a.dueDate && !b.dueDate) return 0;
                    if (!a.dueDate) return 1;
                    if (!b.dueDate) return -1;
                    return new Date(a.dueDate) - new Date(b.dueDate);
                case 'alphabetical':
                    return a.title.localeCompare(b.title);
                default: // newest
                    return new Date(b.createdAt) - new Date(a.createdAt);
            }
        });
    }

    renderTasks() {
        const filteredTasks = this.filterTasks();
        const sortedTasks = this.sortTasks(filteredTasks);

        if (sortedTasks.length === 0) {
            this.tasksList.style.display = 'none';
            this.emptyState.style.display = 'block';
            return;
        }

        this.tasksList.style.display = 'block';
        this.emptyState.style.display = 'none';

        this.tasksList.innerHTML = sortedTasks.map(task => this.createTaskHTML(task)).join('');

        // Bind task events
        this.bindTaskEvents();
    }

    createTaskHTML(task) {
        const dueDate = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '';
        const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;
        
        return `
            <div class="task-item ${task.completed ? 'completed' : ''} ${task.priority}-priority ${isOverdue ? 'overdue' : ''}">
                <div class="task-header">
                    <div class="task-info">
                        <div class="task-title">${this.escapeHtml(task.title)}</div>
                        <div class="task-meta">
                            <span class="priority-badge priority-${task.priority}">${task.priority}</span>
                            ${dueDate ? `<span><i class="fas fa-calendar"></i> ${dueDate}</span>` : ''}
                            ${isOverdue ? '<span class="overdue-badge"><i class="fas fa-exclamation-triangle"></i> Overdue</span>' : ''}
                            <span><i class="fas fa-clock"></i> ${this.formatDate(task.createdAt)}</span>
                        </div>
                        ${task.description ? `<div class="task-description">${this.escapeHtml(task.description)}</div>` : ''}
                    </div>
                    <div class="task-actions">
                        <button class="action-btn complete-btn" onclick="todoApp.toggleComplete(${task.id})" title="${task.completed ? 'Mark as pending' : 'Mark as complete'}">
                            <i class="fas ${task.completed ? 'fa-undo' : 'fa-check'}"></i>
                        </button>
                        <button class="action-btn edit-btn" onclick="todoApp.editTask(${task.id})" title="Edit task">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete-btn" onclick="todoApp.deleteTask(${task.id})" title="Delete task">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    bindTaskEvents() {
        // Events are bound via onclick in HTML for simplicity
        // In a production app, you'd use event delegation
    }

    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const pending = total - completed;

        this.totalTasks.textContent = total;
        this.completedTasks.textContent = completed;
        this.pendingTasks.textContent = pending;
    }

    clearInputs() {
        this.taskInput.value = '';
        this.prioritySelect.value = 'medium';
        this.dueDateInput.value = '';
    }

    closeModals() {
        this.editModal.style.display = 'none';
        this.confirmModal.style.display = 'none';
        this.editingTaskId = null;
    }

    saveTasks() {
        localStorage.setItem('todoTasks', JSON.stringify(this.tasks));
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            ${message}
        `;

        // Add styles if not already added
        if (!document.querySelector('#notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 1rem 1.5rem;
                    border-radius: 10px;
                    color: white;
                    font-weight: 600;
                    z-index: 10000;
                    animation: slideInRight 0.3s ease, slideOutRight 0.3s ease 2.7s;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    max-width: 300px;
                }
                .notification.success { background: #28a745; }
                .notification.error { background: #dc3545; }
                .notification.info { background: #17a2b8; }
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOutRight {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(styles);
        }

        document.body.appendChild(notification);

        // Remove notification after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.todoApp = new TodoApp();
});

// Add some sample tasks for demonstration (only if no tasks exist)
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        if (todoApp.tasks.length === 0) {
            const sampleTasks = [
                {
                    id: Date.now() - 3,
                    title: 'Complete project documentation',
                    priority: 'high',
                    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
                    completed: false,
                    createdAt: new Date(Date.now() - 86400000).toISOString(), // Yesterday
                    description: 'Write comprehensive documentation for the new project features'
                },
                {
                    id: Date.now() - 2,
                    title: 'Review code changes',
                    priority: 'medium',
                    dueDate: '',
                    completed: true,
                    createdAt: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
                    description: ''
                },
                {
                    id: Date.now() - 1,
                    title: 'Plan team meeting agenda',
                    priority: 'low',
                    dueDate: new Date(Date.now() + 172800000).toISOString().split('T')[0], // Day after tomorrow
                    completed: false,
                    createdAt: new Date().toISOString(),
                    description: 'Prepare agenda items for the weekly team sync'
                }
            ];

            todoApp.tasks = sampleTasks;
            todoApp.saveTasks();
            todoApp.renderTasks();
            todoApp.updateStats();
        }
    }, 100);
});