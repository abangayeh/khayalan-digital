"use strict";

/* =========================================
   KHAYALAN DIGITAL
   Main Application
========================================= */

const STORAGE = {
  projects: "khayalan_projects_v2",
  ideas: "khayalan_ideas_v2",
  plans: "khayalan_plans_v2",
  activity: "khayalan_activity_v2",
  theme: "khayalan_theme_v2"
};

const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => [...document.querySelectorAll(selector)];

function loadData(key, fallback = []) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return data ?? fallback;
  } catch {
    return fallback;
  }
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

let projects = loadData(STORAGE.projects);
let ideas = loadData(STORAGE.ideas);
let plans = loadData(STORAGE.plans);
let activities = loadData(STORAGE.activity);

const staff = [
  {
    name: "Raka",
    role: "Chief of Staff",
    department: "Kantor CEO",
    description: "Koordinator utama yang menerima arahan CEO dan mengoordinasikan tim.",
    initial: "R"
  },
  {
    name: "Aditya",
    role: "Project Manager",
    department: "Project Management",
    description: "Menyusun rencana, target, jadwal, dan pembagian pekerjaan.",
    initial: "A"
  },
  {
    name: "Nadia",
    role: "UI/UX Designer",
    department: "UI/UX Design",
    description: "Merancang pengalaman pengguna dan alur aplikasi.",
    initial: "N"
  },
  {
    name: "Dimas",
    role: "Visual Designer",
    department: "UI/UX Design",
    description: "Mengembangkan identitas visual dan sistem desain.",
    initial: "D"
  },
  {
    name: "Rizky",
    role: "Frontend Developer",
    department: "Development",
    description: "Membangun antarmuka website dan aplikasi.",
    initial: "R"
  },
  {
    name: "Farhan",
    role: "Backend Developer",
    department: "Development",
    description: "Menangani API, database, dan sistem server.",
    initial: "F"
  },
  {
    name: "Kevin",
    role: "Full-stack Developer",
    department: "Development",
    description: "Menghubungkan frontend, backend, dan integrasi sistem.",
    initial: "K"
  },
  {
    name: "Salsa",
    role: "QA Engineer",
    department: "QA & Testing",
    description: "Memeriksa kualitas, fungsi, dan kesalahan aplikasi.",
    initial: "S"
  },
  {
    name: "Maya",
    role: "Marketing & Sales",
    department: "Marketing & Sales",
    description: "Mengembangkan strategi pemasaran dan peluang bisnis.",
    initial: "M"
  },
  {
    name: "Andini",
    role: "Finance Administrator",
    department: "Finance & Administration",
    description: "Membantu administrasi, anggaran, dan laporan keuangan.",
    initial: "A"
  }
];

const rooms = [
  {
    name: "CEO Office",
    icon: "♔",
    description: "Pusat kendali perusahaan",
    color: 0x8c76ff,
    position: [-6, 0, -4]
  },
  {
    name: "Project Management",
    icon: "▦",
    description: "Perencanaan dan koordinasi proyek",
    color: 0x5b9cff,
    position: [-2, 0, -4]
  },
  {
    name: "UI/UX Design",
    icon: "✎",
    description: "Desain dan pengalaman pengguna",
    color: 0xf29c69,
    position: [2, 0, -4]
  },
  {
    name: "Development",
    icon: "⌘",
    description: "Pengembangan software",
    color: 0x4bc9a2,
    position: [6, 0, -4]
  },
  {
    name: "QA & Testing",
    icon: "✓",
    description: "Pengujian dan kontrol kualitas",
    color: 0x54b8d9,
    position: [-6, 0, 3]
  },
  {
    name: "Marketing & Sales",
    icon: "↗",
    description: "Pemasaran dan penjualan",
    color: 0xe6a74e,
    position: [-2, 0, 3]
  },
  {
    name: "Finance & Administration",
    icon: "＄",
    description: "Keuangan dan administrasi",
    color: 0x8b83e8,
    position: [2, 0, 3]
  },
  {
    name: "Meeting Room",
    icon: "◎",
    description: "Ruang rapat dan diskusi",
    color: 0xe47fa9,
    position: [6, 0, 3]
  }
];

/* =========================================
   ACTIVITY
========================================= */

function addActivity(title, description) {
  activities.unshift({
    id: Date.now(),
    title,
    description,
    time: new Date().toLocaleString("id-ID")
  });

  activities = activities.slice(0, 20);

  saveData(STORAGE.activity, activities);

  renderActivities();
}

function renderActivities() {
  const container = $("#activity-list");

  if (!container) return;

  if (!activities.length) {
    container.innerHTML = `
      <div class="empty-state">
        Belum ada aktivitas. Mulai dengan membuat proyek
        atau berbicara dengan AI utama.
      </div>
    `;
    return;
  }

  container.innerHTML = activities.slice(0, 6).map(item => `
    <div class="activity-item">
      <div class="activity-symbol">✦</div>
      <div>
        <b>${escapeHTML(item.title)}</b>
        <small>${escapeHTML(item.description)} · ${escapeHTML(item.time)}</small>
      </div>
    </div>
  `).join("");
}

/* =========================================
   SECURITY: HTML TEXT
========================================= */

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

/* =========================================
   NAVIGATION
========================================= */

function navigate(page) {
  $$(".page").forEach(item => {
    item.classList.remove("active");
  });

  const target = $(`#page-${page}`);

  if (!target) return;

  target.classList.add("active");

  $$(".nav-item").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === page
    );
  });

  const titles = {
    overview: "Ringkasan",
    office: "Virtual Office",
    projects: "Proyek",
    plans: "Rencana Kerja",
    innovation: "Innovation Lab",
    team: "Tim AI"
  };

  $("#crumb-title").textContent = titles[page] || page;

  if (page === "office") {
    setTimeout(initOffice3D, 100);
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

$$(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    navigate(button.dataset.page);
  });
});

$$("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    navigate(button.dataset.go);
  });
});

/* =========================================
   THEME
========================================= */

function setTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");

  localStorage.setItem(STORAGE.theme, theme);

  const button = $("#theme-toggle");

  if (button) {
    button.textContent = theme === "dark" ? "☀" : "☾";
  }
}

setTheme(
  localStorage.getItem(STORAGE.theme) || "dark"
);

$("#theme-toggle")?.addEventListener("click", () => {
  const dark = document.body.classList.contains("dark");

  setTheme(dark ? "light" : "dark");
});

/* =========================================
   DASHBOARD
========================================= */

function renderDashboard() {
  $("#stat-projects").textContent = projects.length;
  $("#stat-ideas").textContent = ideas.length;

  $("#stat-approvals").textContent = plans.filter(
    plan => plan.status === "Menunggu persetujuan"
  ).length;

  renderActivities();
}

function renderProjects() {
  const container = $("#project-list");

  if (!container) return;

  if (!projects.length) {
    container.innerHTML = `
      <div class="empty-card">
        Belum ada proyek. Buat proyek pertama Khayalan Digital.
      </div>
    `;

    renderDashboard();
    return;
  }

  container.innerHTML = projects.map(project => `
    <article class="project-card">
      <span class="project-tag">${escapeHTML(project.type)}</span>

      <h3>${escapeHTML(project.name)}</h3>

      <p>${escapeHTML(project.description || "Belum ada deskripsi.")}</p>

      <div class="project-meta">
        <span>${escapeHTML(project.source)}</span>
        <span>${escapeHTML(project.status)}</span>
      </div>
    </article>
  `).join("");

  renderDashboard();
}

/* =========================================
   CREATE PROJECT
========================================= */

const projectDialog = $("#project-dialog");

$("#new-project")?.addEventListener("click", () => {
  projectDialog.showModal();
});

$("#project-form")?.addEventListener("submit", event => {
  event.preventDefault();

  const form = event.currentTarget;

  const data = new FormData(form);

  const project = {
    id: crypto.randomUUID(),
    name: data.get("name"),
    type: data.get("type"),
    source: data.get("source"),
    description: data.get("description"),
    status: "Baru dibuat",
    createdAt: new Date().toISOString()
  };

  projects.unshift(project);

  saveData(STORAGE.projects, projects);

  addActivity(
    "Proyek baru dibuat",
    project.name
  );

  form.reset();
  projectDialog.close();

  renderProjects();
});

/* =========================================
   FILTER PROJECTS
========================================= */

$$(".filter-chip").forEach(button => {
  button.addEventListener("click", () => {
    $$(".filter-chip").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    const filter = button.textContent.trim();

    const filtered = projects.filter(project => {
      if (filter === "Klien") {
        return project.source === "Klien";
      }

      if (filter === "Produk internal") {
        return project.source === "Produk internal";
      }

      return true;
    });

    const container = $("#project-list");

    if (!filtered.length) {
      container.innerHTML = `
        <div class="empty-card">
          Belum ada proyek dalam kategori ini.
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(project => `
      <article class="project-card">
        <span class="project-tag">${escapeHTML(project.type)}</span>
        <h3>${escapeHTML(project.name)}</h3>
        <p>${escapeHTML(project.description || "Belum ada deskripsi.")}</p>
        <div class="project-meta">
          <span>${escapeHTML(project.source)}</span>
          <span>${escapeHTML(project.status)}</span>
        </div>
      </article>
    `).join("");
  });
});

/* =========================================
   INNOVATION LAB
========================================= */

const ideaDialog = $("#idea-dialog");

$("#new-idea")?.addEventListener("click", () => {
  ideaDialog.showModal();
});

$("#idea-form")?.addEventListener("submit", event => {
  event.preventDefault();

  const form = event.currentTarget;
  const data = new FormData(form);

  const idea = {
    id: crypto.randomUUID(),
    title: data.get("title"),
    description: data.get("description"),
    status: "Menunggu evaluasi",
    createdAt: new Date().toISOString()
  };

  ideas.unshift(idea);

  saveData(STORAGE.ideas, ideas);

  addActivity(
    "Ide baru dicatat",
    idea.title
  );

  form.reset();
  ideaDialog.close();

  renderIdeas();
});

function renderIdeas() {
  const container = $("#idea-list");

  if (!container) return;

  if (!ideas.length) {
    container.innerHTML = `
      <div class="empty-card">
        Belum ada ide inovasi.
      </div>
    `;
    renderDashboard();
    return;
  }

  container.innerHTML = ideas.map(idea => `
    <article class="idea-card">
      <span class="project-tag">INNOVATION</span>
      <h3>${escapeHTML(idea.title)}</h3>
      <p>${escapeHTML(idea.description || "Belum ada deskripsi.")}</p>
      <div class="project-meta">
        <span>${escapeHTML(idea.status)}</span>
      </div>
    </article>
  `).join("");

  renderDashboard();
}

/* =========================================
   WORK PLANS
========================================= */

function createPlan(title, description, source = "Raka") {
  const plan = {
    id: crypto.randomUUID(),
    title,
    description,
    source,
    status: "Menunggu persetujuan",
    createdAt: new Date().toISOString()
  };

  plans.unshift(plan);

  saveData(STORAGE.plans, plans);

  addActivity(
    "Rencana kerja menunggu persetujuan",
    title
  );

  renderPlans();
}

function renderPlans() {
  const container = $("#plan-list");

  if (!container) return;

  if (!plans.length) {
    container.innerHTML = `
      <div class="empty-card">
        Belum ada rencana yang menunggu persetujuan.
      </div>
    `;

    renderDashboard();
    return;
  }

  container.innerHTML = plans.map(plan => `
    <article class="plan-card">
      <div>
        <span class="project-tag">${escapeHTML(plan.source)}</span>
        <h3>${escapeHTML(plan.title)}</h3>
        <p>${escapeHTML(plan.description)}</p>
        <p style="margin-top:8px">
          Status: <b>${escapeHTML(plan.status)}</b>
        </p>
      </div>

      <div class="plan-actions">
        ${
          plan.status === "Menunggu persetujuan"
          ? `
            <button class="primary-btn" data-approve="${plan.id}">
              Setujui
            </button>
            <button class="danger-btn" data-reject="${plan.id}">
              Tolak
            </button>
          `
          : ""
        }
      </div>
    </article>
  `).join("");

  $$("[data-approve]").forEach(button => {
    button.addEventListener("click", () => {
      updatePlan(
        button.dataset.approve,
        "Disetujui CEO"
      );
    });
  });

  $$("[data-reject]").forEach(button => {
    button.addEventListener("click", () => {
      updatePlan(
        button.dataset.reject,
        "Ditolak CEO"
      );
    });
  });

  renderDashboard();
}

function updatePlan(id, status) {
  const plan = plans.find(item => item.id === id);

  if (!plan) return;

  plan.status = status;

  saveData(STORAGE.plans, plans);

  addActivity(
    "Status rencana diperbarui",
    `${plan.title}: ${status}`
  );

  renderPlans();
}

/* =========================================
   AI TEAM
========================================= */

function renderTeam() {
  const container = $("#team-grid");

  if (!container) return;

  container.innerHTML = staff.map(person => `
    <article class="team-card">
      <div class="team-avatar">${escapeHTML(person.initial)}</div>
      <h3>${escapeHTML(person.name)}</h3>
      <p>${escapeHTML(person.role)}</p>
      <span class="team-role">${escapeHTML(person.department)}</span>
      <p style="margin-top:12px;line-height:1.6">
        ${escapeHTML(person.description)}
      </p>
    </article>
  `).join("");
}

/* =========================================
   AI CHAT
========================================= */

const chatDock = $("#chat-dock");
const chatMessages = $("#chat-messages");
const chatInput = $("#chat-input");

let conversation = [
  {
    role: "system",
    content: `
Kamu adalah Raka, Chief of Staff Khayalan Digital,
perusahaan teknologi di bawah Khayalan Grup.

Kamu bekerja untuk CEO perusahaan.

Gunakan bahasa Indonesia yang natural, jelas,
ramah, dan profesional.

Tugasmu:
1. Memahami instruksi CEO.
2. Menganalisis kebutuhan.
3. Menyusun rencana kerja yang terstruktur.
4. Menjelaskan tim yang cocok untuk pekerjaan.
5. Menjelaskan risiko, kebutuhan, dan perkiraan tahapan.
6. Meminta persetujuan CEO sebelum pekerjaan dimulai.

ATURAN WAJIB:
- Jangan mengaku telah mengerjakan sesuatu jika belum.
- Jangan mengaku telah mengubah file atau mengakses GitHub.
- Jangan menerbitkan atau deploy proyek.
- Jangan memulai eksekusi tanpa persetujuan CEO.
- Jangan mengarang hasil pengujian.
- Jika ada informasi kurang, tanyakan dengan singkat.
- Selalu bedakan antara rencana, pekerjaan, dan hasil akhir.

Kamu adalah koordinator utama, bukan sekadar chatbot.
`
  }
];

function openChat() {
  chatDock.classList.add("open");

  setTimeout(() => {
    chatInput?.focus();
  }, 100);
}

function closeChat() {
  chatDock.classList.remove("open");
}

$("#chat-close")?.addEventListener("click", closeChat);

$("#quick-send")?.addEventListener("click", () => {
  const input = $("#quick-prompt");

  const message = input.value.trim();

  if (!message) return;

  input.value = "";

  openChat();

  sendMessage(message);
});

$("#quick-prompt")?.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    $("#quick-send").click();
  }
});

$("#chat-send")?.addEventListener("click", () => {
  sendMessage(chatInput.value);
});

chatInput?.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage(chatInput.value);
  }
});

function addMessage(content, sender = "assistant") {
  const message = document.createElement("div");

  message.className = `message ${sender}`;

  message.textContent = content;

  chatMessages.appendChild(message);

  chatMessages.scrollTop = chatMessages.scrollHeight;

  return message;
}

async function sendMessage(rawMessage) {
  const message = String(rawMessage || "").trim();

  if (!message) return;

  chatInput.value = "";

  addMessage(message, "user");

  conversation.push({
    role: "user",
    content: message
  });

  const loading = addMessage(
    "Raka sedang menganalisis kebutuhan CEO...",
    "assistant"
  );

  $("#chat-send").disabled = true;

  try {
    const response = await fetch("/api/ai/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messages: conversation.slice(-12)
      })
    });

    const result = await response.json();

    loading.remove();

    if (!response.ok || !result.success) {
      throw new Error(
        result.error || "Layanan AI belum tersedia."
      );
    }

    const reply = result.reply || "Belum ada jawaban dari AI.";

    conversation.push({
      role: "assistant",
      content: reply
    });

    addMessage(reply, "assistant");

    addActivity(
      "Percakapan dengan Raka",
      "CEO mengirim instruksi atau pertanyaan."
    );

  } catch (error) {
    loading.textContent =
      "Raka belum dapat terhubung ke AI. " +
      error.message +
      " Periksa konfigurasi API AI di Cloudflare.";
  } finally {
    $("#chat-send").disabled = false;
    chatInput?.focus();
  }
}

/* =========================================
   VIRTUAL OFFICE - THREE.JS
========================================= */

let scene;
let camera;
let renderer;
let officeInitialized = false;
let officeObjects = [];
let animatedCharacters = [];
let raycaster;
let pointer;
let officeFrame;
let officeControls = {
  dragging: false,
  previousX: 0,
  previousY: 0,
  rotationX: 0.45,
  rotationY: -0.55,
  zoom: 1
};

function addBox(parent, width, height, depth, color, x, y, z) {
  const geometry = new THREE.BoxGeometry(
    width,
    height,
    depth
  );

  const material = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.75
  });

  const mesh = new THREE.Mesh(geometry, material);

  mesh.position.set(x, y, z);

  parent.add(mesh);

  return mesh;
}

function addOfficeCharacter(parent, x, z, color, name) {
const group = new THREE.Group();

const skinMaterial = new THREE.MeshStandardMaterial({
color: 0xffd1b0,
roughness: 0.8
});

const bodyMaterial = new THREE.MeshStandardMaterial({
color: color,
roughness: 0.7
});

const darkMaterial = new THREE.MeshStandardMaterial({
color: 0x26344d,
roughness: 0.8
});

// BADAN
const body = new THREE.Mesh(
new THREE.CylinderGeometry(0.16, 0.22, 0.45, 16),
bodyMaterial
);

body.position.y = 0.48;
group.add(body);

// KEPALA
const head = new THREE.Group();

const headMesh = new THREE.Mesh(
new THREE.SphereGeometry(0.19, 20, 16),
skinMaterial
);

headMesh.position.y = 0.85;
head.add(headMesh);

// MATA
const eyeMaterial = new THREE.MeshStandardMaterial({
color: 0x26344d
});

[-0.065, 0.065].forEach(px => {
const eye = new THREE.Mesh(
new THREE.SphereGeometry(0.018, 8, 8),
eyeMaterial
);

eye.position.set(px, 0.87, 0.17);
head.add(eye);

});

group.add(head);

// TANGAN
function updateHumanMovement(person, delta) {
  const now = performance.now();

  // Mulai berjalan setelah jeda
  if (!person.target && now >= person.nextMove) {
    const offsetX = (Math.random() - 0.5) * 2.5;
    const offsetZ = (Math.random() - 0.5) * 2.5;

    person.target = new THREE.Vector3(
      person.home.x + offsetX,
      0,
      person.home.z + offsetZ
    );

    const walk = person.actions.walk;

    if (walk && person.current !== "walk") {
      walk.reset();
      walk.play();

      const idle = person.actions[person.current];

      if (idle) {
        idle.crossFadeTo(walk, 0.35, false);
      }

      person.current = "walk";
    }
  }

  if (!person.target) return;

  const direction = new THREE.Vector3()
    .subVectors(person.target, person.character.position);

  const distance = direction.length();

  if (distance > 0.08) {
    direction.normalize();

    person.character.position.addScaledVector(
      direction,
      person.speed * delta
    );

    person.character.rotation.y = Math.atan2(
      direction.x,
      direction.z
    );
  } else {
    person.character.position.copy(person.target);
    person.target = null;

    const idle = person.actions.idle;

    if (idle && person.current !== "idle") {
      idle.reset();
      idle.play();

      const walk = person.actions[person.current];

      if (walk) {
        walk.crossFadeTo(idle, 0.35, false);
      }

      person.current = "idle";
    }

    person.nextMove = now + 4000 + Math.random() * 7000;
  }
}
function createArm(side) {
const pivot = new THREE.Group();

pivot.position.set(side * 0.2, 0.65, 0);

const arm = new THREE.Mesh(
  new THREE.CylinderGeometry(0.055, 0.065, 0.34, 12),
  bodyMaterial
);

arm.position.y = -0.16;
pivot.add(arm);

const hand = new THREE.Mesh(
  new THREE.SphereGeometry(0.065, 12, 10),
  skinMaterial
);

hand.position.y = -0.34;
pivot.add(hand);

group.add(pivot);

return pivot;

}

const leftArm = createArm(-1);
const rightArm = createArm(1);

// KAKI
function createLeg(side) {
const pivot = new THREE.Group();

pivot.position.set(side * 0.09, 0.27, 0);

const leg = new THREE.Mesh(
  new THREE.CylinderGeometry(0.065, 0.07, 0.3, 12),
  darkMaterial
);

leg.position.y = -0.13;
pivot.add(leg);

const shoe = new THREE.Mesh(
  new THREE.BoxGeometry(0.13, 0.08, 0.19),
  darkMaterial
);

shoe.position.set(0, -0.28, 0.035);
pivot.add(shoe);

group.add(pivot);

return pivot;

}
// =========================================
// KHAYALAN DIGITAL - HUMAN 3D SYSTEM
// =========================================

const humanLoader = new window.GLTFLoader();

const humanModels = [
  "businessman-with-briefcase.glb",
  "woman-with-coffee.glb",
  "man-walking-with-phone.glb",
  "female-presenter.glb",
  "male-presenter.glb",
  "businesswoman-with-tablet.glb",
  "senior-executive.glb",
  "woman-with-clipboard.glb",
  "man-in-three-piece-suit.glb",
  "man-carrying-laptop.glb"
];

const humanBaseURL =
  "https://vinish-models.pages.dev/business-people/";

const humanMixers = [];

const humanStaffModels = {
  Raka: 8,
  Aditya: 9,
  Nadia: 5,
  Dimas: 7,
  Rizky: 2,
  Farhan: 0,
  Kevin: 4,
  Salsa: 3,
  Maya: 1,
  Andini: 6
};

function addOfficeCharacter(parent, x, z, color, name) {
  const character = new THREE.Group();

  character.position.set(x, 0, z);
  character.userData.staffName = name;

  parent.add(character);
  officeObjects.push(character);

  const modelIndex = humanStaffModels[name] ?? 0;
  const modelFile = humanModels[modelIndex];

  humanLoader.load(
    humanBaseURL + modelFile,

    function(gltf) {
      const model = gltf.scene;

      // Ukuran manusia
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());

      const height = size.y || 1.8;
      const scale = 1.65 / height;

      model.scale.setScalar(scale);

      // Pastikan kaki menyentuh lantai
      const finalBox = new THREE.Box3().setFromObject(model);
      model.position.y -= finalBox.min.y;

      // Bayangan
      model.traverse(object => {
        if (object.isMesh) {
          object.castShadow = true;
          object.receiveShadow = true;
        }
      });

      character.add(model);

      // Animasi manusia
      const mixer = new THREE.AnimationMixer(model);

      const idle = gltf.animations.find(
        clip => clip.name.toLowerCase() === "idle"
      );

      const walk = gltf.animations.find(
        clip => clip.name.toLowerCase() === "walk"
      );

      const run = gltf.animations.find(
        clip => clip.name.toLowerCase() === "run"
      );

      const actions = {};

      if (idle) {
        actions.idle = mixer.clipAction(idle);
        actions.idle.play();
      }

      if (walk) {
        actions.walk = mixer.clipAction(walk);
      }

      if (run) {
        actions.run = mixer.clipAction(run);
      }

      humanMixers.push({
  name,
  mixer,
  actions,
  current: "idle",
  character,
  model,

  home: character.position.clone(),
  target: null,

  speed: 0.65 + Math.random() * 0.25,
  nextMove: performance.now() + 3000 + Math.random() * 5000
});

      console.log(
        "Human 3D berhasil dimuat:",
        name,
        modelFile
      );
    },

    undefined,

    function(error) {
      console.error(
        "Gagal memuat karakter:",
        name,
        error
      );
    }
  );

  return character;
}
function createOfficeBuilding() {
  const floor = new THREE.Group();

  scene.add(floor);

  addBox(
    floor,
    17,
    0.35,
    10,
    0x344362,
    0,
    -0.2,
    0
  );

  addBox(
    floor,
    16.7,
    0.08,
    9.7,
    0x8795b5,
    0,
    0.02,
    0
  );

  rooms.forEach((room, index) => {
    const [x, , z] = room.position;

    const color = room.color;

    const roomGroup = new THREE.Group();

    roomGroup.position.set(x, 0, z);

    scene.add(roomGroup);

    addBox(
      roomGroup,
      3.6,
      0.16,
      3.5,
      0x59698c,
      0,
      0.14,
      0
    );

    addBox(roomGroup, 3.6, 1.6, 0.12, 0x526383, 0, 0.95, -1.72);
    addBox(roomGroup, 0.12, 1.6, 3.5, 0x526383, -1.74, 0.95, 0);
    addBox(roomGroup, 0.12, 1.6, 3.5, 0x526383, 1.74, 0.95, 0);
    addBox(roomGroup, 1.1, 0.18, 0.65, color, 0, 0.55, 0);
    addBox(roomGroup, 0.12, 0.65, 0.12, 0x34415e, -0.4, 0.25, 0);
    addBox(roomGroup, 0.12, 0.65, 0.12, 0x34415e, 0.4, 0.25, 0);

    const roomStaff = {
      0: ["Raka"],
      1: ["Aditya"],
      2: ["Nadia", "Dimas"],
      3: ["Rizky", "Farhan", "Kevin"],
      4: ["Salsa"],
      5: ["Maya"],
      6: ["Andini"],
      7: []
    }[index];

    roomStaff.forEach((name, staffIndex) => {
      addOfficeCharacter(
        roomGroup,
        -0.8 + staffIndex * 0.8,
        0.8,
        [0x8873e8, 0x4b9bd8, 0xe99b6a, 0x54bba1][staffIndex % 4],
        name
      );
    });

    roomGroup.userData.roomName = room.name;
    officeObjects.push(roomGroup);
  });

  scene.add(new THREE.AmbientLight(0xffffff, 2.1));

  const light = new THREE.DirectionalLight(0xffffff, 2.2);
  light.position.set(-5, 12, 8);
  scene.add(light);
}

function initOffice3D() {
  const container = $("#office3d");

  if (!container || !window.THREE) {
    if ($("#three-fallback")) {
      $("#three-fallback").hidden = false;
    }
    return;
  }

  if (officeInitialized) {
    resizeOffice();
    return;
  }

  try {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x17233d);

    camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );

    camera.position.set(13, 13, 16);

    renderer = new THREE.WebGLRenderer({
      antialias: true
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 2)
    );

    renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );

    container.appendChild(renderer.domElement);

    raycaster = new THREE.Raycaster();
    pointer = new THREE.Vector2();

    createOfficeBuilding();
    createRoomButtons();
    setupOfficeControls();

    officeInitialized = true;

    $("#three-fallback").hidden = true;

    animateOffice();
    resizeOffice();

  } catch (error) {
    console.error("3D Office Error:", error);

    if ($("#three-fallback")) {
      $("#three-fallback").hidden = false;
    }
  }
}

function animateOffice() {
  if (!renderer || !scene || !camera) return;

  officeFrame = requestAnimationFrame(animateOffice);

  const time = performance.now() * 0.001;

function animateOffice() {
if (!renderer || !scene || !camera) return;

officeFrame = requestAnimationFrame(animateOffice);

const now = performance.now();

if (!window.humanLastFrame) {
window.humanLastFrame = now;
}

const delta = Math.min(
(now - window.humanLastFrame) / 1000,
0.05
);

window.humanLastFrame = now;

// UPDATE ANIMASI MANUSIA
if (typeof humanMixers !== "undefined") {
humanMixers.forEach(person => {
  person.mixer.update(delta);
  updateHumanMovement(person, delta);
});
}

// KAMERA VIRTUAL OFFICE
camera.position.x =
Math.sin(officeControls.rotationY) *
19 *
officeControls.zoom;

camera.position.z =
Math.cos(officeControls.rotationY) *
19 *
officeControls.zoom;

camera.position.y =
11 + officeControls.rotationX * 4;

camera.lookAt(0, 0, 0);

renderer.render(scene, camera);
}
function resizeOffice() {
  const container = $("#office3d");

  if (!renderer || !camera || !container) return;

  const width = container.clientWidth;
  const height = container.clientHeight;

  if (!width || !height) return;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
}

function setupOfficeControls() {
  const canvas = renderer.domElement;

  canvas.addEventListener("pointerdown", event => {
    officeControls.dragging = true;
    officeControls.previousX = event.clientX;
    officeControls.previousY = event.clientY;
    canvas.setPointerCapture(event.pointerId);
  });

  canvas.addEventListener("pointermove", event => {
    if (!officeControls.dragging) return;

    const dx = event.clientX - officeControls.previousX;
    const dy = event.clientY - officeControls.previousY;

    officeControls.rotationY += dx * 0.006;

    officeControls.rotationX = Math.max(
      -0.5,
      Math.min(1.2, officeControls.rotationX + dy * 0.004)
    );

    officeControls.previousX = event.clientX;
    officeControls.previousY = event.clientY;
  });

  canvas.addEventListener("pointerup", event => {
    officeControls.dragging = false;

    try {
      canvas.releasePointerCapture(event.pointerId);
    } catch {}
  });

  canvas.addEventListener("pointercancel", () => {
    officeControls.dragging = false;
  });

  canvas.addEventListener("wheel", event => {
    event.preventDefault();

    officeControls.zoom = Math.max(
      0.65,
      Math.min(1.5, officeControls.zoom + event.deltaY * 0.001)
    );
  }, { passive: false });

  canvas.addEventListener("click", event => {
    const rect = canvas.getBoundingClientRect();

    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    const intersections = raycaster.intersectObjects(
      scene.children,
      true
    );

    if (!intersections.length) return;

    let object = intersections[0].object;

    while (
      object &&
      !object.userData.staffName &&
      !object.userData.roomName
    ) {
      object = object.parent;
    }

    if (!object) return;

    if (object.userData.staffName) {
      const person = staff.find(
        item => item.name === object.userData.staffName
      );

      if (person) {
        openChat();

        addMessage(
          `CEO memilih ${person.name}, ${person.role}. Silakan sampaikan kebutuhan yang ingin dibahas.`,
          "assistant"
        );
      }
    }

    if (object.userData.roomName) {
      selectRoom(object.userData.roomName);
    }
  });
}

function createRoomButtons() {
  const container = $("#room-buttons");

  if (!container) return;

  container.innerHTML = rooms.map(room => `
    <button class="room-button" data-room="${escapeHTML(room.name)}">
      ${escapeHTML(room.icon)} &nbsp; ${escapeHTML(room.name)}
    </button>
  `).join("");

  $$(".room-button").forEach(button => {
    button.addEventListener("click", () => {
      selectRoom(button.dataset.room);
    });
  });

  selectRoom("CEO Office");
}

function selectRoom(name) {
  const room = rooms.find(item => item.name === name);

  if (!room) return;

  $$(".room-button").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.room === name
    );
  });

  $("#selected-room").innerHTML = `
    <span class="room-symbol">${escapeHTML(room.icon)}</span>
    <b>${escapeHTML(room.name)}</b>
    <small>${escapeHTML(room.description)}</small>
  `;

  officeControls.rotationY =
    Math.atan2(room.position[0], room.position[2]) * -1;
}

$("#view-reset")?.addEventListener("click", () => {
  officeControls.rotationX = 0.45;
  officeControls.rotationY = -0.55;
  officeControls.zoom = 1;
});

$("#zoom-in")?.addEventListener("click", () => {
  officeControls.zoom = Math.max(
    0.65,
    officeControls.zoom - 0.1
  );
});

$("#zoom-out")?.addEventListener("click", () => {
  officeControls.zoom = Math.min(
    1.5,
    officeControls.zoom + 0.1
  );
});

window.addEventListener("resize", resizeOffice);

/* =========================================
   INITIALIZATION
========================================= */

function initializeApp() {
  renderDashboard();
  renderProjects();
  renderIdeas();
  renderPlans();
  renderTeam();
}

initializeApp();
     
