// ========== PAGE NAVIGATION ==========
// Get all navigation links
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');

// Function to switch pages
function switchPage(pageId) {
    // Hide all pages
    pages.forEach(page => {
        page.classList.remove('active-page');
    });
    
    // Show selected page
    const selectedPage = document.getElementById(`${pageId}-page`);
    if (selectedPage) {
        selectedPage.classList.add('active-page');
    }
    
    // Update active class on navigation links
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });
    
    // Save current page to localStorage
    localStorage.setItem('currentPage', pageId);
}

// Add click event to navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = link.getAttribute('data-page');
        switchPage(pageId);
    });
});

// Check for saved page on load
const savedPage = localStorage.getItem('currentPage');
if (savedPage && savedPage !== 'null') {
    switchPage(savedPage);
}

// ========== GALLERY LINKS TO ORDER PAGE ==========
const galleryLinks = document.querySelectorAll('.gallery-link');

galleryLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const menuItem = link.getAttribute('data-item');
        
        // Switch to order page
        switchPage('order');
        
        // Pre-select the menu item in the order form
        const menuSelect = document.getElementById('menu-select');
        if (menuSelect && menuItem) {
            for (let i = 0; i < menuSelect.options.length; i++) {
                if (menuSelect.options[i].text.includes(menuItem)) {
                    menuSelect.selectedIndex = i;
                    break;
                }
            }
        }
        
        // Show notification
        showNotification(` "${menuItem}" selected! Complete your order details.`);
    });
});

// ========== ORDER FORM SUBMISSION ==========
const orderForm = document.getElementById('order-form');
const orderMessage = document.getElementById('order-message');

if (orderForm) {
    orderForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            full_name: document.getElementById('full-name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            menu_item: document.getElementById('menu-select').value,
            address: document.getElementById('address').value,
            order_date: document.getElementById('order-date').value
        };
        
        // Validate form data
        if (!formData.full_name || !formData.email || !formData.phone || !formData.menu_item || !formData.address || !formData.order_date) {
            showMessage(orderMessage, 'Please fill in all required fields', 'error');
            return;
        }
        
        // Send to backend
        try {
            const response = await fetch('backend/save_order.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            
            const result = await response.json();
            
            if (result.success) {
                showMessage(orderMessage, '✅ Order placed successfully! We will contact you soon.', 'success');
                orderForm.reset();
                // Reset date to today
                const today = new Date().toISOString().split('T')[0];
                document.getElementById('order-date').value = today;
            } else {
                showMessage(orderMessage, ' Error placing order. Please try again.', 'error');
            }
        } catch (error) {
            showMessage(orderMessage, ' Network error. Please check your connection.', 'error');
        }
    });
}

// ========== CONTACT FORM SUBMISSION ==========
const contactForm = document.getElementById('contact-form');
const contactMessage = document.getElementById('contact-message');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            full_name: document.getElementById('contact-name').value,
            email: document.getElementById('contact-email').value,
            phone: document.getElementById('contact-phone').value,
            location: document.getElementById('location').value,
            message: document.getElementById('message').value
        };
        
        // Validate form data
        if (!formData.full_name || !formData.email || !formData.phone || !formData.message) {
            showMessage(contactMessage, 'Please fill in all required fields', 'error');
            return;
        }
        
        // Send to backend
        try {
            const response = await fetch('backend/save_contact.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            
            const result = await response.json();
            
            if (result.success) {
                showMessage(contactMessage, '✅ Message sent successfully! We will get back to you soon.', 'success');
                contactForm.reset();
            } else {
                showMessage(contactMessage, 'Error sending message. Please try again.', 'error');
            }
        } catch (error) {
            showMessage(contactMessage, ' Network error. Please check your connection.', 'error');
        }
    });
}

// ========== HELPER FUNCTIONS ==========
function showMessage(element, message, type) {
    element.textContent = message;
    element.className = `message-area ${type}`;
    
    // Auto clear after 5 seconds
    setTimeout(() => {
        element.textContent = '';
        element.className = 'message-area';
    }, 5000);
}

function showNotification(message) {
    // Create temporary notification
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ffd700;
        color: #333;
        padding: 1rem;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideIn 0.5s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add CSS animation for notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// ========== SET DEFAULT DATE IN ORDER FORM ==========
const dateInput = document.getElementById('order-date');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
}

// ========== HERO BUTTON FUNCTIONALITY ==========
const heroButton = document.querySelector('.hero-content .btn-primary');
if (heroButton) {
    heroButton.addEventListener('click', (e) => {
        e.preventDefault();
        switchPage('menu');
    });
}

// ========== ADMIN LOGIN FUNCTIONALITY ==========
const adminModal = document.getElementById('admin-modal');
const adminDashboard = document.getElementById('admin-dashboard');
const adminLoginForm = document.getElementById('admin-login-form');
const closeModal = document.querySelector('.close-modal');
const closeDashboard = document.getElementById('close-dashboard');
const logoutBtn = document.getElementById('logout-btn');
const refreshOrdersBtn = document.getElementById('refresh-orders');

// Check if user is already logged in
async function checkAuthStatus() {
    try {
        const response = await fetch('backend/check_auth.php');
        const result = await response.json();
        
        if (result.logged_in) {
            showAdminDashboard();
        }
    } catch (error) {
        console.log('Not logged in');
    }
}

// Show login modal
function showLoginModal() {
    if (adminModal) {
        adminModal.style.display = 'block';
    }
}

// Hide login modal
function hideLoginModal() {
    if (adminModal) {
        adminModal.style.display = 'none';
        const usernameInput = document.getElementById('admin-username');
        const passwordInput = document.getElementById('admin-password');
        const loginMessageDiv = document.getElementById('login-message');
        if (usernameInput) usernameInput.value = '';
        if (passwordInput) passwordInput.value = '';
        if (loginMessageDiv) loginMessageDiv.innerHTML = '';
    }
}

// Show admin dashboard
function showAdminDashboard() {
    if (adminDashboard) {
        adminDashboard.style.display = 'block';
        fetchOrders();
    }
}

// Hide admin dashboard
function hideAdminDashboard() {
    if (adminDashboard) {
        adminDashboard.style.display = 'none';
    }
}

// Handle admin login
if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const username = document.getElementById('admin-username').value;
        const password = document.getElementById('admin-password').value;
        const loginMessage = document.getElementById('login-message');
        
        try {
            const response = await fetch('backend/login.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });
            
            const result = await response.json();
            
            if (result.success) {
                if (loginMessage) {
                    loginMessage.innerHTML = '<span style="color: green;">✅ Login successful! Redirecting...</span>';
                }
                setTimeout(() => {
                    hideLoginModal();
                    showAdminDashboard();
                }, 1000);
            } else {
                if (loginMessage) {
                    loginMessage.innerHTML = '<span style="color: red;"> ' + result.message + '</span>';
                }
            }
        } catch (error) {
            if (loginMessage) {
                loginMessage.innerHTML = '<span style="color: red;"> Network error. Please try again.</span>';
            }
        }
    });
}

// Fetch and display orders
async function fetchOrders() {
    const ordersContainer = document.getElementById('orders-table-container');
    if (ordersContainer) {
        ordersContainer.innerHTML = '<p style="text-align: center; padding: 2rem;">Loading orders...</p>';
    }
    
    try {
        const response = await fetch('backend/get_orders.php');
        const result = await response.json();
        
        if (result.success && result.orders && result.orders.length > 0) {
            displayOrdersTable(result.orders);
            const totalOrdersSpan = document.getElementById('total-orders');
            if (totalOrdersSpan) {
                totalOrdersSpan.textContent = result.count;
            }
        } else {
            if (ordersContainer) {
                ordersContainer.innerHTML = '<p style="text-align: center; padding: 2rem;">No orders found in the database.</p>';
            }
            const totalOrdersSpan = document.getElementById('total-orders');
            if (totalOrdersSpan) {
                totalOrdersSpan.textContent = '0';
            }
        }
    } catch (error) {
        if (ordersContainer) {
            ordersContainer.innerHTML = '<p style="text-align: center; padding: 2rem; color: red;">Error loading orders. Please try again.</p>';
        }
    }
}

// Display orders in table format
function displayOrdersTable(orders) {
    const ordersContainer = document.getElementById('orders-table-container');
    
    if (!ordersContainer) return;
    
    let html = `
        <table class="orders-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Customer Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Menu Item</th>
                    <th>Address</th>
                    <th>Order Date</th>
                    <th>Created At</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    orders.forEach(order => {
        html += `
            <tr>
                <td>${escapeHtml(String(order.id))}</td>
                <td>${escapeHtml(order.full_name || '')}</td>
                <td>${escapeHtml(order.email || '')}</td>
                <td>${escapeHtml(order.phone || '')}</td>
                <td>${escapeHtml(order.menu_item || '')}</td>
                <td>${escapeHtml(order.address || '')}</td>
                <td>${escapeHtml(order.order_date || '')}</td>
                <td>${escapeHtml(order.created_at || '')}</td>
            </tr>
        `;
    });
    
    html += `
            </tbody>
        </table>
    `;
    
    ordersContainer.innerHTML = html;
}

// Helper function to escape HTML
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Handle logout
if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
        try {
            await fetch('backend/logout.php');
            hideAdminDashboard();
            showNotification('Logged out successfully');
        } catch (error) {
            console.error('Logout error:', error);
        }
    });
}

// Close modal when clicking X
if (closeModal) {
    closeModal.addEventListener('click', hideLoginModal);
}

// Close dashboard
if (closeDashboard) {
    closeDashboard.addEventListener('click', hideAdminDashboard);
}

// Refresh orders
if (refreshOrdersBtn) {
    refreshOrdersBtn.addEventListener('click', fetchOrders);
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === adminModal) {
        hideLoginModal();
    }
});

// Add Admin button to navigation (inline with other pages)
const adminNavButton = document.createElement('a');
adminNavButton.href = '#';
adminNavButton.className = 'admin-nav-link';
adminNavButton.innerHTML = 'Admin';
adminNavButton.style.marginLeft = '0.5rem';

adminNavButton.addEventListener('click', (e) => {
    e.preventDefault();
    // Check if already logged in
    fetch('backend/check_auth.php')
        .then(res => res.json())
        .then(data => {
            if (data.logged_in) {
                showAdminDashboard();
            } else {
                showLoginModal();
            }
        })
        .catch(() => showLoginModal());
});

// Add to nav-links container
const navLinksContainer = document.querySelector('.nav-links');
if (navLinksContainer) {
    navLinksContainer.appendChild(adminNavButton);
}

// Check auth status on page load
checkAuthStatus();