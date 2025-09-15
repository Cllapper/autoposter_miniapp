// Глобальные переменные
let currentUser = null;
let posts = [];
let history = [];
let profile = null;
let channels = [];
let currentEditingPost = null;
let selectedButtons = [];

// API базовый URL - замените на ваш реальный API
const API_BASE_URL = '/api'; // Замените на реальный URL вашего API

// Утилиты
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function showLoading(show = true) {
    const overlay = document.getElementById('loadingOverlay');
    overlay.style.display = show ? 'flex' : 'none';
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function formatNumber(num) {
    return new Intl.NumberFormat('ru-RU').format(num);
}

// API функции - замените на реальные API вызовы
const API = {
    // Авторизация
    async login(secretCode) {
        showLoading(true);
        try {
            // Замените на реальный API вызов
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ secretCode })
            });

            if (!response.ok) throw new Error('Неверный код доступа');

            const data = await response.json();
            localStorage.setItem('authToken', data.token);
            return data;
        } catch (error) {
            // Демо логика
            if (secretCode === 'demo123') {
                const token = 'demo-token-123';
                localStorage.setItem('authToken', token);
                return { success: true, token };
            }
            throw new Error('Неверный код доступа');
        } finally {
            showLoading(false);
        }
    },

    async logout() {
        try {
            // Замените на реальный API вызов
            await fetch(`${API_BASE_URL}/auth/logout`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${localStorage.getItem('authToken')}` }
            });
        } catch (error) {
            console.log('Logout error:', error);
        } finally {
            localStorage.removeItem('authToken');
        }
    },

    // Посты
    async getPosts() {
        try {
            // Замените на реальный API вызов
            const response = await fetch(`${API_BASE_URL}/posts`, {
                headers: { 'Authorization': `Bearer ${localStorage.getItem('authToken')}` }
            });

            if (!response.ok) throw new Error('Ошибка загрузки постов');
            return await response.json();
        } catch (error) {
            // Демо данные
            return [
                {
                    id: '1',
                    title: 'Новая коллекция смартфонов',
                    content: '🔥 Только что поступила новая коллекция смартфонов!\n\n✅ Гарантия 2 года\n✅ Бесплатная доставка\n✅ Скидка 15% по промокоду PHONE15',
                    status: 'active',
                    channels: ['@tech_store', '@gadgets_sale'],
                    mediaFiles: [],
                    buttons: [
                        { text: 'Купить сейчас', url: 'https://example.com/buy' },
                        { text: 'Каталог', url: 'https://example.com/catalog' }
                    ],
                    publishMode: 'grid',
                    publishInterval: '2h',
                    createdAt: '2024-12-19T10:30:00Z',
                    updatedAt: '2024-12-19T10:30:00Z'
                },
                {
                    id: '2',
                    title: 'Зимняя распродажа',
                    content: '❄️ ЗИМНЯЯ РАСПРОДАЖА началась!\n\nСкидки до 70% на всё!\n\n🎁 При покупке от 5000₽ - подарок!\n⏰ Акция до 31 декабря',
                    status: 'paused',
                    channels: ['@winter_sale', '@fashion_deals'],
                    mediaFiles: [],
                    buttons: [
                        { text: 'Перейти в магазин', url: 'https://example.com/sale' }
                    ],
                    publishMode: 'slots',
                    publishSlots: ['09:00', '14:00', '19:00'],
                    createdAt: '2024-12-18T14:15:00Z',
                    updatedAt: '2024-12-19T09:45:00Z'
                },
                {
                    id: '3',
                    title: 'Курс по программированию',
                    content: '👨‍💻 Изучи Python за 30 дней!\n\n📚 Полный курс с практикой\n🎯 Гарантия трудоустройства\n💰 Рассрочка 0%\n\nНачни карьеру в IT уже сегодня!',
                    status: 'draft',
                    channels: ['@programming_courses'],
                    mediaFiles: [],
                    buttons: [
                        { text: 'Записаться', url: 'https://example.com/course' },
                        { text: 'Программа курса', url: 'https://example.com/program' }
                    ],
                    publishMode: 'grid',
                    publishInterval: '4h',
                    createdAt: '2024-12-19T16:20:00Z',
                    updatedAt: '2024-12-19T16:20:00Z'
                }
            ];
        }
    },

    async createPost(postData) {
        try {
            // Замените на реальный API вызов
            const response = await fetch(`${API_BASE_URL}/posts`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('authToken')}`
                },
                body: JSON.stringify(postData)
            });

            if (!response.ok) throw new Error('Ошибка создания поста');
            return await response.json();
        } catch (error) {
            // Демо логика
            const newPost = {
                ...postData,
                id: Date.now().toString(),
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            posts.push(newPost);
            return newPost;
        }
    },

    async updatePost(id, postData) {
        try {
            // Замените на реальный API вызов
            const response = await fetch(`${API_BASE_URL}/posts/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('authToken')}`
                },
                body: JSON.stringify(postData)
            });

            if (!response.ok) throw new Error('Ошибка обновления поста');
            return await response.json();
        } catch (error) {
            // Демо логика
            const index = posts.findIndex(post => post.id === id);
            if (index !== -1) {
                posts[index] = { ...posts[index], ...postData, updatedAt: new Date().toISOString() };
                return posts[index];
            }
            throw new Error('Пост не найден');
        }
    },

    async deletePost(id) {
        try {
            // Замените на реальный API вызов
            const response = await fetch(`${API_BASE_URL}/posts/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${localStorage.getItem('authToken')}` }
            });

            if (!response.ok) throw new Error('Ошибка удаления поста');
            return { success: true };
        } catch (error) {
            // Демо логика
            const index = posts.findIndex(post => post.id === id);
            if (index !== -1) {
                posts.splice(index, 1);
                return { success: true };
            }
            throw new Error('Пост не найден');
        }
    },

    // История
    async getHistory() {
        try {
            // Замените на реальный API вызов
            const response = await fetch(`${API_BASE_URL}/history`, {
                headers: { 'Authorization': `Bearer ${localStorage.getItem('authToken')}` }
            });

            if (!response.ok) throw new Error('Ошибка загрузки истории');
            return await response.json();
        } catch (error) {
            // Демо данные
            return [
                {
                    id: '1',
                    postId: '1',
                    postTitle: 'Новая коллекция смартфонов',
                    channel: '@tech_store',
                    publishedAt: '2024-12-19T12:00:00Z',
                    status: 'success',
                    telegramMessageId: 12345,
                    views: 1250,
                    clicks: 87
                },
                {
                    id: '2',
                    postId: '1',
                    postTitle: 'Новая коллекция смартфонов',
                    channel: '@gadgets_sale',
                    publishedAt: '2024-12-19T12:05:00Z',
                    status: 'success',
                    telegramMessageId: 12346,
                    views: 890,
                    clicks: 45
                },
                {
                    id: '3',
                    postId: '2',
                    postTitle: 'Зимняя распродажа',
                    channel: '@winter_sale',
                    publishedAt: '2024-12-18T15:00:00Z',
                    status: 'error',
                    error: 'Канал временно недоступен'
                }
            ];
        }
    },

    // Профиль
    async getProfile() {
        try {
            // Замените на реальный API вызов
            const response = await fetch(`${API_BASE_URL}/profile`, {
                headers: { 'Authorization': `Bearer ${localStorage.getItem('authToken')}` }
            });

            if (!response.ok) throw new Error('Ошибка загрузки профиля');
            return await response.json();
        } catch (error) {
            // Демо данные
            return {
                userId: 'user123',
                username: '@marketing_pro',
                remainingSlots: 45,
                totalSlots: 100,
                remainingDays: 23,
                limits: {
                    maxPostsPerDay: 10,
                    minPublishInterval: '2h',
                    maxMediaFiles: 10,
                    maxButtons: 6,
                    maxChannels: 5
                },
                allowedChannels: [
                    '@tech_store',
                    '@gadgets_sale',
                    '@winter_sale',
                    '@fashion_deals',
                    '@programming_courses'
                ]
            };
        }
    },

    // Каналы
    async getChannels() {
        try {
            // Замените на реальный API вызов
            const response = await fetch(`${API_BASE_URL}/channels`, {
                headers: { 'Authorization': `Bearer ${localStorage.getItem('authToken')}` }
            });

            if (!response.ok) throw new Error('Ошибка загрузки каналов');
            return await response.json();
        } catch (error) {
            // Демо данные
            return [
                { id: '@tech_store', name: 'Tech Store', subscribers: 15000 },
                { id: '@gadgets_sale', name: 'Gadgets Sale', subscribers: 8500 },
                { id: '@winter_sale', name: 'Winter Sale', subscribers: 12000 },
                { id: '@fashion_deals', name: 'Fashion Deals', subscribers: 20000 },
                { id: '@programming_courses', name: 'Programming Courses', subscribers: 5500 }
            ];
        }
    }
};

// Инициализация приложения
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

async function initializeApp() {
    const token = localStorage.getItem('authToken');

    if (token) {
        try {
            // Проверяем токен и загружаем данные пользователя
            profile = await API.getProfile();
            currentUser = profile;
            showMainApp();
            await loadDashboard();
        } catch (error) {
            // Токен недействителен
            localStorage.removeItem('authToken');
            showLoginScreen();
        }
    } else {
        showLoginScreen();
    }

    setupEventListeners();
}

function showLoginScreen() {
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('mainApp').style.display = 'none';
}

function showMainApp() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('mainApp').style.display = 'flex';

    // Обновляем информацию пользователя
    if (currentUser) {
        document.getElementById('username').textContent = currentUser.username;
        document.getElementById('profileUsername').textContent = currentUser.username;
        document.getElementById('profileUserId').textContent = currentUser.userId;
    }
}

function setupEventListeners() {
    // Авторизация
    document.getElementById('loginForm').addEventListener('submit', handleLogin);

    // Кнопки выхода
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    document.getElementById('logoutProfileBtn').addEventListener('click', handleLogout);

    // Переключение темы
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // Навигация
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => navigateToPage(item.dataset.page));
    });

    // Кнопки создания поста
    document.getElementById('createPostBtn').addEventListener('click', () => navigateToPage('create'));
    document.getElementById('createFirstPostBtn').addEventListener('click', () => navigateToPage('create'));
    document.getElementById('cancelCreateBtn').addEventListener('click', () => navigateToPage('dashboard'));

    // Форма поста
    document.getElementById('postForm').addEventListener('submit', handlePostSubmit);
    document.getElementById('postTitle').addEventListener('input', updateCharCount);
    document.getElementById('postContent').addEventListener('input', updateCharCount);
    document.getElementById('addButton').addEventListener('click', addButton);
    document.getElementById('publishMode').addEventListener('change', togglePublishMode);

    // Фильтры истории
    document.getElementById('historySearch').addEventListener('input', filterHistory);
    document.getElementById('historyStatusFilter').addEventListener('change', filterHistory);
}

// Обработчики событий
async function handleLogin(e) {
    e.preventDefault();

    const secretCode = document.getElementById('secretCode').value;
    const loginBtn = document.getElementById('loginBtn');
    const loginError = document.getElementById('loginError');

    loginBtn.disabled = true;
    loginBtn.querySelector('.btn-text').style.display = 'none';
    loginBtn.querySelector('.loading-spinner').style.display = 'inline-block';
    loginError.style.display = 'none';

    try {
        await API.login(secretCode);
        profile = await API.getProfile();
        currentUser = profile;
        showMainApp();
        await loadDashboard();
        showToast('Добро пожаловать в админ панель!');
    } catch (error) {
        loginError.textContent = error.message;
        loginError.style.display = 'block';
    } finally {
        loginBtn.disabled = false;
        loginBtn.querySelector('.btn-text').style.display = 'inline';
        loginBtn.querySelector('.loading-spinner').style.display = 'none';
    }
}

async function handleLogout() {
    if (confirm('Вы уверены, что хотите выйти?')) {
        await API.logout();
        currentUser = null;
        posts = [];
        history = [];
        profile = null;
        showLoginScreen();
        showToast('Вы вышли из системы');
    }
}

function toggleTheme() {
    const body = document.body;
    const themeIcon = document.getElementById('themeIcon');

    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        themeIcon.className = 'fas fa-moon';
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.add('dark-theme');
        themeIcon.className = 'fas fa-sun';
        localStorage.setItem('theme', 'dark');
    }
}

// Применяем сохраненную тему
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    document.body.classList.remove('dark-theme');
    document.getElementById('themeIcon').className = 'fas fa-moon';
} else {
    document.body.classList.add('dark-theme');
    document.getElementById('themeIcon').className = 'fas fa-sun';
}

// Навигация
function navigateToPage(page) {
    // Обновляем активный пункт навигации
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.page === page);
    });

    // Показываем нужную страницу
    document.querySelectorAll('.page').forEach(p => {
        p.classList.toggle('active', p.id === page + 'Page');
    });

    // Загружаем данные для страницы
    switch (page) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'create':
            loadCreatePage();
            break;
        case 'history':
            loadHistory();
            break;
        case 'profile':
            loadProfile();
            break;
    }
}

// Загрузка данных страниц
async function loadDashboard() {
    showLoading(true);
    try {
        posts = await API.getPosts();
        renderPosts();
    } catch (error) {
        showToast('Ошибка загрузки постов: ' + error.message, 'error');
    } finally {
        showLoading(false);
    }
}

function renderPosts() {
    const postsGrid = document.getElementById('postsGrid');
    const noPosts = document.getElementById('noPosts');

    if (posts.length === 0) {
        postsGrid.style.display = 'none';
        noPosts.style.display = 'block';
        return;
    }

    postsGrid.style.display = 'grid';
    noPosts.style.display = 'none';

    postsGrid.innerHTML = posts.map(post => `
        <div class="post-card">
            <div class="post-header">
                <div>
                    <h3 class="post-title">${post.title}</h3>
                    <span class="badge ${getStatusBadgeClass(post.status)}">${getStatusText(post.status)}</span>
                </div>
            </div>
            <p class="post-content">${post.content}</p>
            <div class="post-channels">
                ${post.channels.map(channel => `<span class="badge badge-outline"><i class="fas fa-users"></i> ${channel}</span>`).join('')}
            </div>
            <div class="post-meta">
                <div>
                    ${post.mediaFiles && post.mediaFiles.length > 0 ? `<i class="fas fa-image"></i> ${post.mediaFiles.length}` : ''}
                    ${post.buttons && post.buttons.length > 0 ? `<i class="fas fa-link"></i> ${post.buttons.length}` : ''}
                </div>
                <div>
                    <i class="fas fa-clock"></i> ${post.publishMode === 'grid' ? post.publishInterval : 'Слоты'}
                </div>
            </div>
            <div class="post-actions">
                ${post.status === 'active'
                    ? `<button class="btn btn-secondary" onclick="togglePostStatus('${post.id}', 'paused')">
                         <i class="fas fa-pause"></i> Пауза
                       </button>`
                    : `<button class="btn btn-secondary" onclick="togglePostStatus('${post.id}', 'active')">
                         <i class="fas fa-play"></i> Включить
                       </button>`
                }
                <button class="btn btn-secondary" onclick="editPost('${post.id}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-secondary" onclick="deletePost('${post.id}')" style="color: var(--error-color);">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function getStatusBadgeClass(status) {
    switch (status) {
        case 'active': return 'badge-success';
        case 'paused': return 'badge-warning';
        case 'draft': return 'badge-secondary';
        default: return 'badge-secondary';
    }
}

function getStatusText(status) {
    switch (status) {
        case 'active': return 'Активен';
        case 'paused': return 'Пауза';
        case 'draft': return 'Черновик';
        default: return status;
    }
}

// Управление постами
async function togglePostStatus(postId, newStatus) {
    try {
        await API.updatePost(postId, { status: newStatus });
        const post = posts.find(p => p.id === postId);
        if (post) {
            post.status = newStatus;
            renderPosts();
            showToast(`Пост ${newStatus === 'active' ? 'активирован' : 'приостановлен'}`);
        }
    } catch (error) {
        showToast('Ошибка изменения статуса: ' + error.message, 'error');
    }
}

function editPost(postId) {
    const post = posts.find(p => p.id === postId);
    if (post) {
        currentEditingPost = post;
        navigateToPage('create');
    }
}

async function deletePost(postId) {
    if (confirm('Вы уверены, что хотите удалить этот пост?')) {
        try {
            await API.deletePost(postId);
            posts = posts.filter(p => p.id !== postId);
            renderPosts();
            showToast('Пост удален');
        } catch (error) {
            showToast('Ошибка удаления поста: ' + error.message, 'error');
        }
    }
}

// Создание/редактирование поста
async function loadCreatePage() {
    channels = await API.getChannels();

    if (currentEditingPost) {
        // Режим редактирования
        document.getElementById('createPageTitle').textContent = 'Редактировать пост';
        document.getElementById('savePostText').textContent = 'Обновить пост';

        // Заполняем форму данными поста
        document.getElementById('postTitle').value = currentEditingPost.title;
        document.getElementById('postContent').value = currentEditingPost.content;
        document.getElementById('postStatus').value = currentEditingPost.status;
        document.getElementById('publishMode').value = currentEditingPost.publishMode;
        document.getElementById('publishInterval').value = currentEditingPost.publishInterval || '2h';

        selectedButtons = [...currentEditingPost.buttons];

        updateCharCount();
        renderButtons();
        togglePublishMode();
    } else {
        // Режим создания
        document.getElementById('createPageTitle').textContent = 'Создать пост';
        document.getElementById('savePostText').textContent = 'Создать пост';

        // Очищаем форму
        document.getElementById('postForm').reset();
        document.getElementById('postStatus').value = 'draft';
        document.getElementById('publishMode').value = 'grid';
        document.getElementById('publishInterval').value = '2h';

        selectedButtons = [];
        currentEditingPost = null;

        updateCharCount();
        renderButtons();
        togglePublishMode();
    }

    renderChannels();
}

function renderChannels() {
    const channelsList = document.getElementById('channelsList');
    channelsList.innerHTML = channels.map(channel => `
        <div class="channel-item">
            <input type="checkbox" id="channel-${channel.id}" value="${channel.id}"
                   ${currentEditingPost && currentEditingPost.channels.includes(channel.id) ? 'checked' : ''}>
            <label for="channel-${channel.id}" class="channel-info">
                <span class="channel-name">${channel.name}</span>
                <span class="channel-subscribers">${formatNumber(channel.subscribers)} подписчиков</span>
            </label>
        </div>
    `).join('');
}

function renderButtons() {
    const buttonsList = document.getElementById('buttonsList');
    const buttonCount = document.getElementById('buttonCount');

    buttonCount.textContent = selectedButtons.length;

    buttonsList.innerHTML = selectedButtons.map((button, index) => `
        <div class="button-item">
            <span class="badge badge-outline">
                <i class="fas fa-link"></i> ${button.text}
            </span>
            <button type="button" class="button-remove" onclick="removeButton(${index})">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `).join('');

    // Обновляем состояние кнопки добавления
    const addButton = document.getElementById('addButton');
    addButton.disabled = selectedButtons.length >= 6;
}

function addButton() {
    const text = document.getElementById('buttonText').value.trim();
    const url = document.getElementById('buttonUrl').value.trim();

    if (!text || !url) {
        showToast('Заполните текст и ссылку кнопки', 'error');
        return;
    }

    if (selectedButtons.length >= 6) {
        showToast('Максимум 6 кнопок на пост', 'error');
        return;
    }

    selectedButtons.push({ text, url });
    document.getElementById('buttonText').value = '';
    document.getElementById('buttonUrl').value = '';
    renderButtons();
}

function removeButton(index) {
    selectedButtons.splice(index, 1);
    renderButtons();
}

function togglePublishMode() {
    const publishMode = document.getElementById('publishMode').value;
    const intervalGroup = document.getElementById('intervalGroup');

    intervalGroup.style.display = publishMode === 'grid' ? 'block' : 'none';
}

function updateCharCount() {
    const titleInput = document.getElementById('postTitle');
    const contentInput = document.getElementById('postContent');

    // Обновляем счетчики символов
    const titleCount = titleInput.parentElement.querySelector('.char-count');
    const contentCount = contentInput.parentElement.querySelector('.char-count');

    if (titleCount) {
        titleCount.textContent = `${titleInput.value.length}/100`;
    }

    if (contentCount) {
        contentCount.textContent = `${contentInput.value.length}/4096 символов`;
    }
}

async function handlePostSubmit(e) {
    e.preventDefault();

    const formData = {
        title: document.getElementById('postTitle').value.trim(),
        content: document.getElementById('postContent').value.trim(),
        status: document.getElementById('postStatus').value,
        publishMode: document.getElementById('publishMode').value,
        publishInterval: document.getElementById('publishInterval').value,
        buttons: selectedButtons,
        channels: Array.from(document.querySelectorAll('#channelsList input:checked')).map(cb => cb.value),
        mediaFiles: [] // TODO: Реализовать загрузку файлов
    };

    if (!formData.title || !formData.content) {
        showToast('Заполните название и содержание поста', 'error');
        return;
    }

    if (formData.channels.length === 0) {
        showToast('Выберите хотя бы один канал', 'error');
        return;
    }

    showLoading(true);

    try {
        if (currentEditingPost) {
            // Обновляем существующий пост
            await API.updatePost(currentEditingPost.id, formData);

            // Обновляем пост в локальном массиве
            const index = posts.findIndex(p => p.id === currentEditingPost.id);
            if (index !== -1) {
                posts[index] = { ...posts[index], ...formData };
            }

            showToast('Пост обновлен');
        } else {
            // Создаем новый пост
            const newPost = await API.createPost(formData);
            posts.push(newPost);
            showToast('Пост создан');
        }

        currentEditingPost = null;
        navigateToPage('dashboard');
    } catch (error) {
        showToast('Ошибка сохранения поста: ' + error.message, 'error');
    } finally {
        showLoading(false);
    }
}

// История
async function loadHistory() {
    showLoading(true);
    try {
        history = await API.getHistory();
        renderHistory();
    } catch (error) {
        showToast('Ошибка загрузки истории: ' + error.message, 'error');
    } finally {
        showLoading(false);
    }
}

function renderHistory() {
    const historyTableBody = document.getElementById('historyTableBody');
    const noHistory = document.getElementById('noHistory');

    if (history.length === 0) {
        document.querySelector('.history-table').style.display = 'none';
        noHistory.style.display = 'block';
        return;
    }

    document.querySelector('.history-table').style.display = 'table';
    noHistory.style.display = 'none';

    historyTableBody.innerHTML = history.map(item => `
        <tr>
            <td>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <i class="fas ${item.status === 'success' ? 'fa-check-circle text-green' : 'fa-times-circle text-red'}"></i>
                    <span class="badge ${item.status === 'success' ? 'badge-success' : 'badge-warning'}">
                        ${item.status === 'success' ? 'Успешно' : 'Ошибка'}
                    </span>
                </div>
            </td>
            <td>
                <div>
                    <div style="font-weight: 500;">${item.postTitle}</div>
                    ${item.error ? `<div style="font-size: 12px; color: var(--error-color); margin-top: 4px;">${item.error}</div>` : ''}
                </div>
            </td>
            <td>
                <span class="badge badge-outline">${item.channel}</span>
            </td>
            <td style="font-size: 14px;">
                ${formatDate(item.publishedAt)}
            </td>
            <td>
                ${item.status === 'success' && item.views ? `
                    <div style="display: flex; align-items: center; gap: 16px; font-size: 14px;">
                        <div style="display: flex; align-items: center; gap: 4px;">
                            <i class="fas fa-eye"></i>
                            ${formatNumber(item.views)}
                        </div>
                        <div style="display: flex; align-items: center; gap: 4px;">
                            <i class="fas fa-mouse-pointer"></i>
                            ${formatNumber(item.clicks)}
                        </div>
                    </div>
                ` : '—'}
            </td>
            <td>
                ${item.telegramMessageId ? `
                    <button class="btn btn-secondary" style="padding: 4px 8px;" onclick="window.open('https://t.me/c/${item.telegramMessageId}', '_blank')">
                        <i class="fas fa-external-link-alt"></i>
                    </button>
                ` : '—'}
            </td>
        </tr>
    `).join('');
}

function filterHistory() {
    const searchTerm = document.getElementById('historySearch').value.toLowerCase();
    const statusFilter = document.getElementById('historyStatusFilter').value;

    const filteredHistory = history.filter(item => {
        const matchesSearch = item.postTitle.toLowerCase().includes(searchTerm) ||
                            item.channel.toLowerCase().includes(searchTerm);
        const matchesStatus = statusFilter === 'all' || item.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    // Временно заменяем history для рендеринга
    const originalHistory = history;
    history = filteredHistory;
    renderHistory();
    history = originalHistory;
}

// Профиль
async function loadProfile() {
    if (!profile) {
        showLoading(true);
        try {
            profile = await API.getProfile();
        } catch (error) {
            showToast('Ошибка загрузки профиля: ' + error.message, 'error');
            return;
        } finally {
            showLoading(false);
        }
    }

    renderProfile();
}

function renderProfile() {
    if (!profile) return;

    // Обновляем информацию о пользователе
    document.getElementById('profileUsername').textContent = profile.username;
    document.getElementById('profileUserId').textContent = profile.userId;

    // Обновляем статистику использования
    const slotsPercent = Math.round((profile.remainingSlots / profile.totalSlots) * 100);
    document.getElementById('slotsText').textContent = `${profile.remainingSlots} из ${profile.totalSlots}`;
    document.getElementById('slotsProgress').style.width = `${slotsPercent}%`;

    const daysRemaining = document.getElementById('daysRemaining');
    daysRemaining.textContent = `${profile.remainingDays} ${getDaysText(profile.remainingDays)}`;
    daysRemaining.className = `badge ${profile.remainingDays <= 7 ? 'badge-warning' : 'badge-success'}`;

    // Обновляем доступные каналы
    const allowedChannels = document.getElementById('allowedChannels');
    allowedChannels.innerHTML = profile.allowedChannels.map(channel => `
        <span class="badge badge-success">
            <i class="fas fa-check-circle"></i> ${channel}
        </span>
    `).join('');
}

function getDaysText(days) {
    if (days === 1) return 'день';
    if (days >= 2 && days <= 4) return 'дня';
    return 'дней';
}
