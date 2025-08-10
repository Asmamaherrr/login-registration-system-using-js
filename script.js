let users = JSON.parse(localStorage.getItem('users')) || [];

const loginForm = document.getElementById('loginFormElement');
const registerForm = document.getElementById('registerFormElement');
const messageDiv = document.getElementById('message');

// Form switching functions
function showLogin() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('dashboard').style.display = 'none';
    clearMessage();
}

function showRegister() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
    document.getElementById('dashboard').style.display = 'none';
    clearMessage();
}

function showDashboard(username) {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
    document.getElementById('welcomeMessage').textContent = `Welcome, ${username}!`;
}

// Utility functions
function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';
    
    setTimeout(() => {
        clearMessage();
    }, 3000);
}

function clearMessage() {
    messageDiv.style.display = 'none';
    messageDiv.textContent = '';
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Registration functionality
registerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('registerUsername').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validation
    if (!username || !email || !password || !confirmPassword) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showMessage('Please enter a valid email address', 'error');
        return;
    }
    
    if (password.length < 6) {
        showMessage('Password must be at least 6 characters long', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showMessage('Passwords do not match', 'error');
        return;
    }
    
    // Check if username already exists
    if (users.some(user => user.username === username)) {
        showMessage('Username already exists', 'error');
        return;
    }
    
    // Check if email already exists
    if (users.some(user => user.email === email)) {
        showMessage('Email already registered', 'error');
        return;
    }
    
    // Register new user
    const newUser = {
        username: username,
        email: email,
        password: password,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    showMessage('Registration successful! Please login.', 'success');
    
    // Clear form and show login
    registerForm.reset();
    setTimeout(() => {
        showLogin();
    }, 1500);
});

// Login functionality
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    if (!username || !password) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    // Find user
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        showMessage('Login successful!', 'success');
        
        // Store current user in session
        sessionStorage.setItem('currentUser', JSON.stringify({
            username: user.username,
            email: user.email
        }));
        
        loginForm.reset();
        setTimeout(() => {
            showDashboard(user.username);
        }, 1500);
    } else {
        showMessage('Invalid username or password', 'error');
    }
});

// Logout functionality
function logout() {
    sessionStorage.removeItem('currentUser');
    showMessage('Logged out successfully', 'success');
    setTimeout(() => {
        showLogin();
    }, 1500);
}

// Check if user is already logged in
function checkAuthStatus() {
    const currentUser = sessionStorage.getItem('currentUser');
    if (currentUser) {
        const user = JSON.parse(currentUser);
        showDashboard(user.username);
    } else {
        showLogin();
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
});

// Add some sample users for testing (optional)
if (users.length === 0) {
    const sampleUsers = [
        {
            username: 'admin',
            email: 'admin@example.com',
            password: 'admin123',
            createdAt: new Date().toISOString()
        },
        {
            username: 'testuser',
            email: 'test@example.com',
            password: 'test123',
            createdAt: new Date().toISOString()
        }
    ];
    
    users = sampleUsers;
    localStorage.setItem('users', JSON.stringify(users));
}
