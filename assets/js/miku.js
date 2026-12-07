// Joseph A.D (5803026009) Changes Added the logic of Miku. and changes on added Miku avatar logic. and remove some of word.
(async function initMikuWeb() {
    const peekerCanvas = document.getElementById('miku-peeker');
    const avatarCanvas = document.getElementById('miku-avatar');
    const canvas = peekerCanvas || avatarCanvas;
    if (!canvas) return;

    const isAvatarMode = !peekerCanvas && !!avatarCanvas;
    const isMobile = window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 768;

    const leftHand = document.getElementById('miku-hand-left');
    const rightHand = document.getElementById('miku-hand-right');
    const siteHeader = document.getElementById('site-header');
    const heroHeader = document.querySelector('.miku-hero-header');
    const heroTitle = document.getElementById('miku-hero-title');
    const mikuStage = document.getElementById('miku-stage');
    const chatbox = document.getElementById('miku-chatbox') || document.getElementById('miku-avatar-chatbox');
    // Easter Egg: Click the Vocaloid card 31 times (Aug 31 = Miku's Birthday)
    const vocaloidCard = document.querySelector('.comparison-card.vocaloid');
    if (vocaloidCard) {
        let vocaloidClicks = 0;

        vocaloidCard.addEventListener('click', () => {
            vocaloidClicks++;
            if (vocaloidClicks === 31) {
                vocaloidClicks = 0;
                if (chatbox) setChatboxText('Aug 31 Easter Egg unlocked!');
                window.open('https://youtu.be/3iUgKH8c7p4?si=4455NzA6Ed0-1XyE', '_blank', 'noopener,noreferrer');
            }
        });
    }
    
    // EDITABLE MIKU CHATBOX TEXT (Edit these messages)
    const mikuMessages = {
        welcome: 'Welcome to BEHIND THE VOICE! Move your hand around me!.',
        headerHover: 'BEHIND THE VOICE explores Vocaloid vs. AI-Generated Music!',
        lookLeft: 'Looking left — scroll down to explore the seminar details!',
        lookRight: 'Looking right — ready to join BEHIND THE VOICE?',
        touchMiku: [
            'Hallo My name is Hatsune Miku, How can i assist you today?',
            'Did you know? im a human made! not an ai.',
            'Remember every 31st of August, its My Birthday!'
        ],
        navHover: {
            home: 'Back to the Home page!',
            about: 'Learn more about the BEHIND THE VOICE seminar.',
            comparison: 'Compare Vocaloid and AI-Generated Music here!',
            speakers: 'Meet our speakers and check the event schedule.',
            contact: 'Got questions? Reach out to the committee here.',
            register: "Don't forget to sign up!"
        }
    };

    let chatSide = 'right';
    let isHoveringHeader = false;
    let chatHideTimer = null;

    function setChatboxText(text, duration = 3500) {
        if (!chatbox) return;
        chatbox.textContent = text;

        const stageH = mikuStage ? mikuStage.offsetHeight : window.innerHeight;
        if (isAvatarMode || window.scrollY < stageH * 0.45) {
            chatbox.classList.add('is-visible');
        }

        clearTimeout(chatHideTimer);
        chatHideTimer = setTimeout(() => {
            chatbox.classList.remove('is-visible');
        }, duration);
    }

    function setChatboxSide(side) {
        if (!chatbox || chatSide === side) return;
        chatSide = side;
        chatbox.classList.toggle('pos-left', side === 'left');
        chatbox.classList.toggle('pos-right', side === 'right');
    }

    if (chatbox) {
        if (!isAvatarMode) {
            setChatboxText(mikuMessages.welcome);
        }

        let clickIdx = -1;
        document.addEventListener('pointerdown', (e) => {
            if (e.target && e.target.closest('#miku-hero-title')) return;
            if (!mikuMessages.touchMiku || !mikuMessages.touchMiku.length) return;

            const rect = canvas.getBoundingClientRect();
            const insideMiku =
                e.clientX >= rect.left &&
                e.clientX <= rect.right &&
                e.clientY >= rect.top &&
                e.clientY <= rect.bottom;

            if (insideMiku) {
                clickIdx = (clickIdx + 1) % mikuMessages.touchMiku.length;
                setChatboxText(mikuMessages.touchMiku[clickIdx]);
            }
        });
    }

    if (heroTitle && chatbox) {
        heroTitle.addEventListener('mouseenter', () => {
            isHoveringHeader = true;
            setChatboxText(mikuMessages.headerHover);
        });
        heroTitle.addEventListener('mouseleave', () => {
            isHoveringHeader = false;
            setChatboxText(mikuMessages.welcome);
        });
        heroTitle.addEventListener('click', () => {
            setChatboxText(mikuMessages.headerHover);
        });
    }

    if (chatbox) {
        document.querySelectorAll('.nav-links a').forEach((link) => {
            link.addEventListener('mouseenter', () => {
                const href = (link.getAttribute('href') || '').toLowerCase();
                if (href.includes('registration')) setChatboxText(mikuMessages.navHover.register);
                else if (href.includes('about')) setChatboxText(mikuMessages.navHover.about);
                else if (href.includes('comparison')) setChatboxText(mikuMessages.navHover.comparison);
                else if (href.includes('speakers')) setChatboxText(mikuMessages.navHover.speakers);
                else if (href.includes('contact')) setChatboxText(mikuMessages.navHover.contact);
                else if (href.includes('index')) setChatboxText(mikuMessages.navHover.home);
            });
        });
    }

    // HOME PAGE SCROLL LOGIC (Only runs when .home-header exists)
    let scrollRaf = null;

    function updateScrollProgress() {
        scrollRaf = null;
        if (!mikuStage) return;

        const stageH = mikuStage.offsetHeight || window.innerHeight;
        const y = window.scrollY;

        const titleEnd = Math.max(160, stageH * 0.35);
        const titleProgress = Math.min(1, Math.max(0, y / titleEnd));

        const headerStart = Math.max(80, stageH * 0.22);
        const headerEnd = Math.max(headerStart + 140, stageH * 0.55);
        const headerProgress = Math.min(1, Math.max(0, (y - headerStart) / (headerEnd - headerStart)));

        if (heroHeader) {
            heroHeader.style.setProperty('--scroll-p', titleProgress.toFixed(3));
        }
        if (siteHeader && siteHeader.classList.contains('home-header')) {
            siteHeader.style.setProperty('--header-p', headerProgress.toFixed(3));
            siteHeader.classList.toggle('is-scrolled', headerProgress > 0.15);
        }
        if (chatbox && y >= stageH * 0.45) {
            clearTimeout(chatHideTimer);
            chatbox.classList.remove('is-visible');
        }
    }

    if (!isAvatarMode) {
        window.addEventListener('scroll', () => {
            if (!scrollRaf) {
                scrollRaf = requestAnimationFrame(updateScrollProgress);
            }
        }, { passive: true });
        updateScrollProgress();
    }

    const useCrispRender = !isMobile;
    const renderResolution = isMobile
        ? (isAvatarMode ? 1.25 : 1)
        : Math.min(window.devicePixelRatio || 1, 2);

    // LIVE2D MIKU SETUP (Peeker on index.html / Circular Avatar on sub-pages)
    PIXI.settings.MIPMAP_TEXTURES = useCrispRender ? PIXI.MIPMAP_MODES.ON : PIXI.MIPMAP_MODES.OFF;
    PIXI.settings.ROUND_PIXELS = false;

    const app = new PIXI.Application({
        view: canvas,
        autoStart: true,
        transparent: true,
        backgroundAlpha: 0,
        width: canvas.clientWidth || (isAvatarMode ? 112 : 1300),
        height: canvas.clientHeight || (isAvatarMode ? 112 : 680),
        resolution: renderResolution,
        autoDensity: true,
        antialias: useCrispRender,
        powerPreference: isMobile ? 'low-power' : 'high-performance'
    });

    if (isMobile && app.ticker) {
        app.ticker.maxFPS = 30;
    }

    canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        if (app.ticker) app.ticker.stop();
    }, false);

    document.addEventListener('visibilitychange', () => {
        if (!app.ticker) return;
        if (document.hidden) app.ticker.stop();
        else app.ticker.start();
    });

    const modelPath = './assets/Asset Vtuber ( Interactive Web )/RetrynowMiku/VTS Model File/RetrynowMiku.model3.json';

    const avatarConfig = isMobile
        ? { cutoff: 0.22, offsetY: 0.055 } // Mobile: head + full bow
        : { cutoff: 0.22, offsetY: 0.055 }; // Computer: head + full bow

    const poseState = {
        cutoff: isAvatarMode ? avatarConfig.cutoff : 0.31,
        r0: -26,
        r1: 14,
        l0: 26,
        l1: -14
    };

    function updateHandPositions(canvasW, canvasH) {
        if (isAvatarMode || !leftHand || !rightHand) return;
        const w = canvasW || canvas.clientWidth || window.innerWidth;
        const h = canvasH || canvas.clientHeight || 500;
        const spread = Math.min(w * 0.36, h * 0.34);

        leftHand.style.left = `calc(50% - ${spread}px)`;
        rightHand.style.left = `calc(50% + ${spread}px)`;
    }

    try {
        await new Promise((resolve) => {
            if (window.requestIdleCallback) {
                window.requestIdleCallback(resolve, { timeout: 300 });
            } else {
                setTimeout(resolve, 40);
            }
        });

        const model = await PIXI.live2d.Live2DModel.from(modelPath, {
            autoInteract: false
        });

        app.stage.addChild(model);
        model.anchor.set(0.5, 0);

        const widthStretch = isAvatarMode ? 1.0 : 1.12;
        let lastCanvasW = 0;
        let lastCanvasH = 0;
        let layoutRetries = 0;

        function layoutMiku() {
            const rect = canvas.getBoundingClientRect();
            const canvasW = Math.round(rect.width);
            const canvasH = Math.round(rect.height);

            if (!canvasW || !canvasH) {
                if (layoutRetries < 30) {
                    layoutRetries++;
                    requestAnimationFrame(layoutMiku);
                }
                return;
            }
            layoutRetries = 0;

            if (canvasW === lastCanvasW && canvasH === lastCanvasH) return;
            lastCanvasW = canvasW;
            lastCanvasH = canvasH;

            app.renderer.resolution = renderResolution;
            app.renderer.resize(canvasW, canvasH);

            const nativeHeight = model.internalModel.originalHeight || model.height;
            const fullTargetHeight = canvasH / poseState.cutoff;
            const baseScale = fullTargetHeight / nativeHeight;

            model.scale.set(baseScale * widthStretch, baseScale);
            model.x = canvasW / 2;
            model.y = isAvatarMode ? -fullTargetHeight * avatarConfig.offsetY : -canvasH * 0.05;
            updateHandPositions(canvasW, canvasH);
        }

        layoutMiku();

        const observeTarget = (!isAvatarMode && mikuStage) ? mikuStage : canvas;
        if (typeof IntersectionObserver !== 'undefined' && observeTarget) {
            const stageObserver = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting && !document.hidden) {
                    app.ticker.start();
                } else {
                    app.ticker.stop();
                }
            }, { threshold: 0.02 });
            stageObserver.observe(observeTarget);
        }

        window.addEventListener('resize', () => {
            layoutMiku();
            if (!isAvatarMode) updateScrollProgress();
        });

        if (typeof ResizeObserver !== 'undefined') {
            const ro = new ResizeObserver(() => layoutMiku());
            ro.observe(canvas);
        }

        // 360-degree eye & head tracking (Mouse + Mobile Touch)
        if (model.internalModel.focusController) {
            model.internalModel.focusController.update = () => {};
        }

        let targetNormX = 0;
        let targetNormY = 0;
        let currentNormX = 0;
        let currentNormY = 0;

        function updatePointerTarget(clientX, clientY) {
            const rect = canvas.getBoundingClientRect();
            const mikuEyeX = rect.left + rect.width * 0.5;
            const mikuEyeY = rect.top + rect.height * 0.36;

            const dx = clientX - mikuEyeX;
            const dy = clientY - mikuEyeY;

            const rangeX = Math.max(window.innerWidth * 0.45, 220);
            const rangeY = Math.max(window.innerHeight * 0.4, 180);

            targetNormX = Math.max(-1, Math.min(1, dx / rangeX));
            targetNormY = Math.max(-1, Math.min(1, dy / rangeY));

            // Move chatbox left or right to follow where Miku is looking
            if (!isAvatarMode && chatbox && !isMobile) {
                if (targetNormX > 0.12 && chatSide !== 'right') {
                    setChatboxSide('right');
                    if (!isHoveringHeader) setChatboxText(mikuMessages.lookRight);
                } else if (targetNormX < -0.12 && chatSide !== 'left') {
                    setChatboxSide('left');
                    if (!isHoveringHeader) setChatboxText(mikuMessages.lookLeft);
                }
            }
        }

        window.addEventListener('mousemove', (e) => {
            updatePointerTarget(e.clientX, e.clientY);
        }, { passive: true });

        window.addEventListener('touchmove', (e) => {
            if (e.touches && e.touches[0]) {
                updatePointerTarget(e.touches[0].clientX, e.touches[0].clientY);
            }
        }, { passive: true });

        window.addEventListener('mouseleave', () => {
            targetNormX = 0;
            targetNormY = 0;
            if (!isHoveringHeader) setChatboxText(mikuMessages.welcome);
        });

        const coreModel = model.internalModel.coreModel;
        const paramIds = coreModel._model.parameters.ids;

        function getIdx(id) {
            return paramIds.indexOf(id);
        }

        const idxWatermark = getIdx('Watermark');
        const idxSchoolUniform = getIdx('SchoolUniform');
        const idxArmsHiddenR = getIdx('armshiddenR');
        const idxArmsHiddenL = getIdx('armshidden2');

        const idxR0 = getIdx('Param_Angle_Rotation_1_ArtMesh342');
        const idxR1 = getIdx('Param_Angle_Rotation_2_ArtMesh342');
        const idxL0 = getIdx('Param_Angle_Rotation_1_ArtMesh343');
        const idxL1 = getIdx('Param_Angle_Rotation_2_ArtMesh343');

        const idxAngleX = getIdx('ParamAngleX');
        const idxAngleY = getIdx('ParamAngleY');
        const idxAngleZ = getIdx('ParamAngleZ');
        const idxEyeBallX = getIdx('ParamEyeBallX');
        const idxEyeBallY = getIdx('ParamEyeBallY');
        const idxBodyX = getIdx('ParamBodyAngleX');
        const idxBodyY = getIdx('ParamBodyAngleY');

        const zeroIds = [
            'Pose1', 'Pose2', 'Pose3', 'pose4', 'pose5', 'pose6', 'pose7', 'pose8',
            'Magicstaffupright', 'Magicstaff2'
        ].map(getIdx).filter((i) => i !== -1);

        function setClamped(idx, val) {
            if (idx === -1) return;
            const min = coreModel.getParameterMinimumValue(idx);
            const max = coreModel.getParameterMaximumValue(idx);
            const clamped = Math.max(min, Math.min(max, val));
            coreModel.setParameterValueByIndex(idx, clamped);
        }

        const origUpdate = coreModel.update.bind(coreModel);

        coreModel.update = function () {
            if (idxWatermark !== -1) coreModel.setParameterValueByIndex(idxWatermark, 1.0);
            if (idxSchoolUniform !== -1) coreModel.setParameterValueByIndex(idxSchoolUniform, 0.0);

            if (idxArmsHiddenR !== -1) coreModel.setParameterValueByIndex(idxArmsHiddenR, 0.0);
            if (idxArmsHiddenL !== -1) coreModel.setParameterValueByIndex(idxArmsHiddenL, 0.0);

            for (let i = 0; i < zeroIds.length; i++) {
                coreModel.setParameterValueByIndex(zeroIds[i], 0.0);
            }

            setClamped(idxR0, poseState.r0);
            setClamped(idxR1, poseState.r1);
            setClamped(idxL0, poseState.l0);
            setClamped(idxL1, poseState.l1);

            currentNormX += (targetNormX - currentNormX) * 0.12;
            currentNormY += (targetNormY - currentNormY) * 0.12;

            setClamped(idxAngleX, currentNormX * 30);
            setClamped(idxAngleY, -currentNormY * 30);
            setClamped(idxAngleZ, currentNormX * currentNormY * -10);
            setClamped(idxEyeBallX, currentNormX);
            setClamped(idxEyeBallY, -currentNormY);
            setClamped(idxBodyX, currentNormX * 8);
            setClamped(idxBodyY, -currentNormY * 6);

            origUpdate();
        };
    } catch (err) {
        console.error('Error loading RetrynowMiku:', err);
    }
})();