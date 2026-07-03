/* ==========================================================================
   DIGITAL TERMINAL - LOGIC ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. SYSTEM CLOCK ---
    function updateClock() {
        const clockEl = document.getElementById('digital-clock');
        if (!clockEl) return;
        const now = new Date();
        let hours = now.getHours();
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12; // the hour '0' should be '12'
        const hoursStr = String(hours).padStart(2, '0');
        
        clockEl.textContent = `${hoursStr}:${minutes}:${seconds} ${ampm}`;
    }
    setInterval(updateClock, 1000);
    updateClock();

    // --- 2. DIGITAL GATE TUNNEL CANVAS ANIMATION (Index page only) ---
    const canvas = document.getElementById('tunnel-canvas');
    let animationId;
    let speedMultiplier = 1.0;

    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const maxParticles = 120;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        for (let i = 0; i < maxParticles; i++) {
            particles.push({
                x: (Math.random() - 0.5) * 2.0,
                y: (Math.random() - 0.5) * 2.0,
                z: Math.random() * 2.0 + 0.1,
                color: Math.random() > 0.3 ? '#00f0ff' : '#ffb700',
                size: Math.random() * 2 + 1
            });
        }

        function animateTunnel() {
            ctx.fillStyle = 'rgba(3, 6, 12, 0.15)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.z -= 0.008 * speedMultiplier;

                if (p.z <= 0) {
                    p.z = 2.0;
                    p.x = (Math.random() - 0.5) * 2.0;
                    p.y = (Math.random() - 0.5) * 2.0;
                }

                const k = 400 / p.z;
                const px = p.x * k + centerX;
                const py = p.y * k + centerY;

                const trailK = 400 / (p.z + 0.04 * speedMultiplier);
                const prevPx = p.x * trailK + centerX;
                const prevPy = p.y * trailK + centerY;

                if (px >= 0 && px <= canvas.width && py >= 0 && py <= canvas.height) {
                    ctx.beginPath();
                    ctx.strokeStyle = p.color;
                    ctx.lineWidth = p.size * (2.0 - p.z) * 0.7;
                    ctx.moveTo(prevPx, prevPy);
                    ctx.lineTo(px, py);
                    ctx.stroke();
                }
            }

            animationId = requestAnimationFrame(animateTunnel);
        }
        animateTunnel();
    }

    // --- 3. BOOT TERMINAL SIMULATION (Index page only) ---
    const bootLog = document.getElementById('boot-log');
    if (bootLog) {
        const chargeBtn = document.getElementById('charge-button');

        const logs = [
            { text: "> ESTABLECIENDO ENLACE CON TERMINAL DATS...", delay: 400 },
            { text: "> ACCEDIENDO AL SERVIDOR CENTRAL... COMPLETO.", delay: 800 },
            { text: "> COMPROBANDO ESTADO DEL HOST YGGDRASILL... [EN LÍNEA]", delay: 1300 },
            { text: "> COMPROBANDO SERVIDOR SECUNDARIO HOMEROS... [STANDBY]", delay: 1700 },
            { text: "> ANALIZANDO SEÑAL DIMENSIONAL... COMPATIBLE.", delay: 2100 },
            { text: "> BUSCANDO FIRMA DE DIGISOUL...", delay: 2500 },
            { text: "> FIRMA DETECTADA: [TAMER COMPATIBLE IDENTIFICADO]", delay: 2900 },
            { text: "> ESTABILIZANDO DIGITAL GATEWAY... 100%", delay: 3300 },
            { text: "> SISTEMA LISTO PARA TRÁNSITO.", delay: 3600 },
            { text: "> [ALERTA DATS]: CARGUE SU DIGISOUL PARA INICIAR EL SALTO DIMENSIONAL...", delay: 4000, color: 'text-yellow' }
        ];

        logs.forEach((log) => {
            setTimeout(() => {
                const p = document.createElement('p');
                p.className = `log-line ${log.color || ''}`;
                p.innerHTML = log.text;
                bootLog.appendChild(p);
                bootLog.scrollTop = bootLog.scrollHeight;

                if (log.delay === 4000) {
                    chargeBtn.classList.remove('disabled');
                    chargeBtn.disabled = false;
                }
            }, log.delay);
        });

        chargeBtn.addEventListener('click', () => {
            speedMultiplier = 15.0;
            chargeBtn.innerHTML = '<span class="btn-text"><i class="fa-solid fa-spinner fa-spin"></i> ENTRANDO AL PORTAL...</span>';
            chargeBtn.classList.add('disabled');
            chargeBtn.disabled = true;

            const rings = document.querySelectorAll('.gate-ring');
            rings.forEach(ring => {
                ring.style.transform = 'scale(5)';
                ring.style.opacity = '0';
            });

            const p = document.createElement('p');
            p.className = 'log-line text-red';
            p.innerHTML = '> CORRIENTE DE DATOS AL 800%... DIGISOUL CHARGE EXTRA!';
            bootLog.appendChild(p);
            bootLog.scrollTop = bootLog.scrollHeight;

            setTimeout(() => {
                const overlay = document.getElementById('digital-gate-overlay');
                const appContainer = document.getElementById('app-container');

                overlay.style.background = '#ffffff';
                overlay.style.opacity = '0';

                setTimeout(() => {
                    overlay.classList.add('warp-speed-active');
                    appContainer.classList.remove('hidden');
                    if (animationId) cancelAnimationFrame(animationId);
                }, 800);
            }, 1500);
        });
    }

    // --- 5. SIDEBAR NAVIGATION & VIEWS ---
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');

    function switchSection(targetId) {
        // Update active class on nav
        navItems.forEach(item => {
            if (item.getAttribute('data-target') === targetId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Switch visible section
        sections.forEach(section => {
            if (section.id === targetId) {
                section.classList.add('active');
            } else {
                section.classList.remove('active');
            }
        });

        // Scroll back to top of main viewport
        document.querySelector('.content-viewport').scrollTop = 0;
    }

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const target = item.getAttribute('data-target');
            switchSection(target);
        });
    });

    // Shortcut boxes routing
    const shortcuts = document.querySelectorAll('.shortcut-box');
    shortcuts.forEach(box => {
        box.addEventListener('click', () => {
            const destination = box.getAttribute('data-go');
            switchSection(destination);
        });
    });

    // --- 6. FACTION TABS (GODS SECTION) ---
    const factionBtns = document.querySelectorAll('.faction-tab-btn');
    const factionContents = document.querySelectorAll('.faction-tab-content');

    factionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetFaction = btn.getAttribute('data-faction');
            
            factionBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            factionContents.forEach(content => {
                if (content.id === `faction-${targetFaction}`) {
                    content.classList.add('active');
                } else {
                    content.classList.remove('active');
                }
            });
        });
    });

    // --- 7. WIKI SEARCH LOGIC ---
    const searchInput = document.getElementById('wiki-search-input');
    const clearSearchBtn = document.getElementById('search-clear-btn');
    const cards = document.querySelectorAll('.card, .timeline-card, .shortcut-box');

    // Cache original HTML to restore structure when clearing highlights
    cards.forEach(card => {
        card.setAttribute('data-original-html', card.innerHTML);
    });

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();

        if (query.length > 0) {
            clearSearchBtn.classList.remove('hidden');
        } else {
            clearSearchBtn.classList.add('hidden');
        }

        filterContent(query);
    });

    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        clearSearchBtn.classList.add('hidden');
        filterContent('');
    });


    // Restore shortcut click listeners on search filter, as card.innerHTML override might destroy bindings
    // Since shortcuts are navigated on click, we delegate from a container or re-bind.
    // Let's modify filterContent to re-bind click events for shortcut boxes if they are updated
    function rebindShortcuts() {
        const freshShortcuts = document.querySelectorAll('.shortcut-box');
        freshShortcuts.forEach(box => {
            box.addEventListener('click', () => {
                const destination = box.getAttribute('data-go');
                switchSection(destination);
            });
        });
    }

    function filterContent(query) {
        cards.forEach(card => {
            // Restore original HTML first to remove old highlights and restore formatting tags
            card.innerHTML = card.getAttribute('data-original-html');
            
            const textContent = card.textContent.toLowerCase();
            
            if (query === '') {
                card.style.display = '';
            } else if (textContent.includes(query)) {
                card.style.display = '';
                highlightText(card, query);
            } else {
                card.style.display = 'none';
            }
        });
        rebindShortcuts(); // Rebind since shortcut HTML was restored
    }

    function highlightText(element, query) {
        const textElements = element.querySelectorAll('p, h3, h4, h5, strong, li');
        textElements.forEach(el => {
            const originalText = el.textContent;
            const index = originalText.toLowerCase().indexOf(query);
            if (index !== -1) {
                const regex = new RegExp(`(${escapeRegExp(query)})`, 'gi');
                el.innerHTML = originalText.replace(regex, '<span class="search-highlight">$1</span>');
            }
        });
    }

    function escapeRegExp(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    // --- 8. DIGITAL ANALYZER WIDGET LOGIC ---
    const scanTrigger = document.getElementById('scan-trigger');
    const analyzerDisplay = document.getElementById('analyzer-display');
    
    // Digimon dataset for simulation
    const digimonData = [
        {
            name: "SHINEGREYMON",
            level: "Mega / Hiper",
            type: "Vacuna / Dragon de Luz",
            attack: "Glorious Burst",
            lore: "Combate concentrando el poder solar. Compañero de Marcus Damon en DATS."
        },
        {
            name: "MIRAGEGAOGAMAN",
            level: "Mega",
            type: "Datos / Bestia Caballero",
            attack: "Double Crescent Mirage",
            lore: "Cuerpo cubierto de armadura de metal cromado. Compañero de Thomas H. Norstein."
        },
        {
            name: "ROSEMON",
            level: "Mega",
            type: "Datos / Hada",
            attack: "Forbidden Temptation",
            lore: "Reina de las flores, hermosa y letal. Compañera de Yoshino Fujieda."
        },
        {
            name: "RAVEMON",
            level: "Mega",
            type: "Vacuna / Cyborg Alado",
            attack: "Spiral Raven Claw",
            lore: "Posee un ala metálica. Guardián veloz. Compañero de Keenan Crier."
        },
        {
            name: "ALPHAMON",
            level: "Mega",
            type: "Vacuna / Caballero Santo",
            attack: "Digitalize of Soul",
            lore: "El Royal Knight del fin. No aparece a menos que sea una emergencia absoluta."
        },
        {
            name: "OMEGAMON",
            level: "Mega",
            type: "Vacuna / Caballero Santo",
            attack: "Garuru Cannon / Grey Sword",
            lore: "Nacido de la fusión de voluntades de WarGreymon y MetalGarurumon."
        },
        {
            name: "BEELZEMON",
            level: "Mega",
            type: "Virus / Señor Demonio",
            attack: "Double Impact",
            lore: "Representa la Gula. Un pistolero solitario que vigila el Área Oscura."
        },
        {
            name: "LUCEMON",
            level: "Novato / Ángel",
            type: "Vacuna / Ángel",
            attack: "Grand Cross",
            lore: "Descendió al mundo digital antiguo para traer orden, pero terminó corrompido."
        },
        {
            name: "APOLLOMON",
            level: "Mega",
            type: "Datos / Dios Divino",
            attack: "Sol Blaster",
            lore: "Uno de los Olympos XII. Gobierna sobre el calor y la justicia del sol."
        },
        {
            name: "DIANAMON",
            level: "Mega",
            type: "Datos / Dios Divino",
            attack: "Goodnight Moon",
            lore: "Miembro de los Olympos XII. Controla el hielo y la luz de la luna."
        }
    ];

    let isScanning = false;

    scanTrigger.addEventListener('click', () => {
        if (isScanning) return;
        isScanning = true;

        // Visual feedback
        scanTrigger.style.pointerEvents = 'none';
        scanTrigger.innerHTML = '<i class="fa-solid fa-sync fa-spin"></i> ESCANEANDO...';
        
        analyzerDisplay.innerHTML = `
            <p class="text-cyan">> INICIANDO LECTOR DE CÓDIGO...</p>
            <p class="text-cyan">> EXTRAYENDO DIGISOUL...</p>
            <div class="progress-bar-scan"></div>
        `;

        // Add temporary scanning bar style dynamic inject
        const style = document.createElement('style');
        style.id = 'scan-progress-style';
        style.innerHTML = `
            .progress-bar-scan {
                height: 4px;
                background-color: var(--accent-cyan);
                width: 0%;
                margin-top: 8px;
                border-radius: 2px;
                box-shadow: 0 0 8px var(--accent-cyan);
                animation: scan-bar 1.5s forwards linear;
            }
            @keyframes scan-bar {
                to { width: 100%; }
            }
        `;
        document.head.appendChild(style);

        // Finish scan after 1.6s
        setTimeout(() => {
            // Clean up style
            const styleEl = document.getElementById('scan-progress-style');
            if (styleEl) styleEl.remove();

            // Select random Digimon
            const randomDigi = digimonData[Math.floor(Math.random() * digimonData.length)];

            analyzerDisplay.innerHTML = `
                <p class="text-yellow">> ESCANEO COMPLETO</p>
                <p class="text-cyan font-mono" style="font-weight:bold; margin-top:2px;">${randomDigi.name}</p>
                <p class="text-sm">NIVEL: ${randomDigi.level}</p>
                <p class="text-sm">TIPO: ${randomDigi.type}</p>
                <p class="text-sm">ATAQUE: ${randomDigi.attack}</p>
                <p class="display-hint mt-2">${randomDigi.lore}</p>
            `;

            // Reset button
            scanTrigger.style.pointerEvents = 'auto';
            scanTrigger.innerHTML = '<span class="sensor-glow"></span><i class="fa-solid fa-fingerprint"></i> ESCANEAR';
            isScanning = false;
        }, 1600);
    });

    // --- 9. HOST SERVER SWITCH ENGINE ---
    const serverSwitchBtn = document.getElementById('server-switch-btn');
    const appContainer = document.getElementById('app-container');
    const hostStatusVal = document.querySelector('.system-status-bar .status-item:nth-child(1) .status-value');
    const portalStatusVal = document.querySelector('.system-status-bar .status-item:nth-child(3) .status-value');

    let currentServer = 'yggdrasill';

    if (serverSwitchBtn) {
        serverSwitchBtn.addEventListener('click', () => {
            window.location.href = 'homeros.html';
        });
    }

});

