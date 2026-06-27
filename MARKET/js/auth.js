// =========================================
// ZAYED EXPRESS - Authentication Logic
// =========================================

class Auth {
  constructor() {
    this.init();
  }

  init() {
    if (!localStorage.getItem('ze_users')) {
      localStorage.setItem('ze_users', JSON.stringify([{
        id: 'admin',
        name: 'مدير النظام',
        email: 'admin@zayed.com',
        password: 'admin',
        role: 'admin'
      }]));
    }
  }

  getUsers() {
    return JSON.parse(localStorage.getItem('ze_users')) || [];
  }

  getCurrentUser() {
    return JSON.parse(localStorage.getItem('ze_current_user')) || null;
  }

  register(name, email, password) {
    const users = this.getUsers();
    
    // Check if email exists
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'البريد الإلكتروني مسجل مسبقاً' };
    }
    
    const newUser = {
      id: 'u' + Date.now(),
      name,
      email,
      password,
      role: 'user'
    };
    
    users.push(newUser);
    localStorage.setItem('ze_users', JSON.stringify(users));
    this.login(email, password); // Auto login
    
    return { success: true };
  }

  login(email, password) {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      // Don't store password in session
      const sessionUser = { ...user };
      delete sessionUser.password;
      
      localStorage.setItem('ze_current_user', JSON.stringify(sessionUser));
      return { success: true, user: sessionUser };
    }
    
    return { success: false, message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' };
  }

  logout() {
    localStorage.removeItem('ze_current_user');
  }

  isLoggedIn() {
    return !!this.getCurrentUser();
  }
}

const auth = new Auth();

// Listeners for UI state
document.addEventListener('DOMContentLoaded', () => {
  const user = auth.getCurrentUser();
  
  // Update header based on auth state (if needed in other files)
  const authLinks = document.querySelectorAll('.auth-link'); // Add this class to links you want to toggle
  
  if (user) {
    // If we are on auth.html and already logged in, redirect
    if (window.location.pathname.includes('auth.html')) {
      window.location.href = user.role === 'admin' ? 'admin/index.html' : 'profile.html';
    }
  } else {
    // If we are on protected pages
    const protectedPages = ['profile.html', 'checkout.html'];
    const currentFile = window.location.pathname.split('/').pop();
    const isAdminFolder = window.location.pathname.includes('/admin/');
    
    if (protectedPages.includes(currentFile) || isAdminFolder) {
      // If we are in the admin folder, we need to go up one directory
      const authPath = isAdminFolder ? '../auth.html' : 'auth.html';
      window.location.href = authPath;
    }
  }
});
