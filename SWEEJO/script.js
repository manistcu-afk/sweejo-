/* ═══════════════════════════════════════════
   SWEEJO FITNESS CENTRE — Main Script
   ═══════════════════════════════════════════ */

'use strict';

// ── DATA ──────────────────────────────────────────────────────────────────
const DATA = {
  hero: {
    tagline: "UNISEX GYM | STRONG & FIT"
  },
  contact: {
    phone: "+91 83442 80240",
    address: "SWEEJO Fitness Centre, Main Street, Your City",
    hours: "Mon–Sat: 5:00 AM – 10:00 PM | Sunday: 6:00 AM – 8:00 PM"
  },
  memberships: [
    {
      icon: 'fas fa-seedling',
      name: 'Starter',
      price: '₹999',
      period: 'per month',
      featured: false,
      features: [
        'Access to Gym Floor',
        'Cardio Equipment',
        '2 Group Classes/Week',
        'Locker Access',
        'Basic Diet Tips'
      ]
    },
    {
      icon: 'fas fa-bolt',
      name: 'Elite',
      price: '₹1,799',
      period: 'per month',
      featured: true,
      features: [
        'Full Gym Access (All Time)',
        'Unlimited Group Classes',
        '4 Personal Training Sessions',
        'Diet & Nutrition Plan',
        'Locker + Towel Service',
        'Body Composition Analysis'
      ]
    },
    {
      icon: 'fas fa-crown',
      name: 'Premium',
      price: '₹2,999',
      period: 'per month',
      featured: false,
      features: [
        'All Elite Benefits',
        'Unlimited PT Sessions',
        'Priority Booking',
        'Dedicated Trainer',
        'Supplement Guidance',
        'Monthly Progress Report',
        'Bring a Guest (2x/month)'
      ]
    }
  ],
  facilities: [
    { icon: 'fas fa-dumbbell', title: 'Weight Training', desc: 'Full range of free weights, barbells, and machine-based resistance training for building strength and muscle.' },
    { icon: 'fas fa-running', title: 'Cardio Zone', desc: 'Treadmills, ellipticals, rowing machines, and bikes for effective fat-burning cardiovascular workouts.' },
    { icon: 'fas fa-pray', title: 'Yoga & Meditation', desc: 'Daily yoga sessions in a calm, dedicated studio to improve flexibility, balance and mental wellness.' },
    { icon: 'fas fa-music', title: 'Zumba & Aerobics', desc: 'High-energy group dance fitness classes that are fun, social and incredibly effective for weight loss.' },
    { icon: 'fas fa-fire-alt', title: 'CrossFit & HIIT', desc: 'Intense functional training programs designed for maximum calorie burn and athletic performance.' },
    { icon: 'fas fa-apple-alt', title: 'Diet Consultation', desc: 'Professional nutritionist available for customized meal plans and supplement guidance.' },
    { icon: 'fas fa-spa', title: 'Steam & Sauna', desc: 'Post-workout recovery with steam room and sauna facilities to relax muscles and boost recovery.' },
    { icon: 'fas fa-user-friends', title: 'Personal Training', desc: 'One-on-one sessions with certified trainers to accelerate results and ensure proper technique.' },
    { icon: 'fas fa-shield-alt', title: 'Women\'s Section', desc: 'Dedicated, private women-only section with all equipment and trained female instructors available.' }
  ],
  reviews: [
    { name: 'Anita Rao', goal: 'Weight Loss', rating: 5, text: 'Lost 12kg in 3 months! The trainers here are incredibly motivating and supportive. Best gym experience ever!', featured: true },
    { name: 'Karthik M.', goal: 'Muscle Gain', rating: 5, text: 'Gained 8kg of solid muscle in 4 months. The equipment is premium and the trainers know exactly what they\'re doing.', featured: true },
    { name: 'Priya S.', goal: 'Yoga', rating: 5, text: 'The yoga and zumba classes here are absolutely amazing. I feel refreshed every single session. Highly recommended!', featured: true },
    { name: 'Ravi Kumar', goal: 'CrossFit', rating: 4, text: 'Excellent CrossFit program and coaches. The HIIT sessions are tough but the results speak for themselves!', featured: true },
    { name: 'Deepa N.', goal: 'General Fitness', rating: 5, text: 'As a woman, I felt completely safe and welcome here. The ladies section is clean and well-equipped. Great gym!', featured: true },
    { name: 'Arjun P.', goal: 'Personal Training', rating: 5, text: 'My personal trainer is exceptional – customized my entire program and diet. 10kg down and feeling stronger than ever.', featured: true }
  ],
  trainers: [
    {
      id: 1,
      name: 'Raj Kumar',
      role: 'Head Trainer',
      specialty: 'Strength & Conditioning',
      experience: '8 Years',
      photo: '',
      bio: 'Certified strength coach with expertise in powerlifting, muscle building, and athletic performance. Raj has helped 200+ members achieve their fitness goals with personalized programs.'
    },
    {
      id: 2,
      name: 'Preethi S.',
      role: 'Yoga & Wellness Coach',
      specialty: 'Yoga & Zumba',
      experience: '6 Years',
      photo: '',
      bio: 'A certified yoga instructor and Zumba coach passionate about holistic fitness. Preethi brings positive energy and mindfulness to every class, helping members improve flexibility and mental wellness.'
    },
    {
      id: 3,
      name: 'Arjun Nair',
      role: 'CrossFit Coach',
      specialty: 'CrossFit & HIIT',
      experience: '5 Years',
      photo: '',
      bio: 'Elite CrossFit certified trainer specializing in high-intensity interval training and functional fitness. Arjun pushes members beyond limits with structured, result-driven programs.'
    },
    {
      id: 4,
      name: 'Divya Menon',
      role: 'Nutrition Coach',
      specialty: 'Diet & Nutrition',
      experience: '4 Years',
      photo: '',
      bio: 'Certified nutritionist and fitness coach who believes great physiques are built in the kitchen. Divya creates personalized meal plans that complement every member\'s training regime.'
    }
  ]
};

// ── STORAGE UTILS ─────────────────────────────────────────────────────────
function getStored(key, def) {
  try { return JSON.parse(localStorage.getItem(key)) || def; } catch { return def; }
}
function setStored(key, val) { localStorage.setItem(key, JSON.stringify(val)); }

// ── NAVBAR ────────────────────────────────────────────────────────────────
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    const btt = document.getElementById('backToTop');
    if (btt) btt.classList.toggle('show', window.scrollY > 400);
  });
}

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.addEventListener('click', () => { navLinks.classList.remove('open'); hamburger.classList.remove('active'); });
  });
}

// Active nav on scroll
const pageSections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let scrollY = window.scrollY + 100;
  pageSections.forEach(s => {
    if (scrollY >= s.offsetTop && scrollY < s.offsetTop + s.offsetHeight) {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${s.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { passive: true });

const btt = document.getElementById('backToTop');
if (btt) btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── TYPING EFFECT (HERO TAGLINE) ──────────────────────────────────────────
function startTypingEffect(elementId, text, speed = 80) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.textContent = '';
  let i = 0;
  el.style.borderRight = '2px solid var(--gold)';
  const timer = setInterval(() => {
    if (i < text.length) {
      el.textContent += text[i];
      i++;
    } else {
      clearInterval(timer);
      // Blinking cursor
      let show = true;
      setInterval(() => {
        el.style.borderRight = show ? '2px solid var(--gold)' : '2px solid transparent';
        show = !show;
      }, 600);
    }
  }, speed);
}

// ── AOS ───────────────────────────────────────────────────────────────────
function initAOS() {
  const els = document.querySelectorAll('[data-aos]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('aos-animate'); });
  }, { threshold: 0.12 });
  els.forEach(el => {
    const delay = el.dataset.aosDelay;
    if (delay) el.style.transitionDelay = delay + 'ms';
    obs.observe(el);
  });
}

// ── RENDER MEMBERSHIPS ────────────────────────────────────────────────────
function renderMemberships() {
  const grid = document.getElementById('membershipGrid');
  if (!grid) return;
  const plans = getStored('sweejo_memberships', DATA.memberships);
  grid.innerHTML = plans.map((p, i) => `
    <div class="membership-card ${p.featured ? 'featured' : ''}" data-aos="fade-up" data-aos-delay="${i * 120}">
      <div class="plan-icon"><i class="${p.icon}"></i></div>
      <div class="plan-name">${p.name}</div>
      <div class="plan-price">${p.price}<span>/mo</span></div>
      <ul class="plan-features">
        ${p.features.map(f => `<li><i class="fas fa-check"></i>${f}</li>`).join('')}
      </ul>
      <a href="appointment.html" class="btn ${p.featured ? 'btn-primary' : 'btn-outline'} btn-full">
        <i class="fas fa-bolt"></i> Get Started
      </a>
    </div>`).join('');
  initAOS();
}

// ── RENDER FACILITIES ─────────────────────────────────────────────────────
function renderFacilities() {
  const grid = document.getElementById('facilitiesGrid');
  if (!grid) return;
  const facilities = getStored('sweejo_facilities', DATA.facilities);
  grid.innerHTML = facilities.map((f, i) => `
    <div class="service-card" data-aos="fade-up" data-aos-delay="${(i % 3) * 100}">
      <div class="service-icon"><i class="${f.icon}"></i></div>
      <h3>${f.title}</h3>
      <p>${f.desc}</p>
    </div>`).join('');
  initAOS();
}

// ── RENDER REVIEWS ────────────────────────────────────────────────────────
function renderReviews() {
  const grid = document.getElementById('reviewsGrid');
  if (!grid) return;
  const reviews = getStored('sweejo_reviews', DATA.reviews);
  const featured = reviews.filter(r => r.featured !== false);
  grid.innerHTML = featured.map(r => `
    <div class="review-card" data-aos="fade-up">
      <div class="review-stars">${'<i class="fas fa-star"></i>'.repeat(r.rating)}${'<i class="far fa-star"></i>'.repeat(5 - r.rating)}</div>
      <p class="review-text">"${r.text}"</p>
      <div class="review-author">
        <div class="review-avatar">${r.name.charAt(0)}</div>
        <div>
          <div class="review-name">${r.name}</div>
          <div class="review-meta"><i class="fas fa-dumbbell" style="color:var(--gold);font-size:.7rem;margin-right:4px"></i>${r.goal || 'Member'}</div>
        </div>
      </div>
    </div>`).join('');
  initAOS();
}

// ── RENDER TRAINERS ───────────────────────────────────────────────────────
function renderTrainers() {
  const grid = document.getElementById('trainersGrid');
  if (!grid) return;
  const trainers = getStored('sweejo_trainers', DATA.trainers);
  if (!trainers || !trainers.length) {
    grid.innerHTML = `<div class="trainers-empty"><i class="fas fa-user-slash"></i>No trainers added yet. Admin can add trainers from the dashboard.</div>`;
    return;
  }
  grid.innerHTML = trainers.map((t, i) => `
    <div class="trainer-card" data-aos="fade-up" data-aos-delay="${i * 100}">
      <div class="trainer-photo-wrap">
        ${t.photo
          ? `<img src="${t.photo}" alt="${t.name}" class="trainer-photo" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" /><div class="trainer-photo-placeholder" style="display:none"><i class="fas fa-user-circle"></i></div>`
          : `<div class="trainer-photo-placeholder"><i class="fas fa-user-circle"></i></div>`
        }
        <span class="trainer-specialty-badge">${t.specialty || t.role}</span>
      </div>
      <div class="trainer-info">
        <div class="trainer-name">${t.name}</div>
        <div class="trainer-role">${t.role}</div>
        ${t.experience ? `<div class="trainer-exp"><i class="fas fa-award"></i>${t.experience} Experience</div>` : ''}
        <p class="trainer-bio">${t.bio}</p>
      </div>
      <a href="appointment.html" class="trainer-book-btn">
        <i class="fas fa-calendar-check"></i> Book a Session
      </a>
    </div>`).join('');
  initAOS();
}

// ── RENDER SCHEDULE ───────────────────────────────────────────────────────
const CAT_COLORS = {
  yoga:      'background:rgba(139,92,246,.2);color:#a78bfa',
  strength:  'background:rgba(248,113,113,.18);color:#f87171',
  cardio:    'background:rgba(59,130,246,.2);color:#60a5fa',
  hiit:      'background:rgba(251,146,60,.2);color:#fb923c',
  zumba:     'background:rgba(236,72,153,.18);color:#f472b6',
  crossfit:  'background:rgba(201,168,76,.2);color:#f0c040',
  nutrition: 'background:rgba(52,211,153,.18);color:#34d399',
  general:   'background:rgba(255,255,255,.08);color:rgba(255,255,255,.7)'
};

const DEFAULT_SCHEDULE_DATA = [
  { day:'Monday',    time:'6:00 AM – 7:00 AM',  class:'Morning Yoga',      trainer:'Preethi S.', duration:'60 min', category:'Yoga' },
  { day:'Monday',    time:'7:00 PM – 8:00 PM',  class:'HIIT Training',     trainer:'Arjun Nair', duration:'60 min', category:'HIIT' },
  { day:'Tuesday',   time:'6:00 AM – 7:00 AM',  class:'Strength Training', trainer:'Raj Kumar',  duration:'60 min', category:'Strength' },
  { day:'Tuesday',   time:'7:00 PM – 8:00 PM',  class:'Zumba',             trainer:'Preethi S.', duration:'60 min', category:'Zumba' },
  { day:'Wednesday', time:'6:00 AM – 7:00 AM',  class:'CrossFit',          trainer:'Arjun Nair', duration:'60 min', category:'CrossFit' },
  { day:'Wednesday', time:'7:00 PM – 8:00 PM',  class:'Personal Training', trainer:'Raj Kumar',  duration:'60 min', category:'Strength' },
  { day:'Thursday',  time:'6:00 AM – 7:00 AM',  class:'Morning Yoga',      trainer:'Preethi S.', duration:'60 min', category:'Yoga' },
  { day:'Thursday',  time:'7:00 PM – 8:00 PM',  class:'Diet Consultation', trainer:'Divya Menon',duration:'45 min', category:'Nutrition' },
  { day:'Friday',    time:'6:00 AM – 7:00 AM',  class:'HIIT Training',     trainer:'Arjun Nair', duration:'60 min', category:'HIIT' },
  { day:'Friday',    time:'7:00 PM – 8:00 PM',  class:'Zumba',             trainer:'Preethi S.', duration:'60 min', category:'Zumba' },
  { day:'Saturday',  time:'7:00 AM – 9:00 AM',  class:'Full Body Workout', trainer:'Raj Kumar',  duration:'120 min',category:'Strength' },
  { day:'Saturday',  time:'5:00 PM – 6:00 PM',  class:'Meditation & Yoga', trainer:'Preethi S.', duration:'60 min', category:'Yoga' }
];

let activeScheduleDay = 'All';

function renderSchedule() {
  const tabsEl  = document.getElementById('scheduleTabs');
  const gridEl  = document.getElementById('scheduleGrid');
  if (!tabsEl || !gridEl) return;

  const schedule = getStored('sweejo_schedule', DEFAULT_SCHEDULE_DATA);
  const days = ['All', ...new Set(schedule.map(s => s.day))];

  // Render tabs
  tabsEl.innerHTML = days.map(d => `
    <button class="schedule-tab${d === activeScheduleDay ? ' active' : ''}" data-day="${d}">${d}</button>
  `).join('');

  tabsEl.querySelectorAll('.schedule-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      activeScheduleDay = btn.dataset.day;
      renderSchedule();
    });
  });

  // Filter
  const filtered = activeScheduleDay === 'All' ? schedule : schedule.filter(s => s.day === activeScheduleDay);

  if (!filtered.length) {
    gridEl.innerHTML = '<div class="schedule-empty">No classes scheduled for this day.</div>';
    return;
  }

  gridEl.innerHTML = filtered.map((s, i) => {
    const cat = (s.category || 'general').toLowerCase();
    const style = CAT_COLORS[cat] || CAT_COLORS.general;
    return `
    <div class="schedule-card" data-aos="fade-up" data-aos-delay="${(i % 3) * 80}">
      <div class="schedule-card-time"><i class="fas fa-clock"></i>${s.time}</div>
      <div class="schedule-card-class">${s.class}</div>
      ${s.trainer ? `<div class="schedule-card-trainer"><i class="fas fa-user-tie"></i>${s.trainer}</div>` : ''}
      <div class="schedule-card-meta">
        <span class="schedule-cat-badge" style="${style}">${s.category || 'General'}</span>
        ${s.duration ? `<span class="schedule-duration"><i class="fas fa-stopwatch"></i>${s.duration}</span>` : ''}
      </div>
    </div>`;
  }).join('');
  initAOS();
}

// ── SUCCESS POPUP HELPER ──────────────────────────────────────────────────
function showSuccess(msg) {
  const popup = document.getElementById('successPopup');
  if (!popup) return;
  const msgEl = document.getElementById('successMsg');
  if (msgEl) msgEl.textContent = msg;
  popup.classList.add('show');
  setTimeout(() => popup.classList.remove('show'), 4000);
}

// ── INIT ──────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderMemberships();
  renderFacilities();
  renderTrainers();
  renderSchedule();
  renderReviews();
  initAOS();

  // Hero tagline typing effect — delayed after hero animation
  const cfg = getStored('sweejo_data', DATA);
  const taglineText = (cfg.hero && cfg.hero.tagline) ? cfg.hero.tagline : DATA.hero.tagline;
  setTimeout(() => startTypingEffect('heroTagline', taglineText, 65), 900);

  // Contact info
  const contactData = (cfg.contact) ? cfg.contact : DATA.contact;
  const fp = document.getElementById('footerPhone');
  const fa = document.getElementById('footerAddress');
  if (fp) fp.textContent = contactData.phone;
  if (fa) fa.textContent = contactData.address;

  // Trigger AOS for above-fold elements
  setTimeout(() => {
    document.querySelectorAll('[data-aos]').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) el.classList.add('aos-animate');
    });
  }, 200);

  // ── ADMIN PASSWORD MODAL ──────────────────────────────────────────────
  const ADMIN_PASSWORD = 'sweejo2025'; // Must match admin.js ADMIN_PASS

  const adminBtn    = document.getElementById('adminLink');
  const adminModal  = document.getElementById('adminModal');
  const adminPass   = document.getElementById('adminModalPass');
  const adminErr    = document.getElementById('adminModalErr');
  const adminSubmit = document.getElementById('adminModalSubmit');
  const adminCancel = document.getElementById('adminModalCancel');
  const adminEye    = document.getElementById('adminModalEye');
  const adminEyeIco = document.getElementById('adminModalEyeIcon');

  function openAdminModal() {
    adminModal.classList.add('open');
    adminPass.value = '';
    adminErr.classList.remove('show');
    setTimeout(() => adminPass.focus(), 100);
  }

  function closeAdminModal() {
    adminModal.classList.remove('open');
    adminPass.value = '';
    adminErr.classList.remove('show');
  }

  function attemptAdminLogin() {
    if (adminPass.value === ADMIN_PASSWORD) {
      // Store auth so admin.html doesn't ask again
      sessionStorage.setItem('sweejo_admin', '1');
      closeAdminModal();
      window.location.href = 'admin.html';
    } else {
      adminErr.classList.remove('show');
      // Force reflow to re-trigger shake animation
      void adminErr.offsetWidth;
      adminErr.classList.add('show');
      adminPass.value = '';
      adminPass.focus();
      setTimeout(() => adminErr.classList.remove('show'), 3500);
    }
  }

  if (adminBtn)    adminBtn.addEventListener('click', openAdminModal);
  if (adminCancel) adminCancel.addEventListener('click', closeAdminModal);
  if (adminSubmit) adminSubmit.addEventListener('click', attemptAdminLogin);

  // Submit on Enter
  if (adminPass) {
    adminPass.addEventListener('keydown', e => {
      if (e.key === 'Enter') attemptAdminLogin();
      if (e.key === 'Escape') closeAdminModal();
    });
  }

  // Close on backdrop click
  if (adminModal) {
    adminModal.addEventListener('click', e => {
      if (e.target === adminModal) closeAdminModal();
    });
  }

  // Toggle show/hide password
  if (adminEye) {
    adminEye.addEventListener('click', () => {
      const isPass = adminPass.type === 'password';
      adminPass.type = isPass ? 'text' : 'password';
      adminEyeIco.className = isPass ? 'fas fa-eye-slash' : 'fas fa-eye';
    });
  }
});

