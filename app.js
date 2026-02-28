// Safe LocalStorage Wrapper
const storage = {
  get: (key, fallback) => {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (e) {
      console.warn('Storage Error:', e);
      return fallback;
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn('Storage Error:', e);
    }
  },
  getObject: (key, fallback) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : fallback;
    } catch (e) {
      console.warn('Storage Error:', e);
      return fallback;
    }
  },
  setObject: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('Storage Error:', e);
    }
  }
};

const data = window.APP_DATA;

// State Management
let currentState = {
  theme: storage.get('theme', 'dark'),
  currentExercise: null, // Initialized in init()
  activeTab: 'html',
  codeSamples: storage.getObject('codeSamples', {}),
  completed: storage.getObject('completed', [])
};

// DOM Elements
const body = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const exerciseList = document.getElementById('exercise-list');
const projectList = document.getElementById('project-list');
const currentTitle = document.getElementById('current-title');
const lessonDescription = document.getElementById('lesson-description');
const projectContext = document.getElementById('project-context');
const codeEditor = document.getElementById('code-editor');
const previewFrame = document.getElementById('preview-frame');
const runBtn = document.getElementById('btn-run');
const resetBtn = document.getElementById('btn-reset');
const completeBtn = document.getElementById('btn-complete');
const tabBtns = document.querySelectorAll('.tab-btn');
const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menu-toggle');
const cheatBtn = document.getElementById('btn-cheatsheet');
const viewLesson = document.getElementById('view-lesson');
const viewCheat = document.getElementById('view-cheatsheet');
const cheatSearch = document.getElementById('cheat-search');
const cheatContent = document.getElementById('cheat-content');
const mainProgress = document.getElementById('main-progress');
const sidebarFilter = document.getElementById('sidebar-filter');
const clearConsoleBtn = document.getElementById('btn-clear-console');
const copyConsoleBtn = document.getElementById('btn-copy-console');
const fullscreenBtn = document.getElementById('btn-fullscreen');
const consoleOutput = document.getElementById('console-output');

// Global Error Handler for Mobile Feedback
window.onerror = function (msg, url, line) {
  if (currentTitle) {
    currentTitle.textContent = "Error de Carga";
    currentTitle.style.color = "var(--danger)";
  }
  console.error("Global Error:", msg, "at", url, ":", line);
  return false;
};

// Initialization
function init() {
  if (!data) {
    currentTitle.textContent = "Error: Datos no cargados";
    return;
  }

  currentState.currentExercise = data.exercises[0];

  setTheme(currentState.theme);
  renderExerciseList();
  renderProjectList();
  loadExercise(currentState.currentExercise);
  renderCheatSheet();
  updateProgress();

  // Event Listeners
  themeToggle.addEventListener('click', toggleTheme);
  runBtn.addEventListener('click', runCode);
  resetBtn.addEventListener('click', resetCode);
  completeBtn.addEventListener('click', completeExercise);
  menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
  cheatBtn.addEventListener('click', showCheatSheet);

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      switchTab(btn.dataset.file);
    });
  });

  cheatSearch.addEventListener('input', (e) => {
    renderCheatSheet(e.target.value);
  });

  sidebarFilter.addEventListener('input', (e) => {
    renderExerciseList(e.target.value);
    renderProjectList(e.target.value);
  });

  clearConsoleBtn.addEventListener('click', () => {
    consoleOutput.innerHTML = '';
  });

  copyConsoleBtn.addEventListener('click', () => {
    const text = consoleOutput.innerText;
    navigator.clipboard.writeText(text).then(() => {
      alert('Consola copiada al portapapeles');
    });
  });

  fullscreenBtn.addEventListener('click', () => {
    const previewSection = document.querySelector('.preview-section');
    previewSection.classList.toggle('fullscreen');
  });

  // Android Viewport Height Fix
  const setVh = () => {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  };
  window.addEventListener('resize', setVh);
  setVh();
}

function escapeHTML(str) {
  const p = document.createElement('p');
  p.textContent = str;
  return p.innerHTML;
}

// Theme Logic
function setTheme(theme) {
  body.setAttribute('data-theme', theme);
  storage.set('theme', theme);
  currentState.theme = theme;
}

function toggleTheme() {
  const newTheme = currentState.theme === 'dark' ? 'light' : 'dark';
  setTheme(newTheme);
}

// Exercise Logic
function renderExerciseList(filter = '') {
  exerciseList.innerHTML = '';
  data.exercises.forEach(ex => {
    const title = `${ex.category}: ${ex.title}`;
    if (filter && !title.toLowerCase().includes(filter.toLowerCase())) return;

    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.className = `nav-item ${currentState.currentExercise.id === ex.id ? 'active' : ''}`;
    if (currentState.completed.includes(ex.id)) btn.classList.add('completed');
    btn.textContent = title;
    btn.onclick = () => {
      viewCheat.classList.remove('active');
      viewLesson.classList.add('active');
      loadExercise(ex);
      if (window.innerWidth <= 1024) sidebar.classList.remove('open');
    };
    li.appendChild(btn);
    exerciseList.appendChild(li);
  });
}

function renderProjectList(filter = '') {
  projectList.innerHTML = '';
  data.projects.forEach(proj => {
    if (filter && !proj.title.toLowerCase().includes(filter.toLowerCase())) return;

    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.className = `nav-item ${currentState.currentExercise.id === proj.id ? 'active' : ''}`;
    if (currentState.completed.includes(proj.id)) btn.classList.add('completed');
    btn.textContent = proj.title;
    btn.onclick = () => {
      viewCheat.classList.remove('active');
      viewLesson.classList.add('active');
      loadExercise(proj);
      if (window.innerWidth <= 1024) sidebar.classList.remove('open');
    };
    li.appendChild(btn);
    projectList.appendChild(li);
  });
}

function loadExercise(exercise) {
  currentState.currentExercise = exercise;
  currentTitle.textContent = exercise.title;
  lessonDescription.innerHTML = `<h3>${exercise.category}</h3><p>${exercise.description}</p>`;
  if (exercise.exampleCode) {
    lessonDescription.innerHTML += `<div class="code-example"><strong>Ejemplo:</strong><pre><code>${escapeHTML(exercise.exampleCode)}</code></pre></div>`;
  }
  projectContext.innerHTML = exercise.projectContext;

  // Load saved or initial code
  const savedCode = currentState.codeSamples[exercise.id];
  const initialCode = exercise.initialCode;

  if (!savedCode) {
    currentState.codeSamples[exercise.id] = { ...initialCode };
  }

  switchTab(currentState.activeTab);
  renderExerciseList();
  renderProjectList();
  runCode();
}

function switchTab(tab) {
  currentState.activeTab = tab;
  tabBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.file === tab);
  });

  codeEditor.value = currentState.codeSamples[currentState.currentExercise.id][tab] || '';
}

// Live Preview / Run Code
function runCode() {
  const exerciseId = currentState.currentExercise.id;
  currentState.codeSamples[exerciseId][currentState.activeTab] = codeEditor.value;
  storage.setObject('codeSamples', currentState.codeSamples);

  const codes = currentState.codeSamples[exerciseId];
  const consoleOutput = document.getElementById('console-output');
  consoleOutput.innerHTML = ''; // Clear previous logs

  const previewContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <style>${codes.css}</style>
        </head>
        <body>
            ${codes.html}
            <script>
                (function() {
                    const originalLog = console.log;
                    console.log = function(...args) {
                        window.parent.postMessage({ type: 'log', data: args.join(' ') }, '*');
                        originalLog.apply(console, args);
                    };
                    window.onerror = function(msg, url, line) {
                        window.parent.postMessage({ type: 'error', data: msg + " (Línea: " + line + ")" }, '*');
                        return false;
                    };
                    try {
                        ${codes.js}
                    } catch (e) {
                        window.parent.postMessage({ type: 'error', data: e.message }, '*');
                    }
                })();
            <\/script>
        </body>
        </html>
    `;

  const blob = new Blob([previewContent], { type: 'text/html' });
  previewFrame.src = URL.createObjectURL(blob);
}

// Global listener for iframe messages
window.addEventListener('message', (event) => {
  const consoleOutput = document.getElementById('console-output');
  if (event.data.type === 'log') {
    const div = document.createElement('div');
    div.className = 'console-log';
    div.textContent = `> ${event.data.data}`;
    consoleOutput.appendChild(div);
  } else if (event.data.type === 'error') {
    const div = document.createElement('div');
    div.className = 'console-error';
    div.textContent = `✖ Error: ${event.data.data}`;
    consoleOutput.appendChild(div);
  }
  consoleOutput.scrollTop = consoleOutput.scrollHeight;
});

function resetCode() {
  if (confirm('¿Estás seguro de que quieres resetear este ejercicio?')) {
    currentState.codeSamples[currentState.currentExercise.id] = { ...currentState.currentExercise.initialCode };
    switchTab(currentState.activeTab);
    runCode();
  }
}

function completeExercise() {
  if (!currentState.completed.includes(currentState.currentExercise.id)) {
    currentState.completed.push(currentState.currentExercise.id);
    storage.setObject('completed', currentState.completed);
    updateProgress();
    renderExerciseList();
    renderProjectList();
    alert('🎉 ¡Excelente trabajo! Completado.');
  }
}

function updateProgress() {
  const total = data.exercises.length + data.projects.length;
  const count = currentState.completed.length;
  const perc = Math.round((count / total) * 100);
  mainProgress.style.width = `${perc}%`;
}

// Cheat Sheet Logic
function showCheatSheet() {
  viewLesson.classList.remove('active');
  viewCheat.classList.add('active');
  currentTitle.textContent = 'Cheat Sheet';
}

function renderCheatSheet(filter = '') {
  cheatContent.innerHTML = '';
  const grid = document.createElement('div');
  grid.className = 'cheat-grid';

  data.cheatsheet.forEach(cat => {
    const filteredItems = cat.items.filter(i =>
      i.name.toLowerCase().includes(filter.toLowerCase()) ||
      i.code.toLowerCase().includes(filter.toLowerCase())
    );

    if (filteredItems.length > 0) {
      const card = document.createElement('div');
      card.className = 'cheat-card';
      card.innerHTML = `<h4>${cat.category}</h4>`;

      filteredItems.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cheat-item';
        div.title = 'Clic para copiar código';
        div.innerHTML = `<span>${item.name}</span><code>${escapeHTML(item.code)}</code>`;

        div.onclick = () => {
          navigator.clipboard.writeText(item.code);
          const originalText = div.innerHTML;
          div.style.color = 'var(--accent)';
          setTimeout(() => {
            div.style.color = '';
          }, 500);
        };

        card.appendChild(div);
      });
      grid.appendChild(card);
    }
  });

  cheatContent.appendChild(grid);
}

init();
