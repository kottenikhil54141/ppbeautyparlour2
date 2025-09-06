// ---------- Application State ----------
const AppState = {
  currentUser: null,
  currentTheme: 'female',
  selectedService: null,
  currentPage: 'home',
  bookings: JSON.parse(localStorage.getItem('bookings')) || [],
  users: JSON.parse(localStorage.getItem('users')) || [],
  adminSession: JSON.parse(localStorage.getItem('adminSession')) || null,
  settings: JSON.parse(localStorage.getItem('settings')) || { textColorBlack: false }
};

// ---------- Services ----------
const ServicesData = {
  female: [
    { id: "f1", name: "Hair Cutting", price: 300, duration: "45 min", category: "female", description: "Professional hair cutting and styling with modern techniques", image: "https://pplx-res.cloudinary.com/image/upload/v1757095662/pplx_project_search_images/3166cd80a9569c051faddc231301642c390e46c5.png" },
    { id: "f2", name: "Hair Styling", price: 500, duration: "60 min", category: "female", description: "Complete hair styling and finishing for special occasions", image: "https://pplx-res.cloudinary.com/image/upload/v1757095662/pplx_project_search_images/0d6573465021652c7319d7096878ee6582ce16f5.png" },
    { id: "f3", name: "Facial Treatment", price: 600, duration: "90 min", category: "female", description: "Deep cleansing facial treatment for glowing skin", image: "https://pplx-res.cloudinary.com/image/upload/v1757095662/pplx_project_search_images/288b5e4592cd80b91b3e1c5a67c592575816cc4e.png" },
    { id: "f4", name: "Manicure", price: 400, duration: "45 min", category: "female", description: "Complete nail care and manicure with nail art options", image: "https://pplx-res.cloudinary.com/image/upload/v1757095662/pplx_project_search_images/cb65a73769585da822d96ce4cd559c5a21f478ff.png" },
    { id: "f5", name: "Pedicure", price: 450, duration: "60 min", category: "female", description: "Foot care and pedicure service for healthy feet", image: "https://pplx-res.cloudinary.com/image/upload/v1757095662/pplx_project_search_images/cb65a73769585da822d96ce4cd559c5a21f478ff.png" },
    { id: "f6", name: "Hair Coloring", price: 800, duration: "120 min", category: "female", description: "Professional hair coloring service with premium products", image: "https://pplx-res.cloudinary.com/image/upload/v1757095662/pplx_project_search_images/ce65c36438e2f805d895d73c1e979e7a925349d5.png" },
    { id: "f7", name: "Bridal Makeup", price: 2000, duration: "150 min", category: "female", description: "Complete bridal makeup package for your special day", image: "https://pplx-res.cloudinary.com/image/upload/v1757095662/pplx_project_search_images/739d423de7c617cde7edc2319b6f123b92845ea0.png" },
    { id: "f8", name: "Waxing", price: 350, duration: "30 min", category: "female", description: "Professional hair removal waxing service", image: "https://pplx-res.cloudinary.com/image/upload/v1757095662/pplx_project_search_images/5f2021608df1a236fa3326c2d98308d15f49d04b.png" }
  ],
  male: [
    { id: "m1", name: "Hair Cut", price: 200, duration: "30 min", category: "male", description: "Professional men's haircut with modern styling", image: "https://pplx-res.cloudinary.com/image/upload/v1757095662/pplx_project_search_images/3166cd80a9569c051faddc231301642c390e46c5.png" },
    { id: "m2", name: "Beard Trimming", price: 150, duration: "20 min", category: "male", description: "Expert beard shaping and trimming for a sharp look", image: "https://pplx-res.cloudinary.com/image/upload/v1757095662/pplx_project_search_images/0fb87d51cf28b33ab50dfa93235c17d079c79ec4.png" },
    { id: "m3", name: "Facial", price: 400, duration: "60 min", category: "male", description: "Men's facial treatment for healthy and fresh skin", image: "https://pplx-res.cloudinary.com/image/upload/v1757095662/pplx_project_search_images/b9b7b9f1759c5c79b1320c137afe23f169a2cc8c.png" },
    { id: "m4", name: "Hair Styling", price: 300, duration: "30 min", category: "male", description: "Professional hair styling and finishing for men", image: "https://pplx-res.cloudinary.com/image/upload/v1757095662/pplx_project_search_images/0d6573465021652c7319d7096878ee6582ce16f5.png" },
    { id: "m5", name: "Head Massage", price: 250, duration: "30 min", category: "male", description: "Relaxing head massage for stress relief", image: "https://pplx-res.cloudinary.com/image/upload/v1757095662/pplx_project_search_images/b9b7b9f1759c5c79b1320c137afe23f169a2cc8c.png" },
    { id: "m6", name: "Shaving", price: 100, duration: "20 min", category: "male", description: "Traditional straight razor shaving service", image: "https://pplx-res.cloudinary.com/image/upload/v1757095662/pplx_project_search_images/0fb87d51cf28b33ab50dfa93235c17d079c79ec4.png" }
  ]
};

// ---------- Constants ----------
const TimeSlots = ["09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00"];
const PaymentMethods = [
  { id: "phonepe", name: "PhonePe", type: "upi", icon: "📱" },
  { id: "paytm", name: "PayTM", type: "upi", icon: "💳" },
  { id: "googlepay", name: "Google Pay", type: "upi", icon: "📲" },
  { id: "cash", name: "Cash on Visit", type: "cash", icon: "💵" }
];

// ---------- Utilities ----------
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}
function hashPassword(password) {
  // simple non-crypto hash only for demo
  let hash = 0;
  for (let i=0; i<password.length; i++) { hash = ((hash<<5)-hash) + password.charCodeAt(i); hash |= 0; }
  return hash.toString();
}
function saveToLocalStorage() {
  localStorage.setItem('users', JSON.stringify(AppState.users));
  localStorage.setItem('bookings', JSON.stringify(AppState.bookings));
  localStorage.setItem('currentUser', JSON.stringify(AppState.currentUser));
  localStorage.setItem('adminSession', JSON.stringify(AppState.adminSession));
  localStorage.setItem('settings', JSON.stringify(AppState.settings));
}
function loadFromLocalStorage() {
  const cur = localStorage.getItem('currentUser');
  if (cur) AppState.currentUser = JSON.parse(cur);
  const adm = localStorage.getItem('adminSession');
  if (adm) AppState.adminSession = JSON.parse(adm);
  const set = localStorage.getItem('settings');
  if (set) AppState.settings = JSON.parse(set);
  updateAuthUI();
  applyAdminAppearance();
}
// ---------- Theme ----------
function switchTheme(theme) {
  AppState.currentTheme = theme;
  document.body.className = theme === 'male' ? 'male-theme' : '';
}

// ---------- Routing ----------
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => { p.classList.add('hidden'); p.classList.remove('active'); });
  const el = document.getElementById(pageId);
  if (el) { el.classList.remove('hidden'); el.classList.add('active'); AppState.currentPage = pageId; }
}

// ---------- Auth (User) ----------
function showLogin() { showPage('loginPage'); }
function showSignup() { showPage('signupPage'); }

function login(email, password) {
  const hashedPassword = hashPassword(password);
  const user = AppState.users.find(u => u.email === email && u.password === hashedPassword);
  if (user) {
    AppState.currentUser = user;
    saveToLocalStorage();
    updateAuthUI();
    showPage('homePage');
    renderUserBookings();
    return true;
  }
  return false;
}

function signup(name, email, phone, password) {
  if (AppState.users.find(u => u.email === email)) {
    return { success:false, message:'User already exists with this email' };
  }
  const newUser = { id: generateId(), name, email, phone, password: hashPassword(password), isAdmin:false, createdAt: new Date().toISOString() };
  AppState.users.push(newUser);
  AppState.currentUser = newUser;
  saveToLocalStorage();
  updateAuthUI();
  showPage('homePage');
  return { success:true, message:'Account created successfully! You can now book appointments.' };
}

function logout() {
  AppState.currentUser = null;
  localStorage.removeItem('currentUser');
  updateAuthUI();
  showPage('homePage');
}

function updateAuthUI() {
  const loginBtn = document.getElementById('loginBtn');
  const signupBtn = document.getElementById('signupBtn');
  const userMenu = document.getElementById('userMenu');
  const userName = document.getElementById('userName');
  if (AppState.currentUser) {
    loginBtn.style.display = 'none'; signupBtn.style.display = 'none'; userMenu.classList.remove('hidden'); userName.textContent = AppState.currentUser.name;
  } else {
    loginBtn.style.display = 'inline-flex'; signupBtn.style.display = 'inline-flex'; userMenu.classList.add('hidden');
  }
}

// ---------- Admin Auth ----------
const ADMIN_EMAIL = 'nik@gmail.com';
const ADMIN_PASS = 'nik123';

function adminLogin(email, password) {
  if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
    AppState.adminSession = { id: 'admin', email, loggedInAt: Date.now() };
    saveToLocalStorage();
    showAdminDashboard();
    return true;
  }
  return false;
}
function adminLogout() {
  AppState.adminSession = null;
  localStorage.removeItem('adminSession');
  showPage('adminLoginPage');
}

// ---------- Services UI ----------
function displayServices(category) {
  const servicesGrid = document.getElementById('servicesGrid');
  const servicesTitle = document.getElementById('servicesTitle');
  switchTheme(category);
  servicesTitle.textContent = category === 'female' ? 'Female Services' : 'Male Services';
  const services = ServicesData[category];
  servicesGrid.innerHTML = services.map(s => `
    <div class="service-card" data-id="${s.id}" data-cat="${category}">
      <div class="service-card-image"><img src="${s.image}" alt="${s.name}"/></div>
      <div class="service-card-content">
        <h3>${s.name}</h3>
        <div class="price">₹${s.price}</div>
        <div class="duration">${s.duration}</div>
        <p class="description">${s.description}</p>
      </div>
    </div>
  `).join('');
  showPage('servicesPage');

  servicesGrid.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      const cat = card.getAttribute('data-cat');
      const svc = ServicesData[cat].find(x => x.id === id);
      AppState.selectedService = svc;
      // Fill detail
      document.getElementById('detailImage').src = svc.image;
      document.getElementById('detailName').textContent = svc.name;
      document.getElementById('detailPrice').textContent = `₹${svc.price}`;
      document.getElementById('detailDuration').textContent = svc.duration;
      document.getElementById('detailDescription').textContent = svc.description;
      showPage('serviceDetailPage');
    });
  });
}

// ---------- Booking UI ----------
function prepareBookingPage() {
  if (!AppState.selectedService) return;
  document.getElementById('selName').textContent = AppState.selectedService.name;
  document.getElementById('selDuration').textContent = `Duration: ${AppState.selectedService.duration}`;
  document.getElementById('selPrice').textContent = `Price: ₹${AppState.selectedService.price}`;
  document.getElementById('totalAmount').textContent = AppState.selectedService.price;

  // min date = today
  const today = new Date().toISOString().split('T');
  document.getElementById('bookingDate').min = today;

  generateTimeSlots();
  generatePaymentMethods();
  showPage('bookingPage');
}

function generateTimeSlots() {
  const timeSlotsDiv = document.getElementById('timeSlots');
  timeSlotsDiv.innerHTML = TimeSlots.map(t => `<button type="button" class="time-slot" data-time="${t}">${t}</button>`).join('');
  let selected = null;
  timeSlotsDiv.querySelectorAll('.time-slot').forEach(btn => {
    btn.addEventListener('click', () => {
      timeSlotsDiv.querySelectorAll('.time-slot').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selected = btn.getAttribute('data-time');
      timeSlotsDiv.dataset.selected = selected;
    });
  });
}

function generatePaymentMethods() {
  const wrap = document.getElementById('paymentMethods');
  wrap.innerHTML = PaymentMethods.map(p => `
    <label class="payment-option">
      <input type="radio" name="pay" value="${p.id}"/>
      <span class="payment-icon">${p.icon}</span>
      <span>${p.name}</span>
    </label>
  `).join('');
}

function createBooking() {
  const date = document.getElementById('bookingDate').value;
  const time = document.getElementById('timeSlots').dataset.selected || null;
  const payEl = document.querySelector('input[name="pay"]:checked');
  const pay = payEl ? payEl.value : null;

  if (!AppState.currentUser) { showPage('loginPage'); return; }
  if (!AppState.selectedService || !date || !time || !pay) {
    openModal('errorModal'); return;
  }

  const booking = {
    id: generateId(),
    userId: AppState.currentUser.id,
    userName: AppState.currentUser.name,
    serviceId: AppState.selectedService.id,
    serviceName: AppState.selectedService.name,
    servicePrice: AppState.selectedService.price,
    date: date,
    time: time,
    status: 'confirmed',
    createdAt: new Date().toISOString()
  };
  AppState.bookings.push(booking);
  saveToLocalStorage();
  openModal('successModal');
  renderUserBookings();
}

// ---------- User dashboard ----------
function renderUserBookings() {
  const wrap = document.getElementById('userBookings');
  const empty = document.getElementById('userBookingsEmpty');
  if (!wrap) return;
  wrap.innerHTML = '';
  if (!AppState.currentUser) { empty.classList.remove('hidden'); return; }
  const items = AppState.bookings.filter(b => b.userId === AppState.currentUser.id);
  if (!items.length) { empty.classList.remove('hidden'); return; }
  empty.classList.add('hidden');
  wrap.innerHTML = items.map(b => `
    <div class="booking-item">
      <div class="booking-header">
        <div class="booking-service">${b.serviceName}</div>
        <span class="status-badge status-confirmed">${b.status}</span>
      </div>
      <div class="booking-details">
        <div><strong>Date</strong><br>${new Date(b.date).toLocaleDateString()}</div>
        <div><strong>Time</strong><br>${b.time}</div>
        <div><strong>Amount</strong><br>₹${b.servicePrice}</div>
      </div>
    </div>
  `).join('');
}

// ---------- Admin dashboard ----------
function showAdminDashboard() {
  if (!AppState.adminSession) { showPage('adminLoginPage'); return; }
  refreshAdminStats();
  renderAdminBookings();
  renderAdminUsers();
  showPage('adminPage');
}

function refreshAdminStats() {
  const total = AppState.bookings.length;
  const todayStr = new Date().toISOString().split('T');
  const today = AppState.bookings.filter(b => b.date === todayStr).length;
  const revenue = AppState.bookings.reduce((s,b)=> s + (Number(b.servicePrice) || 0), 0);

  document.getElementById('statTotalBookings').textContent = total;
  document.getElementById('statToday').textContent = today;
  document.getElementById('statRevenue').textContent = `₹${revenue}`;
}

function renderAdminBookings() {
  const target = document.getElementById('adminBookings');
  if (!target) return;
  if (!AppState.bookings.length) {
    target.innerHTML = `<p class="color-muted">No bookings yet.</p>`;
    return;
  }
  target.innerHTML = AppState.bookings.map(b => `
    <div class="booking-item">
      <div class="booking-header">
        <div class="booking-service">${b.serviceName} — ₹${b.servicePrice}</div>
        <span class="status-badge status-confirmed">${b.status}</span>
      </div>
      <div class="booking-details">
        <div><strong>User</strong><br>${b.userName}</div>
        <div><strong>Date</strong><br>${new Date(b.date).toLocaleDateString()}</div>
        <div><strong>Time</strong><br>${b.time}</div>
        <div><strong>ID</strong><br>${b.id}</div>
      </div>
    </div>
  `).join('');
}

function renderAdminUsers() {
  const target = document.getElementById('adminUsers');
  if (!target) return;
  if (!AppState.users.length) {
    target.innerHTML = `<p class="color-muted">No users yet.</p>`;
    return;
  }
  target.innerHTML = AppState.users.map(u => `
    <div class="booking-item">
      <div class="booking-header">
        <div class="booking-service">${u.name}</div>
        <span class="status-badge status-info">User</span>
      </div>
      <div class="booking-details">
        <div><strong>Email</strong><br>${u.email}</div>
        <div><strong>Phone</strong><br>${u.phone || '-'}</div>
        <div><strong>Joined</strong><br>${new Date(u.createdAt).toLocaleDateString()}</div>
        <div><strong>ID</strong><br>${u.id}</div>
      </div>
    </div>
  `).join('');
}

// ---------- Admin Settings: Text black ----------
function applyAdminAppearance() {
  if (AppState.settings.textColorBlack) {
    document.body.classList.add('black-text');
  } else {
    document.body.classList.remove('black-text');
  }
}

// ---------- Modals ----------
function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}
function closeModals() {
  document.querySelectorAll('.modal').forEach(m => m.classList.add('hidden'));
}

// ---------- Events / Wiring ----------
document.addEventListener('DOMContentLoaded', () => {
  loadFromLocalStorage();

  // Navbar links
  document.querySelectorAll('.nav-link').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const r = a.getAttribute('data-route');
      if (r === 'adminPage') return;
      showPage(r);
      if (r === 'dashboardPage') renderUserBookings();
    });
  });

  // Top buttons
  document.getElementById('femaleBtn').addEventListener('click', () => displayServices('female'));
  document.getElementById('maleBtn').addEventListener('click', () => displayServices('male'));

  // Auth buttons
  document.getElementById('loginBtn').addEventListener('click', showLogin);
  document.getElementById('signupBtn').addEventListener('click', showSignup);
  document.getElementById('logoutBtn').addEventListener('click', logout);

  document.getElementById('toSignup').addEventListener('click', (e)=>{ e.preventDefault(); showSignup(); });
  document.getElementById('toLogin').addEventListener('click', (e)=>{ e.preventDefault(); showLogin(); });

  document.getElementById('doLogin').addEventListener('click', () => {
    const email = document.getElementById('loginEmail').value.trim();
    const pass = document.getElementById('loginPassword').value;
    if (!login(email, pass)) openModal('errorModal');
  });

  document.getElementById('doSignup').addEventListener('click', () => {
    const name = document.getElementById('suName').value.trim();
    const email = document.getElementById('suEmail').value.trim();
    const phone = document.getElementById('suPhone').value.trim();
    const pass = document.getElementById('suPass').value;
    const res = signup(name, email, phone, pass);
    if (!res.success) openModal('errorModal');
  });

  // Service detail controls
  document.getElementById('backToServices').addEventListener('click', () => showPage('servicesPage'));
  document.getElementById('bookNowBtn').addEventListener('click', () => {
    if (!AppState.currentUser) { showLogin(); return; }
    prepareBookingPage();
  });

  // Booking
  document.getElementById('confirmBookingBtn').addEventListener('click', createBooking);

  // Close modals
  document.querySelectorAll('[data-close-modal]').forEach(btn => btn.addEventListener('click', closeModals));

  // Admin login + dashboard
  document.getElementById('doAdminLogin').addEventListener('click', () => {
    const email = document.getElementById('adminEmail').value.trim();
    const pass = document.getElementById('adminPassword').value;
    if (!adminLogin(email, pass)) openModal('errorModal');
  });

  document.getElementById('adminLogout').addEventListener('click', adminLogout);

  // Tab switching
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.getAttribute('data-tab');
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.add('hidden'));
      document.getElementById(tab).classList.remove('hidden');
    });
  });

  // Admin settings: text color black
  document.getElementById('applyBlackText').addEventListener('click', () => {
    AppState.settings.textColorBlack = true;
    applyAdminAppearance();
    saveToLocalStorage();
  });
  document.getElementById('resetTextColor').addEventListener('click', () => {
    AppState.settings.textColorBlack = false;
    applyAdminAppearance();
    saveToLocalStorage();
  });

  // Route guard for Admin
  document.querySelector('[data-route="adminLoginPage"]').addEventListener('click', (e)=>{ e.preventDefault(); showPage('adminLoginPage'); });
  if (AppState.adminSession) showAdminDashboard();
});
