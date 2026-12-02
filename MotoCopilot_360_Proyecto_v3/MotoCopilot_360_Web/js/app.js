/* ==========================================================================
   MOTOCOPILOT 360 - LOGICA INTERACTIVA, GRAFICAS Y LOGIN DE USUARIO (app.js)
   ========================================================================== */

const API_BASE_URL = 'http://localhost:3000';

// 1. MENU MOVIL
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// 2. GRAFICAS OFICIALES INEGI (Chart.js)
Chart.defaults.color = '#94a3b8';
Chart.defaults.font.family = "'Segoe UI', system-ui, sans-serif";

const datasetsInegi = {
    total: {
        label: 'Total Eventos Viales Nacionales (INEGI ATUS)',
        data: [340415, 377231, 381048, 374949, 380391],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.15)'
    },
    volcaduras: {
        label: 'Volcaduras y Perdida de Control Nacional',
        data: [10046, 10911, 11449, 13371, 15412],
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245, 158, 11, 0.15)'
    },
    puebla: {
        label: 'Eventos Viales Registrados en Puebla',
        data: [7672, 12421, 13423, 12920, 12221],
        borderColor: '#38bdf8',
        backgroundColor: 'rgba(56, 189, 248, 0.15)'
    }
};

const ctxTrend = document.getElementById('inegiTrendChart').getContext('2d');
let trendChart = new Chart(ctxTrend, {
    type: 'line',
    data: {
        labels: ['2021', '2022', '2023', '2024', '2025'],
        datasets: [{
            label: datasetsInegi.total.label,
            data: datasetsInegi.total.data,
            borderColor: datasetsInegi.total.borderColor,
            backgroundColor: datasetsInegi.total.backgroundColor,
            borderWidth: 3,
            pointBackgroundColor: '#070b14',
            pointBorderWidth: 3,
            pointRadius: 5,
            fill: true,
            tension: 0.35
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: true, labels: { color: '#e2e8f0', font: { size: 12 } } }
        },
        scales: {
            y: {
                grid: { color: 'rgba(51, 65, 85, 0.4)' },
                ticks: { callback: value => value.toLocaleString() }
            },
            x: {
                grid: { display: false }
            }
        }
    }
});

function updateMainChart() {
    const selected = document.getElementById('chart-selector').value;
    const current = datasetsInegi[selected];
    trendChart.data.datasets[0].label = current.label;
    trendChart.data.datasets[0].data = current.data;
    trendChart.data.datasets[0].borderColor = current.borderColor;
    trendChart.data.datasets[0].backgroundColor = current.backgroundColor;
    trendChart.update();
}

const ctxStates = document.getElementById('inegiStatesChart').getContext('2d');
new Chart(ctxStates, {
    type: 'bar',
    data: {
        labels: ['Guanajuato', 'Nuevo Leon', 'Yucatan', 'Edo. Mexico', 'Michoacan'],
        datasets: [{
            label: 'Accidentes en Motocicleta (2025)',
            data: [9433, 7985, 6726, 6436, 6013],
            backgroundColor: [
                'rgba(16, 185, 129, 0.85)',
                'rgba(56, 189, 248, 0.85)',
                'rgba(168, 85, 247, 0.85)',
                'rgba(245, 158, 11, 0.85)',
                'rgba(239, 68, 68, 0.85)'
            ],
            borderRadius: 6
        }]
    },
    options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false }
        },
        scales: {
            x: {
                grid: { color: 'rgba(51, 65, 85, 0.4)' },
                ticks: { callback: value => value.toLocaleString() }
            },
            y: {
                grid: { display: false },
                ticks: { color: '#e2e8f0', font: { size: 11 } }
            }
        }
    }
});

// 3. INTERACTIVIDAD DEL PLANO DEL CASCO
const helmetParts = [
    {
        badge: "NODO 01 // NUCLEO INERCIAL",
        icon: "fa-solid fa-satellite-dish text-emerald-400",
        title: "Unidad Inercial IMU de 6 Ejes y Telemetria",
        desc: "Integrado en la zona superior entre la calota de fibra y el recubrimiento EPS. Mide fuerzas G, aceleracion angular y cambios bruscos de trayectoria para activar el protocolo de emergencia automaticamente si el piloto sufre una caida.",
        spec1: "Bluetooth Low Energy 5.3",
        spec2: "Hasta 35 horas continuas",
        spec3: "Certificacion IPX7 Hermetica"
    },
    {
        badge: "NODO 02 // VISIBILIDAD ACTIVA",
        icon: "fa-solid fa-lightbulb text-red-400",
        title: "Matriz LED Trasera de Frenado Inteligente",
        desc: "Modulo luminico de alta intensidad alojado en la parte posterior del casco. Se enciende automaticamente al detectar desaceleracion brusca, elevando la senal de frenado a la linea visual directa de los automovilistas.",
        spec1: "LEDs Alta Visibilidad Nocturna",
        spec2: "Disparo por Acelerometro",
        spec3: "Modos: Fijo / Destello / SOS"
    },
    {
        badge: "NODO 03 // COMUNICACION Y SOS",
        icon: "fa-solid fa-tower-broadcast text-cyan-400",
        title: "Controlador Lateral y Boton Fisico SOS",
        desc: "Interfaz ergonomica disenada para manipularse con guantes de proteccion. Permite activar una alerta manual de emergencia al instante, responder llamadas o enlazar comunicacion grupal.",
        spec1: "Bluetooth 5.3 / Mesh 3.0",
        spec2: "Alcance hasta 2.0 km",
        spec3: "Boton SOS de Accion Rapida"
    },
    {
        badge: "NODO 04 // CAPTURA DE VOZ",
        icon: "fa-solid fa-microphone-lines text-purple-400",
        title: "Microfono con Supresion de Ruido por IA",
        desc: "Ubicado estrategicamente en la mentonera interna. Filtra el ruido aerodinamico del viento y el motor a velocidades de carretera para ejecutar comandos de voz limpios en situaciones criticas.",
        spec1: "Filtro Acustico Direccional",
        spec2: "Asistente de Voz Manos Libres",
        spec3: "Integracion Interna Oculta"
    },
    {
        badge: "NODO 05 // ASISTENCIA VISUAL",
        icon: "fa-solid fa-display text-amber-400",
        title: "Modulo Optico HUD (Head-Up Display)",
        desc: "Proyector compacto adaptable al visor que despliega indicaciones de ruta GPS, velocidad y alertas de proximidad en el borde del campo visual sin distraer la vista del camino.",
        spec1: "Sensor de Brillo Ambiental",
        spec2: "Navegacion GPS Sincronizada",
        spec3: "Optica Antirreflejo HD"
    }
];

function selectPart(index) {
    const part = helmetParts[index];
    document.getElementById('part-badge').textContent = part.badge;
    document.getElementById('part-icon').className = part.icon + " text-2xl";
    document.getElementById('part-title').textContent = part.title;
    document.getElementById('part-desc').textContent = part.desc;
    document.getElementById('part-spec1').textContent = part.spec1;
    document.getElementById('part-spec2').textContent = part.spec2;
    document.getElementById('part-spec3').textContent = part.spec3;
}

// 4. FILTRO DEL CATALOGO
function filterProducts(category, clickedBtn) {
    const cards = document.querySelectorAll('.product-card');
    const buttons = document.querySelectorAll('.filter-btn');

    buttons.forEach(btn => {
        btn.classList.remove('bg-emerald-500', 'text-slate-950');
        btn.classList.add('bg-slate-800', 'text-slate-300');
    });
    clickedBtn.classList.remove('bg-slate-800', 'text-slate-300');
    clickedBtn.classList.add('bg-emerald-500', 'text-slate-950');

    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

// 5. MODAL DE FICHA TECNICA
function openSpecsModal(title, description) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').textContent = description;
    document.getElementById('specs-modal').classList.remove('hidden');
}

function closeSpecsModal() {
    document.getElementById('specs-modal').classList.add('hidden');
}

// 6. REGISTRO E INICIO DE SESION VIA API (CON RESPALDO LOCAL SI LA API NO ESTA LEVANTADA)
function getLocalUsers() {
    const defaultUsers = [
        { id_usuario: 1, nombre_usuario: "piloto360", password: "123456" },
        { id_usuario: 2, nombre_usuario: "admin_mc360", password: "admin2026" }
    ];
    try {
        const saved = JSON.parse(localStorage.getItem('mc360_local_users') || '[]');
        return [...defaultUsers, ...saved];
    } catch {
        return defaultUsers;
    }
}

function saveLocalUser(nombre_usuario, password) {
    const saved = JSON.parse(localStorage.getItem('mc360_local_users') || '[]');
    saved.push({ id_usuario: Date.now(), nombre_usuario, password });
    localStorage.setItem('mc360_local_users', JSON.stringify(saved));
}

function switchAuthTab(tab) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const tabLoginBtn = document.getElementById('tab-login-btn');
    const tabRegisterBtn = document.getElementById('tab-register-btn');
    const modalTitle = document.getElementById('auth-modal-title');
    document.getElementById('login-feedback').classList.add('hidden');

    if (tab === 'register') {
        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');
        modalTitle.textContent = 'Crear Cuenta';

        tabRegisterBtn.classList.add('bg-cyan-500', 'text-slate-950');
        tabRegisterBtn.classList.remove('text-slate-400', 'hover:text-white');

        tabLoginBtn.classList.remove('bg-emerald-500', 'text-slate-950');
        tabLoginBtn.classList.add('text-slate-400', 'hover:text-white');
    } else {
        registerForm.classList.add('hidden');
        loginForm.classList.remove('hidden');
        modalTitle.textContent = 'Iniciar Sesion';

        tabLoginBtn.classList.add('bg-emerald-500', 'text-slate-950');
        tabLoginBtn.classList.remove('text-slate-400', 'hover:text-white');

        tabRegisterBtn.classList.remove('bg-cyan-500', 'text-slate-950');
        tabRegisterBtn.classList.add('text-slate-400', 'hover:text-white');
    }
}

function openLoginModal() {
    updateSessionUI();
    switchAuthTab('login');
    document.getElementById('login-modal').classList.remove('hidden');
}

function closeLoginModal() {
    document.getElementById('login-modal').classList.add('hidden');
}

function showLoginFeedback(message, isError = true) {
    const feedback = document.getElementById('login-feedback');
    feedback.textContent = message;
    feedback.className = isError
        ? "text-xs p-3 rounded-lg mb-4 bg-red-500/15 border border-red-500/40 text-red-300"
        : "text-xs p-3 rounded-lg mb-4 bg-emerald-500/15 border border-emerald-500/40 text-emerald-300";
    feedback.classList.remove('hidden');
}

async function handleRegister(e) {
    e.preventDefault();
    const nombre_usuario = document.getElementById('register-username').value.trim();
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-password-confirm').value;

    if (password !== confirmPassword) {
        showLoginFeedback('Las contrasenas no coinciden.', true);
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/api/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre_usuario, password })
        });

        const data = await response.json();

        if (!response.ok || !data.ok) {
            showLoginFeedback(data.message || 'No se pudo crear la cuenta.', true);
            return;
        }

        localStorage.setItem('mc360_logged_user', data.user.nombre_usuario);
        document.getElementById('register-form').reset();
        updateSessionUI();
    } catch (error) {
        // Respaldo local si la API aun no esta levantada
        const users = getLocalUsers();
        const exists = users.some(u => u.nombre_usuario.toLowerCase() === nombre_usuario.toLowerCase());
        if (exists) {
            showLoginFeedback('Ese nombre de usuario ya existe.', true);
            return;
        }

        saveLocalUser(nombre_usuario, password);
        localStorage.setItem('mc360_logged_user', nombre_usuario);
        document.getElementById('register-form').reset();
        updateSessionUI();
    }
}

async function handleLogin(e) {
    e.preventDefault();
    const nombre_usuario = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;

    try {
        const response = await fetch(`${API_BASE_URL}/api/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre_usuario, password })
        });

        const data = await response.json();

        if (!response.ok || !data.ok) {
            showLoginFeedback(data.message || 'Nombre de usuario o contrasena incorrectos.', true);
            return;
        }

        localStorage.setItem('mc360_logged_user', data.user.nombre_usuario);
        document.getElementById('login-form').reset();
        updateSessionUI();
    } catch (error) {
        const users = getLocalUsers();
        const demoUser = users.find(
            u => u.nombre_usuario.toLowerCase() === nombre_usuario.toLowerCase() && u.password === password
        );

        if (!demoUser) {
            showLoginFeedback('Nombre de usuario o contrasena incorrectos.', true);
            return;
        }

        localStorage.setItem('mc360_logged_user', demoUser.nombre_usuario);
        document.getElementById('login-form').reset();
        updateSessionUI();
    }
}

function logoutUser() {
    localStorage.removeItem('mc360_logged_user');
    updateSessionUI();
}

function updateSessionUI() {
    const activeUsername = localStorage.getItem('mc360_logged_user');
    const authForms = document.getElementById('auth-forms-container');
    const sessionBox = document.getElementById('active-session-container');
    const cornerBtnText = document.getElementById('login-btn-text');

    if (activeUsername) {
        authForms.classList.add('hidden');
        sessionBox.classList.remove('hidden');
        document.getElementById('session-username').textContent = activeUsername;
        cornerBtnText.textContent = activeUsername;
    } else {
        authForms.classList.remove('hidden');
        sessionBox.classList.add('hidden');
        cornerBtnText.textContent = "Iniciar Sesion";
    }
}

document.addEventListener('DOMContentLoaded', updateSessionUI);
