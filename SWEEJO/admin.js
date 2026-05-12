/* ═══════════════════════════════════════════
   Admin Script — SWEEJO FITNESS CENTRE
   ═══════════════════════════════════════════ */

'use strict';

const ADMIN_USER = 'admin';
const ADMIN_PASS = 'sweejo2026';

// ── DEFAULT DATA ────────────────────────────────────────────────────────
const DEFAULT_MEMBERSHIPS = [
  { icon: 'fas fa-seedling', name: 'Starter', price: '₹999', period: 'per month', featured: false, features: ['Access to Gym Floor', 'Cardio Equipment', '2 Group Classes/Week', 'Locker Access', 'Basic Diet Tips'] },
  { icon: 'fas fa-bolt', name: 'Elite', price: '₹1,799', period: 'per month', featured: true, features: ['Full Gym Access (All Time)', 'Unlimited Group Classes', '4 Personal Training Sessions', 'Diet & Nutrition Plan', 'Locker + Towel Service', 'Body Composition Analysis'] },
  { icon: 'fas fa-crown', name: 'Premium', price: '₹2,999', period: 'per month', featured: false, features: ['All Elite Benefits', 'Unlimited PT Sessions', 'Priority Booking', 'Dedicated Trainer', 'Supplement Guidance', 'Monthly Progress Report', 'Bring a Guest (2x/month)'] }
];

const DEFAULT_FACILITIES = [
  { icon: 'fas fa-dumbbell', title: 'Weight Training', desc: 'Full range of free weights, barbells, and machine-based resistance training.' },
  { icon: 'fas fa-running', title: 'Cardio Zone', desc: 'Treadmills, ellipticals, rowing machines, and bikes for cardiovascular workouts.' },
  { icon: 'fas fa-pray', title: 'Yoga & Meditation', desc: 'Daily yoga sessions in a calm, dedicated studio for flexibility and wellness.' },
  { icon: 'fas fa-music', title: 'Zumba & Aerobics', desc: 'High-energy group dance fitness classes fun and effective for weight loss.' },
  { icon: 'fas fa-fire-alt', title: 'CrossFit & HIIT', desc: 'Intense functional training programs for maximum calorie burn and performance.' },
  { icon: 'fas fa-apple-alt', title: 'Diet Consultation', desc: 'Professional nutritionist for customized meal plans and supplement guidance.' },
  { icon: 'fas fa-spa', title: 'Steam & Sauna', desc: 'Post-workout recovery facilities to relax muscles and boost recovery.' },
  { icon: 'fas fa-user-friends', title: 'Personal Training', desc: 'One-on-one sessions with certified trainers to accelerate results.' },
  { icon: 'fas fa-shield-alt', title: "Women's Section", desc: 'Dedicated, private women-only section with all equipment and female instructors.' }
];

const DEFAULT_REVIEWS = [
  { id: 1, name: 'Anita Rao', goal: 'Weight Loss', rating: 5, text: 'Lost 12kg in 3 months! The trainers here are incredibly motivating and supportive.', featured: true },
  { id: 2, name: 'Karthik M.', goal: 'Muscle Gain', rating: 5, text: 'Gained 8kg of solid muscle in 4 months. Premium equipment and excellent trainers.', featured: true },
  { id: 3, name: 'Priya S.', goal: 'Yoga', rating: 5, text: 'The yoga and zumba classes here are absolutely amazing. Highly recommended!', featured: true }
];

const DEFAULT_CONTACT = {
  phone: '+91 83442 80240',
  address: 'SWEEJO Fitness Centre, Main Street, Your City',
  hours: 'Mon–Sat: 5:00 AM – 10:00 PM | Sunday: 6:00 AM – 8:00 PM',
  tagline: 'UNISEX GYM | STRONG & FIT'
};

// ── UTILS ────────────────────────────────────────────────────────────────
function get(key, def) { try { return JSON.parse(localStorage.getItem(key)) || def; } catch { return def; } }
function set(key, val) { localStorage.setItem(key, JSON.stringify(val)); }

// ── LOGIN ────────────────────────────────────────────────────────────────
const loginScreen = document.getElementById('loginScreen');
const loginForm = document.getElementById('loginForm');
const loginErr = document.getElementById('loginErr');
const adminMain = document.getElementById('adminMain');
const adminSidebar = document.getElementById('adminSidebar');

function checkAuth() {
  if (sessionStorage.getItem('sweejo_admin') === '1') {
    loginScreen.style.display = 'none';
  } else {
    adminMain.style.display = 'none';
    adminSidebar.style.display = 'none';
  }
}

loginForm.addEventListener('submit', e => {
  e.preventDefault();
  const u = document.getElementById('adminUser').value;
  const p = document.getElementById('adminPass').value;
  if (u === ADMIN_USER && p === ADMIN_PASS) {
    sessionStorage.setItem('sweejo_admin', '1');
    loginScreen.style.display = 'none';
    adminMain.style.display = '';
    adminSidebar.style.display = '';
    refreshAll();
  } else {
    loginErr.style.display = 'block';
    setTimeout(() => loginErr.style.display = 'none', 3000);
  }
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  sessionStorage.removeItem('sweejo_admin');
  location.reload();
});

// ── NAVIGATION ────────────────────────────────────────────────────────────
document.querySelectorAll('.sidebar-nav a[data-panel]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const panel = link.dataset.panel;
    document.querySelectorAll('.sidebar-nav a').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
    document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('panel-' + panel).classList.add('active');
    document.getElementById('panelTitle').textContent = link.textContent.trim();
    refreshAll();
  });
});

// ── DASHBOARD ────────────────────────────────────────────────────────────
function refreshDashboard() {
  const appts = get('sweejo_appointments', []);
  const reviews = get('sweejo_reviews', DEFAULT_REVIEWS);
  const memberships = get('sweejo_memberships', DEFAULT_MEMBERSHIPS);
  const facilities = get('sweejo_facilities', DEFAULT_FACILITIES);
  document.getElementById('statAppts').textContent = appts.length;
  document.getElementById('statReviews').textContent = reviews.length;
  document.getElementById('statMemberships').textContent = memberships.length;
  document.getElementById('statFacilities').textContent = facilities.length;

  const tbody = document.getElementById('dashApptTable');
  if (!appts.length) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--grey);padding:32px">No appointments yet.</td></tr>';
    return;
  }
  tbody.innerHTML = appts.slice(-5).reverse().map(a => `
    <tr>
      <td>${a.name}</td><td>${a.phone}</td><td>${a.date}</td>
      <td>${a.time || '—'}</td><td>${a.type || '—'}</td>
      <td><span class="badge ${a.status === 'Confirmed' ? 'badge-green' : a.status === 'Cancelled' ? 'badge-red' : a.status === 'Completed' ? 'badge-gold' : 'badge-yellow'}">${a.status}</span></td>
    </tr>`).join('');
}

// ── APPOINTMENTS ──────────────────────────────────────────────────────────
function refreshAppointments() {
  const appts = get('sweejo_appointments', []);
  const tbody = document.getElementById('apptTableBody');
  if (!appts.length) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:var(--grey);padding:32px">No appointments yet.</td></tr>';
    return;
  }
  tbody.innerHTML = appts.map((a, i) => `
    <tr>
      <td>${a.name}</td><td>${a.phone}</td><td>${a.date}</td>
      <td>${a.time || '—'}</td><td>${a.type || '—'}</td>
      <td style="max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${a.message || '—'}</td>
      <td>
        <select class="appt-status-sel" data-idx="${i}" style="background:var(--card);border:1px solid var(--border);border-radius:6px;padding:4px 8px;color:#fff;font-family:var(--font);font-size:.8rem;outline:none">
          <option ${a.status === 'Pending' ? 'selected' : ''}>Pending</option>
          <option ${a.status === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
          <option ${a.status === 'Completed' ? 'selected' : ''}>Completed</option>
          <option ${a.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
        </select>
      </td>
      <td><button class="tbl-action del" onclick="deleteAppt(${i})" title="Delete"><i class="fas fa-trash"></i></button></td>
    </tr>`).join('');

  document.querySelectorAll('.appt-status-sel').forEach(sel => {
    sel.addEventListener('change', () => {
      const appts2 = get('sweejo_appointments', []);
      appts2[+sel.dataset.idx].status = sel.value;
      set('sweejo_appointments', appts2);
      refreshDashboard();
    });
  });
}

window.deleteAppt = function (i) {
  if (!confirm('Delete this appointment?')) return;
  const appts = get('sweejo_appointments', []);
  appts.splice(i, 1);
  set('sweejo_appointments', appts);
  refreshAppointments(); refreshDashboard();
};

document.getElementById('exportAppts').addEventListener('click', () => {
  const appts = get('sweejo_appointments', []);
  if (!appts.length) { alert('No appointments to export.'); return; }
  const header = 'Name,Phone,Date,Time,Type,Message,Status';
  const rows = appts.map(a => `"${a.name}","${a.phone}","${a.date}","${a.time || ''}","${a.type || ''}","${a.message || ''}","${a.status}"`);
  const csv = [header, ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'sweejo_appointments.csv'; a.click();
});

// ── REVIEWS ───────────────────────────────────────────────────────────────
function refreshReviews() {
  const reviews = get('sweejo_reviews', DEFAULT_REVIEWS);
  document.getElementById('reviewsTableBody').innerHTML = reviews.map((r, i) => `
    <tr>
      <td>${r.name}</td><td>${r.goal || '—'}</td>
      <td style="color:#f0c040">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</td>
      <td style="max-width:220px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${r.text}</td>
      <td>
        <button class="tbl-action feature" onclick="toggleFeature(${i})" title="${r.featured ? 'Unfeature' : 'Feature'}">
          <i class="fas fa-${r.featured ? 'star' : 'star-half-alt'}"></i>
        </button>
      </td>
      <td><button class="tbl-action del" onclick="deleteReview(${i})" title="Delete"><i class="fas fa-trash"></i></button></td>
    </tr>`).join('');
}

window.toggleFeature = function (i) {
  const reviews = get('sweejo_reviews', DEFAULT_REVIEWS);
  reviews[i].featured = !reviews[i].featured;
  set('sweejo_reviews', reviews);
  refreshReviews();
};

window.deleteReview = function (i) {
  if (!confirm('Delete this review?')) return;
  const reviews = get('sweejo_reviews', DEFAULT_REVIEWS);
  reviews.splice(i, 1);
  set('sweejo_reviews', reviews);
  refreshReviews(); refreshDashboard();
};

// ── MEMBERSHIPS ───────────────────────────────────────────────────────────
function refreshMemberships() {
  const plans = get('sweejo_memberships', DEFAULT_MEMBERSHIPS);
  document.getElementById('membershipsAdminGrid').innerHTML = plans.map((p, i) => `
    <div class="mgmt-card">
      <div class="card-actions">
        <button class="tbl-action" onclick="editMembership(${i})" title="Edit"><i class="fas fa-pen"></i></button>
        <button class="tbl-action del" onclick="deleteMembership(${i})" title="Delete"><i class="fas fa-trash"></i></button>
      </div>
      ${p.featured ? '<div class="plan-badge">POPULAR</div>' : ''}
      <div class="card-icon"><i class="${p.icon}"></i></div>
      <h4>${p.name}</h4>
      <div style="color:var(--gold);font-weight:800;font-size:1.2rem;margin-bottom:8px">${p.price}</div>
      <p>${p.features.slice(0, 3).join(' · ')}</p>
    </div>`).join('');
}

window.editMembership = function (i) {
  const plans = get('sweejo_memberships', DEFAULT_MEMBERSHIPS);
  const p = plans[i];
  document.getElementById('membershipModalTitle').textContent = 'Edit Plan';
  document.getElementById('membershipEditIdx').value = i;
  document.getElementById('mIcon').value = p.icon;
  document.getElementById('mName').value = p.name;
  document.getElementById('mPrice').value = p.price;
  document.getElementById('mPeriod').value = p.period;
  document.getElementById('mFeatured').value = String(p.featured);
  document.getElementById('mFeatures').value = p.features.join('\n');
  document.getElementById('membershipModal').classList.add('open');
};

window.deleteMembership = function (i) {
  if (!confirm('Delete this plan?')) return;
  const plans = get('sweejo_memberships', DEFAULT_MEMBERSHIPS);
  plans.splice(i, 1); set('sweejo_memberships', plans);
  refreshMemberships();
};

document.getElementById('addMembershipBtn').addEventListener('click', () => {
  document.getElementById('membershipModalTitle').textContent = 'Add Plan';
  document.getElementById('membershipEditIdx').value = -1;
  ['mIcon', 'mName', 'mPrice', 'mPeriod', 'mFeatures'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('mFeatured').value = 'false';
  document.getElementById('membershipModal').classList.add('open');
});

document.getElementById('closeMembershipModal').addEventListener('click', () => document.getElementById('membershipModal').classList.remove('open'));

document.getElementById('saveMembershipBtn').addEventListener('click', () => {
  const name = document.getElementById('mName').value.trim();
  if (!name) { alert('Plan name is required.'); return; }
  const plans = get('sweejo_memberships', DEFAULT_MEMBERSHIPS);
  const idx = +document.getElementById('membershipEditIdx').value;
  const newPlan = {
    icon: document.getElementById('mIcon').value.trim() || 'fas fa-bolt',
    name,
    price: document.getElementById('mPrice').value.trim(),
    period: document.getElementById('mPeriod').value.trim() || 'per month',
    featured: document.getElementById('mFeatured').value === 'true',
    features: document.getElementById('mFeatures').value.split('\n').map(f => f.trim()).filter(Boolean)
  };
  if (idx === -1) plans.push(newPlan); else plans[idx] = newPlan;
  set('sweejo_memberships', plans);
  document.getElementById('membershipModal').classList.remove('open');
  refreshMemberships(); refreshDashboard();
});

// ── FACILITIES ────────────────────────────────────────────────────────────
function refreshFacilities() {
  const facilities = get('sweejo_facilities', DEFAULT_FACILITIES);
  document.getElementById('facilitiesAdminGrid').innerHTML = facilities.map((f, i) => `
    <div class="mgmt-card">
      <div class="card-actions">
        <button class="tbl-action" onclick="editFacility(${i})" title="Edit"><i class="fas fa-pen"></i></button>
        <button class="tbl-action del" onclick="deleteFacility(${i})" title="Delete"><i class="fas fa-trash"></i></button>
      </div>
      <div class="card-icon"><i class="${f.icon}"></i></div>
      <h4>${f.title}</h4>
      <p>${f.desc}</p>
    </div>`).join('');
}

window.editFacility = function (i) {
  const facilities = get('sweejo_facilities', DEFAULT_FACILITIES);
  const f = facilities[i];
  document.getElementById('facilityModalTitle').textContent = 'Edit Facility';
  document.getElementById('facilityEditIdx').value = i;
  document.getElementById('fIcon').value = f.icon;
  document.getElementById('fTitle').value = f.title;
  document.getElementById('fDesc').value = f.desc;
  document.getElementById('facilityModal').classList.add('open');
};

window.deleteFacility = function (i) {
  if (!confirm('Delete this facility?')) return;
  const facilities = get('sweejo_facilities', DEFAULT_FACILITIES);
  facilities.splice(i, 1); set('sweejo_facilities', facilities);
  refreshFacilities(); refreshDashboard();
};

document.getElementById('addFacilityBtn').addEventListener('click', () => {
  document.getElementById('facilityModalTitle').textContent = 'Add Facility';
  document.getElementById('facilityEditIdx').value = -1;
  ['fIcon', 'fTitle', 'fDesc'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('facilityModal').classList.add('open');
});

document.getElementById('closeFacilityModal').addEventListener('click', () => document.getElementById('facilityModal').classList.remove('open'));

document.getElementById('saveFacilityBtn').addEventListener('click', () => {
  const title = document.getElementById('fTitle').value.trim();
  if (!title) { alert('Title is required.'); return; }
  const facilities = get('sweejo_facilities', DEFAULT_FACILITIES);
  const idx = +document.getElementById('facilityEditIdx').value;
  const newFac = {
    icon: document.getElementById('fIcon').value.trim() || 'fas fa-dumbbell',
    title,
    desc: document.getElementById('fDesc').value.trim()
  };
  if (idx === -1) facilities.push(newFac); else facilities[idx] = newFac;
  set('sweejo_facilities', facilities);
  document.getElementById('facilityModal').classList.remove('open');
  refreshFacilities(); refreshDashboard();
});

// ── CONTACT INFO ──────────────────────────────────────────────────────────
function refreshContact() {
  const data = get('sweejo_data', DEFAULT_CONTACT);
  const c = data.contact || data;
  document.getElementById('contactPhone').value = c.phone || DEFAULT_CONTACT.phone;
  document.getElementById('contactAddress').value = c.address || DEFAULT_CONTACT.address;
  document.getElementById('contactHours').value = c.hours || DEFAULT_CONTACT.hours;
  document.getElementById('heroTaglineInput').value = (data.hero && data.hero.tagline) || DEFAULT_CONTACT.tagline;
}

document.getElementById('saveContactBtn').addEventListener('click', () => {
  const data = get('sweejo_data', {});
  data.contact = {
    phone: document.getElementById('contactPhone').value.trim(),
    address: document.getElementById('contactAddress').value.trim(),
    hours: document.getElementById('contactHours').value.trim()
  };
  data.hero = { tagline: document.getElementById('heroTaglineInput').value.trim() };
  set('sweejo_data', data);
  const saved = document.getElementById('contactSaved');
  saved.style.display = 'block';
  setTimeout(() => saved.style.display = 'none', 3000);
});

// ── TRAINERS ──────────────────────────────────────────────────────────────
const DEFAULT_TRAINERS = [
  { id: 1, name: 'Raj Kumar', role: 'Head Trainer', specialty: 'Strength & Conditioning', experience: '8 Years', photo: '', bio: 'Certified strength coach with expertise in powerlifting, muscle building, and athletic performance.' },
  { id: 2, name: 'Preethi S.', role: 'Yoga & Wellness Coach', specialty: 'Yoga & Zumba', experience: '6 Years', photo: '', bio: 'A certified yoga instructor and Zumba coach passionate about holistic fitness and mindfulness.' },
  { id: 3, name: 'Arjun Nair', role: 'CrossFit Coach', specialty: 'CrossFit & HIIT', experience: '5 Years', photo: '', bio: 'Elite CrossFit certified trainer specializing in HIIT and functional fitness for maximum results.' },
  { id: 4, name: 'Divya Menon', role: 'Nutrition Coach', specialty: 'Diet & Nutrition', experience: '4 Years', photo: '', bio: 'Certified nutritionist who creates personalized meal plans that complement every member\'s training regime.' }
];

function refreshTrainers() {
  const trainers = get('sweejo_trainers', DEFAULT_TRAINERS);
  const grid = document.getElementById('trainersAdminGrid');
  if (!grid) return;
  if (!trainers.length) {
    grid.innerHTML = '<p style="color:var(--grey);padding:24px">No trainers yet. Click "+ Add Trainer" to get started.</p>';
    return;
  }
  grid.innerHTML = trainers.map((t, i) => `
    <div class="mgmt-card">
      <div class="card-actions">
        <button class="tbl-action" onclick="editTrainer(${i})" title="Edit"><i class="fas fa-pen"></i></button>
        <button class="tbl-action del" onclick="deleteTrainer(${i})" title="Delete"><i class="fas fa-trash"></i></button>
      </div>
      ${t.photo
      ? `<img src="${t.photo}" alt="${t.name}" style="width:64px;height:64px;border-radius:50%;object-fit:cover;border:2px solid var(--gold);margin-bottom:12px" onerror="this.style.display='none'">`
      : `<div class="card-icon"><i class="fas fa-user-circle"></i></div>`
    }
      <h4>${t.name}</h4>
      <p style="color:var(--gold);font-size:.78rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px">${t.role}</p>
      ${t.specialty ? `<span style="background:var(--gold-glow);border:1px solid var(--border);color:var(--gold);font-size:.72rem;padding:2px 10px;border-radius:50px;margin-bottom:8px;display:inline-block">${t.specialty}</span>` : ''}
      ${t.experience ? `<p style="font-size:.8rem;color:rgba(255,255,255,.5);margin-bottom:8px"><i class="fas fa-award" style="color:var(--gold);margin-right:4px"></i>${t.experience}</p>` : ''}
      <p>${t.bio ? t.bio.substring(0, 80) + (t.bio.length > 80 ? '…' : '') : ''}</p>
    </div>`).join('');
}

window.editTrainer = function (i) {
  const trainers = get('sweejo_trainers', DEFAULT_TRAINERS);
  const t = trainers[i];
  document.getElementById('trainerModalTitle').textContent = 'Edit Trainer';
  document.getElementById('trainerEditIdx').value = i;
  document.getElementById('tName').value = t.name;
  document.getElementById('tRole').value = t.role;
  document.getElementById('tSpecialty').value = t.specialty || '';
  document.getElementById('tExperience').value = t.experience || '';
  document.getElementById('tPhoto').value = t.photo || '';
  document.getElementById('tBio').value = t.bio || '';
  // Show photo preview
  const prev = document.getElementById('tPhotoPreview');
  const wrap = document.getElementById('tPhotoPreviewWrap');
  if (t.photo) { prev.src = t.photo; wrap.style.display = 'block'; } else { wrap.style.display = 'none'; }
  document.getElementById('trainerModal').classList.add('open');
};

window.deleteTrainer = function (i) {
  if (!confirm('Delete this trainer?')) return;
  const trainers = get('sweejo_trainers', DEFAULT_TRAINERS);
  trainers.splice(i, 1);
  set('sweejo_trainers', trainers);
  refreshTrainers(); refreshDashboard();
};

document.getElementById('addTrainerBtn').addEventListener('click', () => {
  document.getElementById('trainerModalTitle').textContent = 'Add Trainer';
  document.getElementById('trainerEditIdx').value = -1;
  ['tName', 'tRole', 'tSpecialty', 'tExperience', 'tPhoto', 'tBio'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('tPhotoPreviewWrap').style.display = 'none';
  document.getElementById('trainerModal').classList.add('open');
});

document.getElementById('closeTrainerModal').addEventListener('click', () => document.getElementById('trainerModal').classList.remove('open'));

// Photo File Upload (base64)
let tPhotoBase64 = '';
document.getElementById('tPhotoFile').addEventListener('change', function () {
  const file = this.files[0];
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) { alert('Photo must be under 2MB.'); this.value = ''; return; }
  const reader = new FileReader();
  reader.onload = e => {
    tPhotoBase64 = e.target.result;
    const prev = document.getElementById('tPhotoPreview');
    const wrap = document.getElementById('tPhotoPreviewWrap');
    prev.src = tPhotoBase64;
    wrap.style.display = 'block';
    document.getElementById('tPhoto').value = ''; // clear URL field
    // Update upload area label
    const area = document.getElementById('photoUploadArea');
    area.querySelector('span').textContent = '✓ ' + file.name;
  };
  reader.readAsDataURL(file);
});

// Photo URL live preview
document.getElementById('tPhoto').addEventListener('input', function () {
  const val = this.value.trim();
  const prev = document.getElementById('tPhotoPreview');
  const wrap = document.getElementById('tPhotoPreviewWrap');
  if (val) {
    tPhotoBase64 = ''; // clear file upload
    prev.src = val;
    wrap.style.display = 'block';
    document.getElementById('tPhotoFile').value = '';
    document.getElementById('photoUploadArea').querySelector('span').textContent = 'Click or drag a photo here';
  } else {
    wrap.style.display = 'none';
  }
});

// Clear photo button
document.getElementById('clearPhotoBtn').addEventListener('click', () => {
  tPhotoBase64 = '';
  document.getElementById('tPhoto').value = '';
  document.getElementById('tPhotoFile').value = '';
  document.getElementById('tPhotoPreview').src = '';
  document.getElementById('tPhotoPreviewWrap').style.display = 'none';
  document.getElementById('photoUploadArea').querySelector('span').textContent = 'Click or drag a photo here';
});

document.getElementById('saveTrainerBtn').addEventListener('click', () => {
  const name = document.getElementById('tName').value.trim();
  const role = document.getElementById('tRole').value.trim();
  const bio = document.getElementById('tBio').value.trim();
  if (!name || !role) { alert('Name and Role are required.'); return; }
  const trainers = get('sweejo_trainers', DEFAULT_TRAINERS);
  const idx = +document.getElementById('trainerEditIdx').value;
  // Priority: file upload (base64) > URL field
  const photo = tPhotoBase64 || document.getElementById('tPhoto').value.trim();
  const trainer = {
    id: idx === -1 ? Date.now() : (trainers[idx].id || Date.now()),
    name, role,
    specialty: document.getElementById('tSpecialty').value.trim(),
    experience: document.getElementById('tExperience').value.trim(),
    photo, bio
  };
  if (idx === -1) trainers.push(trainer); else trainers[idx] = trainer;
  set('sweejo_trainers', trainers);
  tPhotoBase64 = '';
  document.getElementById('trainerModal').classList.remove('open');
  refreshTrainers(); refreshDashboard();
});

// Reset photo state when opening add modal
document.getElementById('addTrainerBtn').removeEventListener && null;
const _origAddTrainer = document.getElementById('addTrainerBtn').onclick;
document.getElementById('addTrainerBtn').addEventListener('click', () => {
  tPhotoBase64 = '';
  document.getElementById('photoUploadArea').querySelector('span').textContent = 'Click or drag a photo here';
}, true);

// ── CLASS SCHEDULE ─────────────────────────────────────────────────────────
const DEFAULT_SCHEDULE = [
  { id: 1, day: 'Monday', time: '6:00 AM – 7:00 AM', class: 'Morning Yoga', trainer: 'Preethi S.', duration: '60 min', category: 'Yoga' },
  { id: 2, day: 'Monday', time: '7:00 PM – 8:00 PM', class: 'HIIT Training', trainer: 'Arjun Nair', duration: '60 min', category: 'HIIT' },
  { id: 3, day: 'Tuesday', time: '6:00 AM – 7:00 AM', class: 'Strength Training', trainer: 'Raj Kumar', duration: '60 min', category: 'Strength' },
  { id: 4, day: 'Tuesday', time: '7:00 PM – 8:00 PM', class: 'Zumba', trainer: 'Preethi S.', duration: '60 min', category: 'Zumba' },
  { id: 5, day: 'Wednesday', time: '6:00 AM – 7:00 AM', class: 'CrossFit', trainer: 'Arjun Nair', duration: '60 min', category: 'CrossFit' },
  { id: 6, day: 'Wednesday', time: '7:00 PM – 8:00 PM', class: 'Personal Training', trainer: 'Raj Kumar', duration: '60 min', category: 'Strength' },
  { id: 7, day: 'Thursday', time: '6:00 AM – 7:00 AM', class: 'Morning Yoga', trainer: 'Preethi S.', duration: '60 min', category: 'Yoga' },
  { id: 8, day: 'Thursday', time: '7:00 PM – 8:00 PM', class: 'Diet Consultation', trainer: 'Divya Menon', duration: '45 min', category: 'Nutrition' },
  { id: 9, day: 'Friday', time: '6:00 AM – 7:00 AM', class: 'HIIT Training', trainer: 'Arjun Nair', duration: '60 min', category: 'HIIT' },
  { id: 10, day: 'Friday', time: '7:00 PM – 8:00 PM', class: 'Zumba', trainer: 'Preethi S.', duration: '60 min', category: 'Zumba' },
  { id: 11, day: 'Saturday', time: '7:00 AM – 9:00 AM', class: 'Full Body Workout', trainer: 'Raj Kumar', duration: '120 min', category: 'Strength' },
  { id: 12, day: 'Saturday', time: '5:00 PM – 6:00 PM', class: 'Meditation & Yoga', trainer: 'Preethi S.', duration: '60 min', category: 'Yoga' }
];

function refreshSchedule() {
  const schedule = get('sweejo_schedule', DEFAULT_SCHEDULE);
  const tbody = document.getElementById('scheduleTableBody');
  if (!tbody) return;
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const sorted = [...schedule].sort((a, b) => days.indexOf(a.day) - days.indexOf(b.day));
  tbody.innerHTML = sorted.map((s, i) => {
    const cat = (s.category || 'general').toLowerCase();
    const realIdx = schedule.indexOf(s);
    return `<tr>
      <td style="font-weight:600">${s.day}</td>
      <td style="color:var(--gold);white-space:nowrap">${s.time}</td>
      <td><span class="badge cat-${cat}">${s.class}</span></td>
      <td>${s.trainer || '—'}</td>
      <td>${s.duration || '—'}</td>
      <td>
        <button class="tbl-action" onclick="editSchedule(${realIdx})" title="Edit"><i class="fas fa-pen"></i></button>
        <button class="tbl-action del" onclick="deleteSchedule(${realIdx})" title="Delete"><i class="fas fa-trash"></i></button>
      </td>
    </tr>`;
  }).join('');
}

window.editSchedule = function (i) {
  const schedule = get('sweejo_schedule', DEFAULT_SCHEDULE);
  const s = schedule[i];
  document.getElementById('scheduleModalTitle').textContent = 'Edit Class';
  document.getElementById('scheduleEditIdx').value = i;
  document.getElementById('sDay').value = s.day;
  document.getElementById('sTime').value = s.time;
  document.getElementById('sClass').value = s.class;
  document.getElementById('sTrainer').value = s.trainer || '';
  document.getElementById('sDuration').value = s.duration || '';
  document.getElementById('sCategory').value = s.category || 'General';
  document.getElementById('scheduleModal').classList.add('open');
};

window.deleteSchedule = function (i) {
  if (!confirm('Delete this class from schedule?')) return;
  const schedule = get('sweejo_schedule', DEFAULT_SCHEDULE);
  schedule.splice(i, 1);
  set('sweejo_schedule', schedule);
  refreshSchedule();
};

document.getElementById('addScheduleBtn').addEventListener('click', () => {
  document.getElementById('scheduleModalTitle').textContent = 'Add Class';
  document.getElementById('scheduleEditIdx').value = -1;
  ['sTime', 'sClass', 'sTrainer', 'sDuration'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('sDay').value = 'Monday';
  document.getElementById('sCategory').value = 'General';
  document.getElementById('scheduleModal').classList.add('open');
});

document.getElementById('closeScheduleModal').addEventListener('click', () => document.getElementById('scheduleModal').classList.remove('open'));

document.getElementById('saveScheduleBtn').addEventListener('click', () => {
  const time = document.getElementById('sTime').value.trim();
  const cls = document.getElementById('sClass').value.trim();
  if (!cls || !time) { alert('Class name and time are required.'); return; }
  const schedule = get('sweejo_schedule', DEFAULT_SCHEDULE);
  const idx = +document.getElementById('scheduleEditIdx').value;
  const entry = {
    id: idx === -1 ? Date.now() : (schedule[idx].id || Date.now()),
    day: document.getElementById('sDay').value,
    time, class: cls,
    trainer: document.getElementById('sTrainer').value.trim(),
    duration: document.getElementById('sDuration').value.trim(),
    category: document.getElementById('sCategory').value
  };
  if (idx === -1) schedule.push(entry); else schedule[idx] = entry;
  set('sweejo_schedule', schedule);
  document.getElementById('scheduleModal').classList.remove('open');
  refreshSchedule();
});

// ── INIT ──────────────────────────────────────────────────────────────────
function refreshAll() {
  refreshDashboard();
  refreshAppointments();
  refreshReviews();
  refreshTrainers();
  refreshSchedule();
  refreshMemberships();
  refreshFacilities();
  refreshContact();
}

checkAuth();
if (sessionStorage.getItem('sweejo_admin') === '1') refreshAll();
