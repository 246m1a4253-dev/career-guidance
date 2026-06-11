// Career Guidance Program - Application Logic

// ================= PATHWAY DATA STORE =================
const CareerData = {
  ssc: {
    title: "After SSC (10th Standard)",
    subtitle: "Unlock your primary choices, foundational academies, and early career entry points",
    technical: [
      {
        title: "Diploma in Engineering (Polytechnic)",
        icon: "⚙️",
        desc: "A 3-year professional course focused on practical engineering concepts.",
        items: [
          "Specializations: Computer Science, Mechanical, Civil, ECE, EEE, Automobile Engineering.",
          "Admission: State-level Polytechnic Common Entrance Test (POLYCET).",
          "Future Path: Lateral entry directly into the 2nd year of B.Tech (ECET exam) or junior engineer roles in government and private sectors."
        ]
      },
      {
        title: "ITI (Industrial Training Institute)",
        icon: "🔧",
        desc: "1 to 2-year vocational programs emphasizing hands-on skills.",
        items: [
          "Trades: Electrician, Fitter, Welder, Turner, Diesel Mechanic, Draftsman.",
          "Practical Skill Focus: 80% workshop training, 20% theory.",
          "Careers: Apprentice schemes, technician jobs in Indian Railways, BHEL, DRDO, or self-employment."
        ]
      },
      {
        title: "Paramedical Diplomas",
        icon: "🏥",
        desc: "2-year training paths in healthcare and clinical technology.",
        items: [
          "Courses: Diploma in Medical Lab Technology (DMLT), Ophthalmic Technician, Health Inspector.",
          "Scope: Healthcare assistant positions, hospital labs, diagnostics labs.",
          "Growth: High demand in diagnostic centers, private clinics, and community healthcare."
        ]
      }
    ],
    nonTechnical: [
      {
        title: "Intermediate (General Academics)",
        icon: "📚",
        desc: "A 2-year course preparing you for university degrees.",
        items: [
          "MPC (Maths, Physics, Chemistry): For Engineering, Physics research, Architecture.",
          "BiPC (Biology, Physics, Chemistry): For Medicine, Pharmacy, Agriculture, Biotech.",
          "CEC (Commerce, Economics, Civics): For Business, Finance, Chartered Accountancy (CA).",
          "HEC (History, Economics, Civics): For Arts, Law, Civil Services preparation."
        ]
      },
      {
        title: "Vocational Intermediate Courses",
        icon: "💼",
        desc: "2-year courses combining general academics with practical job preparation.",
        items: [
          "Specializations: Office Assistantship, Accountancy & Auditing, Agricultural Sciences, Home Science.",
          "Advantage: Offers immediate employability while keeping degree pathways open."
        ]
      },
      {
        title: "Fine Arts & Design Diplomas",
        icon: "🎨",
        desc: "Creative disciplines for visually gifted students.",
        items: [
          "Courses: Photography, Drawing & Painting, Commercial Art, Classical Music.",
          "Path: Leads to further studies in Bachelor of Fine Arts (BFA) or career entries in media."
        ]
      }
    ],
    jobs: [
      {
        title: "Indian Armed Forces (Soldier / Tradesman)",
        icon: "⚔️",
        desc: "Serve the nation through direct entry positions after 10th standard.",
        items: [
          "Roles: General Duty Soldier, Soldier Clerk, Tradesmen (Cook, Tailor, Barber).",
          "Selection: Physical Fitness Test (PFT), Medical Test, and Common Entrance Examination."
        ]
      },
      {
        title: "Indian Railways (RRC Group D)",
        icon: "🚂",
        desc: "Entry-level operational and technical support staff.",
        items: [
          "Roles: Track Maintainer, Assistant Pointsman, Helpers in mechanical/electrical branches.",
          "Eligibility: 10th Pass + ITI certification (highly preferred)."
        ]
      },
      {
        title: "Staff Selection Commission (SSC GD Constable)",
        icon: "🛡️",
        desc: "General Duty Constable positions in paramilitary forces.",
        items: [
          "Forces: BSF, CISF, CRPF, SSB, ITBP, AR, SSF.",
          "Process: Computer Based Exam, Physical Standards Test, and Medical Exam."
        ]
      },
      {
        title: "Postal Department (GDS)",
        icon: "📮",
        desc: "Gramin Dak Sevak roles in postal networks.",
        items: [
          "Roles: Branch Postmaster (BPM), Assistant Branch Postmaster (ABPM).",
          "Selection: Direct merit based on 10th Class GPA, no separate exam required."
        ]
      }
    ]
  },
  intermediate: {
    title: "After Intermediate (12th Standard)",
    subtitle: "Explore professional degrees, advanced certifications, and officer level careers",
    technical: [
      {
        title: "Engineering & Technology (B.Tech / B.E.)",
        icon: "💻",
        desc: "4-year professional degrees in specialized technology disciplines.",
        items: [
          "Branches: Computer Science (AI, ML, Cybersecurity), Electronics (ECE), Electrical (EEE), Civil, Mechanical, Biotechnology.",
          "Entrance Exams: JEE Main & Advanced, state exams (APEAPCET, TG EAPCET, KCET).",
          "Career paths: Software Engineer, Systems Architect, Hardware Specialist, R&D Researcher."
        ]
      },
      {
        title: "Medicine & Allied Sciences",
        icon: "🩺",
        desc: "Clinical and therapeutic degrees for biological sciences graduates.",
        items: [
          "MBBS (5.5 years): Medical Practitioner.",
          "BDS & Pharmacy: Dental sciences, B.Pharm (Pharmaceutical research).",
          "Allied Health: B.Sc Nursing, Physiotherapy (BPT), Veterinary Science (B.V.Sc).",
          "Entrance: National Eligibility cum Entrance Test (NEET)."
        ]
      },
      {
        title: "Computer Applications (BCA / B.Sc CS)",
        icon: "🖥️",
        desc: "3-year university degrees in software and application development.",
        items: [
          "Curriculum: Programming, Database Management, Web Technologies, Networking.",
          "Scope: System Analyst, Web Developer, Database Administrator, IT Consultant."
        ]
      }
    ],
    nonTechnical: [
      {
        title: "Chartered Accountancy (CA) / CS / CMA",
        icon: "📊",
        desc: "Elite professional certifications in finance, auditing, and corporate governance.",
        items: [
          "Levels: CA Foundation, Intermediate, and Final + Articleship training.",
          "Eligibility: Any intermediate stream, CEC/MEC candidates have a strong foundation.",
          "Salary & Status: Extremely high career growth, corporate advisory roles."
        ]
      },
      {
        title: "Management & Business (BBA / BMS)",
        icon: "📈",
        desc: "3-year leadership-focused undergraduate courses.",
        items: [
          "Specializations: Finance, Marketing, Human Resources, International Business.",
          "Top Institutes: IIMs (Integrated Program in Management - IPMAT), Central Universities."
        ]
      },
      {
        title: "Law (Integrated 5-Year BA LLB / BBA LLB)",
        icon: "⚖️",
        desc: "Direct entry into legal studies combining graduation and law.",
        items: [
          "Specializations: Corporate Law, Criminal Law, Cyber Law, Intellectual Property.",
          "Entrances: Common Law Admission Test (CLAT), State LAWCETs."
        ]
      },
      {
        title: "Humanities, Arts & Design",
        icon: "🎭",
        desc: "Degrees in creative industries, languages, and social sciences.",
        items: [
          "NIFT / NID: Fashion Design, Product Design, Graphic Design.",
          "Liberal Arts & Mass Communication: Journalism, Advertising, BA in Literature/Economics.",
          "Hotel Management (BHM): Hospitality, culinary arts, travel management."
        ]
      }
    ],
    jobs: [
      {
        title: "National Defence Academy (NDA Officer Entry)",
        icon: "🛩️",
        desc: "Prestigious officer cadet training for Army, Navy, and Air Force.",
        items: [
          "Selection: UPSC NDA written exam followed by SSB interview (5 days testing).",
          "Perks: Prestigious rank, fully funded B.Sc/B.Tech degree, premium lifestyle."
        ]
      },
      {
        title: "SSC CHSL (Combined Higher Secondary Level)",
        icon: "🏛️",
        desc: "Administrative staff positions in Government of India ministries.",
        items: [
          "Posts: Lower Divisional Clerk (LDC), Junior Secretariat Assistant (JSA), Data Entry Operators (DEO).",
          "Selection: 2-Tier computer examination testing Aptitude, English, and Typing."
        ]
      },
      {
        title: "Railway Recruitment Board (RRB NTPC Undergrad)",
        icon: "🎫",
        desc: "Station operational and administrative jobs.",
        items: [
          "Posts: Ticket Clerk, Trains Clerk, Junior Clerk cum Typist.",
          "Scope: High job security, excellent allowances, and internal promotion tracks."
        ]
      },
      {
        title: "State Police & Paramilitary Force (Constable)",
        icon: "🚓",
        desc: "Law enforcement personnel at the state/district level.",
        items: [
          "Roles: Civil Police, Armed Reserve Constables, Home Guards.",
          "Requirements: Physical standard verification, physical efficiency runs, and written test."
        ]
      }
    ]
  }
};

// ================= USER STATE & STORE =================
let currentUser = null;
let generatedOTP = null;
let pendingSignUpData = null;
let otpTimerInterval = null;

// Preseed Default Credentials if LocalStorage is empty
function preseedUsers() {
  let users = localStorage.getItem('career_users');
  if (!users) {
    const defaultUsers = [
      {
        username: "manikanta",
        password: "6301665803",
        email: "admin@guidance.org",
        country: "India",
        state: "Andhra Pradesh",
        district: "Chittoor",
        mandal: "Tirupati",
        village: "BVC Campus",
        isAdmin: true
      },
      {
        username: "student",
        password: "password123",
        email: "student@gmail.com",
        country: "India",
        state: "Telangana",
        district: "Hyderabad",
        mandal: "Ameerpet",
        village: "Yousufguda",
        isAdmin: false
      }
    ];
    localStorage.setItem('career_users', JSON.stringify(defaultUsers));
  } else {
    // Migration: ensure all existing users have the isAdmin flag
    try {
      let parsed = JSON.parse(users);
      let updated = false;
      parsed = parsed.map(u => {
        if (u.isAdmin === undefined) {
          u.isAdmin = (u.username.toLowerCase() === 'admin');
          updated = true;
        }
        return u;
      });
      if (updated) {
        localStorage.setItem('career_users', JSON.stringify(parsed));
      }
    } catch (e) {
      console.error("Migration error", e);
    }
  }
}

// ================= UTILITIES =================
function showToast(message, type = 'success') {
  const toast = document.getElementById('app-toast');
  toast.innerText = message;
  toast.className = `toast-msg show toast-${type}`;
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

function switchView(viewId) {
  // Navigation Guards / Route Protection
  if (viewId === 'view-admin-dashboard' && (!currentUser || !currentUser.isAdmin)) {
    showToast("Access Denied: Admin privileges required.", "error");
    switchView('view-auth');
    return;
  }
  
  if ((viewId === 'view-home' || viewId === 'view-details') && currentUser && currentUser.isAdmin) {
    switchView('view-admin-dashboard');
    return;
  }
  
  if ((viewId === 'view-home' || viewId === 'view-details') && !currentUser) {
    switchView('view-auth');
    return;
  }

  // Hide all views
  document.querySelectorAll('.view-section').forEach(view => {
    view.classList.remove('active');
  });
  
  // Show target view
  const target = document.getElementById(viewId);
  if (target) {
    target.classList.add('active');
    window.scrollTo(0, 0);
  }
}

// ================= AUTH MANAGEMENT =================
function handleAuthTabSwitch(activeTab) {
  const signInBtn = document.getElementById('tab-signin-btn');
  const signUpBtn = document.getElementById('tab-signup-btn');
  const signInForm = document.getElementById('form-signin');
  const signUpForm = document.getElementById('form-signup');

  if (activeTab === 'signin') {
    signInBtn.classList.add('active');
    signUpBtn.classList.remove('active');
    signInForm.classList.add('active');
    signUpForm.classList.remove('active');
  } else {
    signUpBtn.classList.add('active');
    signInBtn.classList.remove('active');
    signUpForm.classList.add('active');
    signInForm.classList.remove('active');
  }
}

// Sign In Action
function handleSignIn(e) {
  e.preventDefault();
  const usernameVal = document.getElementById('signin-username').value.trim();
  const passwordVal = document.getElementById('signin-password').value;

  const users = JSON.parse(localStorage.getItem('career_users') || '[]');
  const user = users.find(u => u.username.toLowerCase() === usernameVal.toLowerCase() && u.password === passwordVal);

  if (user) {
    currentUser = user;
    sessionStorage.setItem('current_career_user', JSON.stringify(user));
    setupLoggedInUI();
    showToast(`Welcome back, ${user.username}!`, 'success');
    if (user.isAdmin) {
      switchView('view-admin-dashboard');
      renderAdminDashboard();
    } else {
      switchView('view-home');
    }
    document.getElementById('form-signin').reset();
  } else {
    showToast("Invalid Username or Password!", "error");
  }
}

// Sign Up / Registration Action - Sends OTP code
function handleSignUp(e) {
  e.preventDefault();
  
  const username = document.getElementById('signup-username').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const password = document.getElementById('signup-password').value;
  
  // Validation
  const users = JSON.parse(localStorage.getItem('career_users') || '[]');
  const exists = users.some(u => u.username.toLowerCase() === username.toLowerCase());
  if (exists) {
    showToast("Username already exists. Please choose another one.", "error");
    return;
  }

  // Save fields temporarily
  pendingSignUpData = {
    username: username,
    password: password,
    email: email,
    country: document.getElementById('signup-country').value,
    state: document.getElementById('signup-state').value,
    district: document.getElementById('signup-district').value.trim(),
    mandal: document.getElementById('signup-mandal').value.trim(),
    village: document.getElementById('signup-village').value.trim(),
    isAdmin: false
  };

  // Generate 6 Digit Code
  generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();

  // Show simulated Notification
  triggerGmailNotification(generatedOTP);
  
  // Show Verification Modal
  openOTPModal(email);
}

// Gmail popup animation
function triggerGmailNotification(code) {
  const notif = document.getElementById('gmail-otp-notif');
  const codeDisplay = document.getElementById('gmail-otp-display');
  
  codeDisplay.innerText = code;
  
  setTimeout(() => {
    notif.classList.add('show');
  }, 800); // Small realistic delay
}

function dismissGmailNotification() {
  const notif = document.getElementById('gmail-otp-notif');
  notif.classList.remove('show');
}

// OTP Modal Open
function openOTPModal(email) {
  const modal = document.getElementById('modal-otp');
  document.getElementById('otp-target-email').innerText = email;
  modal.classList.add('active');

  // Focus on first input
  const inputs = modal.querySelectorAll('.otp-digit');
  inputs.forEach(input => input.value = '');
  inputs[0].focus();

  // Reset/Start Timer
  startOTPTimer();
}

function startOTPTimer() {
  let seconds = 60;
  const display = document.getElementById('otp-timer-seconds');
  display.innerText = seconds;

  if (otpTimerInterval) clearInterval(otpTimerInterval);

  otpTimerInterval = setInterval(() => {
    seconds--;
    display.innerText = seconds;
    if (seconds <= 0) {
      clearInterval(otpTimerInterval);
      showToast("OTP code expired. Please request signup again.", "error");
      closeOTPModal();
    }
  }, 1000);
}

function closeOTPModal() {
  const modal = document.getElementById('modal-otp');
  modal.classList.remove('active');
  clearInterval(otpTimerInterval);
  dismissGmailNotification();
}

// OTP digit input cursor forward-backward behavior
function setupOTPDigitsBehavior() {
  const digits = document.querySelectorAll('.otp-digit');
  digits.forEach((digit, index) => {
    digit.addEventListener('keyup', (e) => {
      if (e.key >= 0 && e.key <= 9) {
        digit.value = e.key; // ensure only single digit
        if (index < digits.length - 1) {
          digits[index + 1].focus();
        }
      } else if (e.key === 'Backspace') {
        if (index > 0) {
          digits[index - 1].focus();
        }
      }
    });
  });
}

// Complete verification
function verifyOTPSignUp() {
  const digits = document.querySelectorAll('.otp-digit');
  let enteredCode = '';
  digits.forEach(d => enteredCode += d.value);

  if (enteredCode.length < 6) {
    showToast("Please enter the full 6-digit OTP code", "error");
    return;
  }

  if (enteredCode === generatedOTP) {
    // Save user to LocalStorage database
    const users = JSON.parse(localStorage.getItem('career_users') || '[]');
    users.push(pendingSignUpData);
    localStorage.setItem('career_users', JSON.stringify(users));

    showToast("Email verified! Registration successful. Log in now.", "success");
    closeOTPModal();
    
    // Switch to SignIn tab
    handleAuthTabSwitch('signin');
    document.getElementById('form-signup').reset();
  } else {
    showToast("Incorrect OTP code. Please check your notification", "error");
  }
}

// ================= LOGGED IN DASHBOARD UI =================
function setupLoggedInUI() {
  if (!currentUser) return;

  const firstLetter = currentUser.username.charAt(0).toUpperCase();
  
  // Header names
  document.getElementById('avatar-initial').innerText = firstLetter;
  document.getElementById('user-display-name').innerText = currentUser.username;
  document.getElementById('detail-avatar-initial').innerText = firstLetter;
  document.getElementById('detail-user-display-name').innerText = currentUser.username;

  // Profile modal values
  document.getElementById('profile-large-avatar').innerText = firstLetter;
  document.getElementById('profile-name').innerText = currentUser.username;
  document.getElementById('profile-email-disp').innerText = currentUser.email;
  document.getElementById('profile-val-username').innerText = currentUser.username;
  document.getElementById('profile-val-country').innerText = currentUser.country;
  document.getElementById('profile-val-state').innerText = currentUser.state;
  document.getElementById('profile-val-district').innerText = currentUser.district;
  document.getElementById('profile-val-mandal').innerText = currentUser.mandal;
  document.getElementById('profile-val-village').innerText = currentUser.village;
}

function handleLogout() {
  currentUser = null;
  sessionStorage.removeItem('current_career_user');
  showToast("Logged out successfully", "success");
  closeProfileModal();
  switchView('view-auth');
}

// Open/Close profile modal
function openProfileModal() {
  document.getElementById('modal-profile').classList.add('active');
}

function closeProfileModal() {
  document.getElementById('modal-profile').classList.remove('active');
}

// Edit Profile Form Setup
function openEditProfileModal() {
  closeProfileModal();
  const modal = document.getElementById('modal-profile-edit');
  modal.classList.add('active');

  // Fill existing values
  document.getElementById('edit-email').value = currentUser.email;
  document.getElementById('edit-country').value = currentUser.country;
  document.getElementById('edit-state').value = currentUser.state;
  document.getElementById('edit-district').value = currentUser.district;
  document.getElementById('edit-mandal').value = currentUser.mandal;
  document.getElementById('edit-village').value = currentUser.village;
}

function closeEditProfileModal() {
  document.getElementById('modal-profile-edit').classList.remove('active');
}

function saveEditedProfile(e) {
  e.preventDefault();

  const users = JSON.parse(localStorage.getItem('career_users') || '[]');
  const index = users.findIndex(u => u.username.toLowerCase() === currentUser.username.toLowerCase());

  if (index !== -1) {
    currentUser.email = document.getElementById('edit-email').value.trim();
    currentUser.country = document.getElementById('edit-country').value.trim();
    currentUser.state = document.getElementById('edit-state').value.trim();
    currentUser.district = document.getElementById('edit-district').value.trim();
    currentUser.mandal = document.getElementById('edit-mandal').value.trim();
    currentUser.village = document.getElementById('edit-village').value.trim();

    users[index] = currentUser;
    localStorage.setItem('career_users', JSON.stringify(users));
    sessionStorage.setItem('current_career_user', JSON.stringify(currentUser));

    setupLoggedInUI();
    closeEditProfileModal();
    openProfileModal();
    showToast("Profile details updated successfully!", "success");
  } else {
    showToast("Error finding user profile details.", "error");
  }
}

// ================= DYNAMIC CAREER CONTENT RENDERING =================
let activePathwayKey = 'ssc'; // 'ssc' or 'intermediate'

function openPathwayDetails(pathwayKey) {
  activePathwayKey = pathwayKey;
  const data = CareerData[pathwayKey];

  if (!data) return;

  // Set titles
  document.getElementById('pathway-title').innerText = data.title;
  document.getElementById('pathway-subtitle').innerText = data.subtitle;

  // Render lists
  renderGridContent('grid-technical-content', data.technical, 'technical');
  renderGridContent('grid-nontechnical-content', data.nonTechnical, 'non-technical');
  renderGridContent('grid-jobs-content', data.jobs, 'jobs');

  // Make Technical tab default active
  switchPathwayTab('technical');
  
  // Transition View
  switchView('view-details');
}

function renderGridContent(gridId, cardList, type) {
  const container = document.getElementById(gridId);
  container.innerHTML = '';

  const cardStyleClass = type === 'jobs' ? 'jobs-card' : '';

  cardList.forEach(card => {
    const listItems = card.items.map(item => `<li>${item}</li>`).join('');
    
    const cardHTML = `
      <div class="info-card glass-panel ${cardStyleClass}">
        <div class="info-card-header">
          <div class="info-card-icon">${card.icon}</div>
          <h4>${card.title}</h4>
        </div>
        <p>${card.desc}</p>
        <ul class="info-card-list">
          ${listItems}
        </ul>
      </div>
    `;
    container.innerHTML += cardHTML;
  });
}

function switchPathwayTab(category) {
  const techTab = document.getElementById('tab-tech-btn');
  const nonTechTab = document.getElementById('tab-nontech-btn');
  const jobsTab = document.getElementById('tab-jobs-btn');

  const techSection = document.getElementById('content-tech');
  const nonTechSection = document.getElementById('content-nontech');
  const jobsSection = document.getElementById('content-jobs');

  // Reset active tabs
  [techTab, nonTechTab, jobsTab].forEach(btn => btn.classList.remove('active'));
  [techSection, nonTechSection, jobsSection].forEach(sec => sec.classList.remove('active'));

  if (category === 'technical') {
    techTab.classList.add('active');
    techSection.classList.add('active');
  } else if (category === 'non-technical') {
    nonTechTab.classList.add('active');
    nonTechSection.classList.add('active');
  } else if (category === 'jobs') {
    jobsTab.classList.add('active');
    jobsSection.classList.add('active');
  }
}

// ================= AUTO LOGIN SESSION CHECK =================
function checkSession() {
  const storedUser = sessionStorage.getItem('current_career_user');
  if (storedUser) {
    currentUser = JSON.parse(storedUser);
    setupLoggedInUI();
    if (currentUser.isAdmin) {
      switchView('view-admin-dashboard');
      renderAdminDashboard();
    } else {
      switchView('view-home');
    }
  } else {
    switchView('view-auth');
  }
}

// ================= ADMIN MANAGEMENT FUNCTIONS =================
function handleAdminSignIn(e) {
  e.preventDefault();
  const usernameVal = document.getElementById('admin-username').value.trim();
  const passwordVal = document.getElementById('admin-password').value;

  const users = JSON.parse(localStorage.getItem('career_users') || '[]');
  const user = users.find(u => u.username.toLowerCase() === usernameVal.toLowerCase() && u.password === passwordVal);

  if (user && user.isAdmin) {
    currentUser = user;
    sessionStorage.setItem('current_career_user', JSON.stringify(user));
    setupLoggedInUI();
    showToast("Access Granted. Welcome to Control Center.", "success");
    switchView('view-admin-dashboard');
    renderAdminDashboard();
    document.getElementById('form-admin-signin').reset();
  } else if (user && !user.isAdmin) {
    showToast("Access Denied: Account is not an administrator.", "error");
  } else {
    showToast("Invalid Admin credentials!", "error");
  }
}

function renderAdminDashboard() {
  const users = JSON.parse(localStorage.getItem('career_users') || '[]');
  
  // Compute stats
  const totalUsers = users.length;
  const uniqueLocations = new Set();
  let adminsCount = 0;
  
  users.forEach(u => {
    if (u.isAdmin) adminsCount++;
    if (u.mandal || u.village) {
      uniqueLocations.add(`${u.mandal || ''}_${u.village || ''}`);
    }
  });
  
  document.getElementById('stat-total-users').innerText = totalUsers;
  document.getElementById('stat-total-locations').innerText = uniqueLocations.size;
  document.getElementById('stat-total-admins').innerText = adminsCount;

  // Filter & Search values
  const searchQuery = document.getElementById('admin-search-input').value.toLowerCase().trim();
  const filterState = document.getElementById('admin-filter-state').value;
  
  const filteredUsers = users.filter(u => {
    const matchesSearch = 
      u.username.toLowerCase().includes(searchQuery) ||
      u.email.toLowerCase().includes(searchQuery) ||
      (u.village && u.village.toLowerCase().includes(searchQuery)) ||
      (u.district && u.district.toLowerCase().includes(searchQuery)) ||
      (u.mandal && u.mandal.toLowerCase().includes(searchQuery));
      
    const matchesState = !filterState || u.state === filterState;
    
    return matchesSearch && matchesState;
  });
  
  const tableBody = document.getElementById('users-table-body');
  const noUsersMsg = document.getElementById('no-users-msg');
  tableBody.innerHTML = '';
  
  if (filteredUsers.length === 0) {
    noUsersMsg.style.display = 'block';
  } else {
    noUsersMsg.style.display = 'none';
    filteredUsers.forEach(u => {
      const row = document.createElement('tr');
      const isSelf = u.username.toLowerCase() === currentUser.username.toLowerCase();
      
      const actionButtons = isSelf ? `
        <span style="font-size: 0.8rem; color: var(--text-muted); font-style: italic;">Logged In</span>
      ` : `
        <div class="action-btn-group">
          <button class="btn-action btn-action-edit" onclick="openAdminEditUserModal('${u.username}')" title="Edit User">✏️</button>
          <button class="btn-action btn-action-delete" onclick="deleteUserAccount('${u.username}')" title="Delete User">🗑️</button>
        </div>
      `;
      
      row.innerHTML = `
        <td><strong>${escapeHTML(u.username)}</strong></td>
        <td>${escapeHTML(u.email)}</td>
        <td>${escapeHTML(u.country || '')}</td>
        <td>${escapeHTML(u.state || '')}</td>
        <td>${escapeHTML(u.district || '')}</td>
        <td>${escapeHTML(u.mandal || '')}</td>
        <td>${escapeHTML(u.village || '')}</td>
        <td><span class="role-badge ${u.isAdmin ? 'admin' : 'student'}">${u.isAdmin ? 'Admin' : 'Student'}</span></td>
        <td>${actionButtons}</td>
      `;
      tableBody.appendChild(row);
    });
  }
}

function escapeHTML(str) {
  if (!str) return '';
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

function openAdminEditUserModal(username) {
  const users = JSON.parse(localStorage.getItem('career_users') || '[]');
  const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());
  
  if (!user) {
    showToast("User account not found!", "error");
    return;
  }
  
  document.getElementById('admin-edit-username-hidden').value = user.username;
  document.getElementById('admin-edit-username-display').value = user.username;
  document.getElementById('admin-edit-email').value = user.email;
  document.getElementById('admin-edit-country').value = user.country || '';
  document.getElementById('admin-edit-state').value = user.state || '';
  document.getElementById('admin-edit-district').value = user.district || '';
  document.getElementById('admin-edit-mandal').value = user.mandal || '';
  document.getElementById('admin-edit-village').value = user.village || '';
  
  document.getElementById('modal-admin-edit-user').classList.add('active');
}

function closeAdminEditUserModal() {
  document.getElementById('modal-admin-edit-user').classList.remove('active');
}

function saveAdminUserEdit(e) {
  e.preventDefault();
  const username = document.getElementById('admin-edit-username-hidden').value;
  
  const users = JSON.parse(localStorage.getItem('career_users') || '[]');
  const index = users.findIndex(u => u.username.toLowerCase() === username.toLowerCase());
  
  if (index !== -1) {
    users[index].email = document.getElementById('admin-edit-email').value.trim();
    users[index].country = document.getElementById('admin-edit-country').value.trim();
    users[index].state = document.getElementById('admin-edit-state').value.trim();
    users[index].district = document.getElementById('admin-edit-district').value.trim();
    users[index].mandal = document.getElementById('admin-edit-mandal').value.trim();
    users[index].village = document.getElementById('admin-edit-village').value.trim();
    
    localStorage.setItem('career_users', JSON.stringify(users));
    showToast(`Account for '${username}' updated successfully!`, "success");
    closeAdminEditUserModal();
    renderAdminDashboard();
  } else {
    showToast("Error updating profile details.", "error");
  }
}

function deleteUserAccount(username) {
  if (username.toLowerCase() === currentUser.username.toLowerCase()) {
    showToast("Cannot delete active admin session account!", "error");
    return;
  }
  
  const confirmDel = confirm(`Are you sure you want to delete user '${username}'?\nAll access privileges will be revoked immediately.`);
  if (confirmDel) {
    const users = JSON.parse(localStorage.getItem('career_users') || '[]');
    const updatedUsers = users.filter(u => u.username.toLowerCase() !== username.toLowerCase());
    
    localStorage.setItem('career_users', JSON.stringify(updatedUsers));
    showToast(`Account '${username}' deleted successfully.`, "success");
    renderAdminDashboard();
  }
}

// Bind to window to allow call from dynamically generated HTML table strings
window.openAdminEditUserModal = openAdminEditUserModal;
window.deleteUserAccount = deleteUserAccount;

// ================= DOM CONTENT LOADED EVENT =================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Database
  preseedUsers();

  // Check login state
  checkSession();

  // Auth Tab Toggles
  document.getElementById('tab-signin-btn').addEventListener('click', () => handleAuthTabSwitch('signin'));
  document.getElementById('tab-signup-btn').addEventListener('click', () => handleAuthTabSwitch('signup'));

  // Auth Form Submissions
  document.getElementById('form-signin').addEventListener('submit', handleSignIn);
  document.getElementById('form-signup').addEventListener('submit', handleSignUp);

  // OTP Modal Verify / Cancel / Inputs
  setupOTPDigitsBehavior();
  document.getElementById('otp-verify-submit').addEventListener('click', verifyOTPSignUp);
  document.getElementById('otp-cancel-btn').addEventListener('click', closeOTPModal);

  // Profile Modal Toggles
  document.getElementById('profile-trigger-btn').addEventListener('click', openProfileModal);
  document.getElementById('detail-profile-trigger-btn').addEventListener('click', openProfileModal);
  document.getElementById('profile-close-btn').addEventListener('click', closeProfileModal);
  document.getElementById('profile-logout-btn').addEventListener('click', handleLogout);
  
  // Profile Editing Toggles
  document.getElementById('profile-edit-btn').addEventListener('click', openEditProfileModal);
  document.getElementById('edit-profile-cancel').addEventListener('click', closeEditProfileModal);
  document.getElementById('form-edit-profile').addEventListener('submit', saveEditedProfile);

  // Dashboard Options Selection
  document.getElementById('card-ssc').addEventListener('click', () => openPathwayDetails('ssc'));
  document.getElementById('card-inter').addEventListener('click', () => openPathwayDetails('intermediate'));
  
  // Detail Views Back Button
  document.getElementById('detail-back-btn').addEventListener('click', () => switchView('view-home'));

  // Pathway Inner Tabs Buttons
  document.getElementById('tab-tech-btn').addEventListener('click', () => switchPathwayTab('technical'));
  document.getElementById('tab-nontech-btn').addEventListener('click', () => switchPathwayTab('non-technical'));
  document.getElementById('tab-jobs-btn').addEventListener('click', () => switchPathwayTab('jobs'));
  
  // Dismiss Gmail OTP Notification banner on click
  document.getElementById('gmail-otp-notif').addEventListener('click', dismissGmailNotification);

  // Admin Portal Toggles
  document.getElementById('link-admin-portal').addEventListener('click', (e) => {
    e.preventDefault();
    switchView('view-admin-login');
  });
  
  document.getElementById('link-student-portal').addEventListener('click', (e) => {
    e.preventDefault();
    switchView('view-auth');
  });

  // Admin Actions & Search Filters
  document.getElementById('form-admin-signin').addEventListener('submit', handleAdminSignIn);
  document.getElementById('admin-logout-btn').addEventListener('click', handleLogout);
  
  document.getElementById('admin-search-input').addEventListener('input', renderAdminDashboard);
  document.getElementById('admin-filter-state').addEventListener('change', renderAdminDashboard);
  
  // Admin User Edit Form Submissions
  document.getElementById('admin-edit-cancel').addEventListener('click', closeAdminEditUserModal);
  document.getElementById('form-admin-edit-user').addEventListener('submit', saveAdminUserEdit);
});
