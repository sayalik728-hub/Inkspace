const USERS_KEY = 'inkspace_users',
      POSTS_KEY = 'inkspace_posts',
      SESSION_KEY = 'inkspace_current_user',
      TOKEN_KEY = 'inkspace_token';
const starterPosts = [
    { id: 'sample1', title: 'Small habits, meaningful change', category: 'Personal Growth', excerpt: 'A few thoughtful habits can make ordinary days feel more intentional.', content: 'Big changes often begin with small actions. Start with one habit you can repeat, give yourself time, and celebrate progress instead of perfection.', author: 'InkSpace Editorial', date: 'November 18, 2026' },
    { id: 'sample2', title: 'Learning to love the process', category: 'Education', excerpt: 'Why the journey of learning matters just as much as the destination.', content: 'Learning is rarely a straight line. Every question, mistake, and attempt gives us a chance to understand something more deeply. Stay curious and keep practising.', author: 'InkSpace Editorial', date: 'November 16, 2026' },
    { id: 'sample3', title: 'Technology with a human touch', category: 'Technology', excerpt: 'The best digital experiences make life simpler, clearer, and more connected.', content: 'Technology is most useful when it solves real problems for real people. Thoughtful design and accessible experiences help make digital tools feel welcoming.', author: 'InkSpace Editorial', date: 'November 12, 2026' }
];
function getData(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) || fallback } catch { return fallback } }
function getPosts() { return getData(POSTS_KEY, starterPosts) }
function currentUser() { return getData(SESSION_KEY, null) }
function save(key, value) { localStorage.setItem(key, JSON.stringify(value)) }
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])) }
function requireLogin() { if (!currentUser()) { location.href = 'login.html'; return false } return true }
function setupMenu() { const toggle = document.querySelector('.menu-toggle'), nav = document.querySelector('.nav-links'); if (toggle && nav) toggle.addEventListener('click', () => nav.classList.toggle('open')) }


async function renderHome() {
    const target = document.getElementById('homeBlogs');

    if (!target) return;

    try {
        const response = await fetch('https://inkspace-production.up.railway.app/api/blogs');
        const posts = await response.json();

        if (!response.ok) {
            target.innerHTML = '<p>Unable to load blogs.</p>';
            return;
        }

        // Latest blogs first
        const allPosts = posts.slice().reverse();

        // Search and Category Filter
        const searchInput = document.getElementById('searchBlog');
        const categorySelect = document.getElementById('categoryFilter');

        function displayBlogs() {
            const searchText = searchInput.value.trim().toLowerCase();
            const selectedCategory = categorySelect.value;

            const filteredPosts = allPosts.filter(post => {
                const matchesSearch =
                    post.title.toLowerCase().includes(searchText) ||
                    (post.excerpt || '').toLowerCase().includes(searchText) ||
                    (post.author || '').toLowerCase().includes(searchText);

                const matchesCategory =
                    selectedCategory === 'All' ||
                    post.category === selectedCategory;

                return matchesSearch && matchesCategory;
            });

            if (filteredPosts.length === 0) {
                target.innerHTML = '<p>No matching blogs found.</p>';
                return;
            }

            target.innerHTML = filteredPosts.map(p => `
                <article class="blog-card">
                    <span class="category">${escapeHTML(p.category)}</span>
                    <h3>${escapeHTML(p.title)}</h3>
                    <p>${escapeHTML(p.excerpt || '')}</p>
                    <div class="blog-meta">
                        By ${escapeHTML(p.author)}
                    </div>
                    <a href="blog-details.html?id=${encodeURIComponent(p.id)}" class="read-more">
                        Read More →
                    </a>
                </article>
            `).join('');
        }

        // Listen for user input
        searchInput.addEventListener('input', displayBlogs);
        categorySelect.addEventListener('change', displayBlogs);

        // Display all blogs initially
        displayBlogs();

    } catch (error) {
        console.error('Home Page Error:', error);
        target.innerHTML = '<p>Unable to connect to server.</p>';
    }
}

function setupRegister() {
    const form = document.getElementById('registerForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('regName').value.trim();
        const email = document.getElementById('regEmail').value.trim().toLowerCase();
        const password = document.getElementById('regPassword').value;
        const msg = document.getElementById('registerMessage');

        try {
            const response = await fetch('https://inkspace-production.up.railway.app/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name, email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                msg.textContent = data.message;
                return;
            }

            save(SESSION_KEY, data.user);
            save(TOKEN_KEY, data.token);

            msg.textContent = 'Registration successful!';

            location.href = 'dashboard.html';

        } catch (error) {
            console.error(error);
            msg.textContent = 'Unable to connect to server.';
        }
    });
}


function setupLogin() {
    const form = document.getElementById('loginForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('loginEmail').value.trim().toLowerCase();
        const password = document.getElementById('loginPassword').value;
        const msg = document.getElementById('loginMessage');

        try {
            const response = await fetch('https://inkspace-production.up.railway.app/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                msg.textContent = data.message;
                return;
            }

            save(SESSION_KEY, data.user);
            save(TOKEN_KEY, data.token);

            msg.textContent = 'Login successful!';

            location.href = 'dashboard.html';

        } catch (error) {
            console.error(error);
            msg.textContent = 'Unable to connect to server.';
        }
    });
}

async function setupBlogForm() {
    const form = document.getElementById('blogForm');

    if (!form) return;
    if (!requireLogin()) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const blogData = {
            title: document.getElementById('blogTitle').value.trim(),
            category: document.getElementById('blogCategory').value,
            excerpt: document.getElementById('blogExcerpt').value.trim(),
            content: document.getElementById('blogContent').value.trim()
        };

        const token = getData(TOKEN_KEY, null);
        const msg = document.getElementById('blogMessage');

        try {
            const response = await fetch('https://inkspace-production.up.railway.app/api/blogs', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(blogData)
            });

            const data = await response.json();

            if (!response.ok) {
                msg.textContent = data.message || 'Unable to publish blog.';
                return;
            }

            msg.textContent = 'Blog published successfully!';
            form.reset();

            setTimeout(() => {
                location.href = 'dashboard.html';
            }, 1000);

        } catch (error) {
            console.error('Create Blog Error:', error);
            msg.textContent = 'Unable to connect to server.';
        }
    });
}



async function setupEditBlogForm() {
    const form = document.getElementById('editBlogForm');

    if (!form) return;
    if (!requireLogin()) return;

    const params = new URLSearchParams(window.location.search);
    const blogId = params.get('id');

    const msg = document.getElementById('editBlogMessage');
    const token = getData(TOKEN_KEY, null);

    if (!blogId) {
        msg.textContent = 'Blog ID not found.';
        form.querySelector('button[type="submit"]').disabled = true;
        return;
    }

    // Load existing blog details
    try {
        const response = await fetch(
            `https://inkspace-production.up.railway.app/api/blogs/${encodeURIComponent(blogId)}`
        );

        const blog = await response.json();

        if (!response.ok) {
            msg.textContent = blog.message || 'Blog not found.';
            form.querySelector('button[type="submit"]').disabled = true;
            return;
        }

        // Check blog ownership
        const myBlogsResponse = await fetch(
            'https://inkspace-production.up.railway.app/api/blogs/my-blogs',
            {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
        );

        const myBlogs = await myBlogsResponse.json();

        if (!myBlogsResponse.ok ||
            !myBlogs.some(p => String(p.id) === String(blogId))) {
            msg.textContent = 'You cannot edit this blog.';
            form.querySelector('button[type="submit"]').disabled = true;
            return;
        }

        document.getElementById('editBlogTitle').value = blog.title;
        document.getElementById('editBlogCategory').value = blog.category;
        document.getElementById('editBlogExcerpt').value = blog.excerpt || '';
        document.getElementById('editBlogContent').value = blog.content;

    } catch (error) {
        console.error('Load Blog Error:', error);
        msg.textContent = 'Unable to load blog details.';
        return;
    }

    // Update blog
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const blogData = {
            title: document.getElementById('editBlogTitle').value.trim(),
            category: document.getElementById('editBlogCategory').value,
            excerpt: document.getElementById('editBlogExcerpt').value.trim(),
            content: document.getElementById('editBlogContent').value.trim()
        };

        try {
            const response = await fetch(
                `https://inkspace-production.up.railway.app/api/blogs/${encodeURIComponent(blogId)}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(blogData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                msg.textContent = data.message || 'Blog update failed.';
                return;
            }

            msg.textContent = 'Blog updated successfully!';

            setTimeout(() => {
                location.href = 'dashboard.html';
            }, 1000);

        } catch (error) {
            console.error('Update Blog Error:', error);
            msg.textContent = 'Unable to connect to server.';
        }
    });
}

async function renderDashboard() {
    const target = document.getElementById('dashboardBlogs');

    if (!target) return;
    if (!requireLogin()) return;

    const user = currentUser();
    const token = getData(TOKEN_KEY, null);
    // Display User Profile
document.getElementById('profileName').textContent =
    user.name || 'User';

document.getElementById('profileEmail').textContent =
    user.email || 'Email not available';

    document.getElementById('welcomeText').textContent =
        `Welcome, ${user.name}. Keep sharing your ideas.`;

    try {
        const response = await fetch(
            'https://inkspace-production.up.railway.app/api/blogs/my-blogs',
            {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
        );

        const posts = await response.json();

        if (!response.ok) {
            target.innerHTML = '<p>Unable to load your blogs.</p>';
            return;
        }

        document.getElementById('storyCount').textContent = posts.length;
        document.getElementById('publishedCount').textContent = posts.length;

        if (!posts.length) {
            target.innerHTML =
                '<div class="empty-state">You have not published a story yet. Your first one is waiting to be written.</div>';
            return;
        }

        target.innerHTML = posts.map(p => `
            <article class="dashboard-item">
                <div>
                    <span class="category">${escapeHTML(p.category)}</span>
                    <h3>${escapeHTML(p.title)}</h3>
                    <p>${escapeHTML(p.created_at)} · ${escapeHTML(p.excerpt || '')}</p>
                    <a href="blog-details.html?id=${encodeURIComponent(p.id)}" class="read-more">
    View Details →
</a>
                </div>

                <button class="delete-btn" data-id="${escapeHTML(p.id)}">Delete</button>
                <a href="edit-blog.html?id=${encodeURIComponent(p.id)}" class="text-link">Edit</a>
            </article>
        `).join('');

target.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', async () => {

        if (!confirm('Are you sure you want to delete this story?')) {
            return;
        }

        try {
            const response = await fetch(
                `https://inkspace-production.up.railway.app/api/blogs/${btn.dataset.id}`,
                {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || 'Unable to delete blog');
                return;
            }

            alert('Blog deleted successfully!');

            renderDashboard();

        } catch (error) {
            console.error('Delete Error:', error);
            alert('Unable to connect to server.');
        }
    });
});


    } catch (error) {
        console.error('Dashboard Error:', error);
        target.innerHTML = '<p>Unable to connect to server.</p>';
    }
}

async function renderBlogDetails() {
    const target = document.getElementById('blogDetails');

    if (!target) return;

    const params = new URLSearchParams(window.location.search);
    const blogId = params.get('id');

    if (!blogId) {
        target.innerHTML = '<p>Blog ID not found.</p>';
        return;
    }

    try {
        const response = await fetch(
            `https://inkspace-production.up.railway.app/api/blogs/${encodeURIComponent(blogId)}`
        );

        const blog = await response.json();

        if (!response.ok) {
            target.innerHTML = '<p>Blog not found.</p>';
            return;
        }

        target.innerHTML = `
            <article class="blog-card">
                <span class="category">
                    ${escapeHTML(blog.category)}
                </span>

                <h1>${escapeHTML(blog.title)}</h1>

                <div class="blog-meta">
                    By ${escapeHTML(blog.author)}
                    · ${escapeHTML(blog.created_at)}
                </div>

                <p>${escapeHTML(blog.excerpt || '')}</p>

                <div class="blog-content" style="white-space: pre-wrap; line-height: 1.8;">
                    ${escapeHTML(blog.content)}
                </div>
            </article>
        `;

    } catch (error) {
        console.error('Blog Details Error:', error);
        target.innerHTML = '<p>Unable to connect to server.</p>';
    }
}


function setupLogout() {
    const btn = document.getElementById('logoutBtn');

    if (btn) {
        btn.addEventListener('click', () => {
            localStorage.removeItem(SESSION_KEY);
            localStorage.removeItem(TOKEN_KEY);

            location.href = 'index.html';
        });
    }
}
document.addEventListener('DOMContentLoaded', () => { setupMenu(); renderHome(); setupRegister(); setupLogin(); setupBlogForm();  setupEditBlogForm(); renderDashboard();  renderBlogDetails(); setupLogout(); const year = document.getElementById('year'); if (year) year.textContent = new Date().getFullYear() });