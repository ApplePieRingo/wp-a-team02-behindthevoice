(async function initSketchLayoutMiku() {
    const canvas = document.getElementById('miku-peeker');
    const leftHand = document.getElementById('miku-hand-left');
    const rightHand = document.getElementById('miku-hand-right');
    const siteHeader = document.getElementById('site-header');
    const heroHeader = document.querySelector('.miku-hero-header');
    const mikuStage = document.getElementById('miku-stage');

    if (!canvas) return;

    const isMobile = window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 768;

    // =========================================================
    // SMOOTH SCROLL LOGIC: Isolated to header & hero title only
    // =========================================================
    let scrollRaf = null;

    function updateScrollProgress() {
        scrollRaf = null;
        const stageH = mikuStage ? mikuStage.offsetHeight : window.innerHeight;
        const y = window.scrollY;

        const titleEnd = Math.max(160, stageH * 0.35);
        const titleProgress = Math.min(1, Math.max(0, y / titleEnd));

        const headerStart = Math.max(80, stageH * 0.22);
        const headerEnd = Math.max(headerStart + 140, stageH * 0.55);
        const headerProgress = Math.min(1, Math.max(0, (y - headerStart) / (headerEnd - headerStart)));

        if (heroHeader) {
            heroHeader.style.setProperty('--scroll-p', titleProgress.toFixed(3));
        }
        if (siteHeader) {
            siteHeader.style.setProperty('--header-p', headerProgress.toFixed(3));
            siteHeader.classList.toggle('is-scrolled', headerProgress > 0.15);
        }
    }

    window.addEventListener('scroll', () => {
        if (!scrollRaf) {
            scrollRaf = requestAnimationFrame(updateScrollProgress);
        }
    }, { passive: true });
    updateScrollProgress();

    // =========================================================
    // LIVE2D MIKU PEEKER SETUP (Smartphone-optimized)
    // =========================================================
    PIXI.settings.MIPMAP_TEXTURES = isMobile ? PIXI.MIPMAP_MODES.OFF : PIXI.MIPMAP_MODES.ON;
    PIXI.settings.ROUND_PIXELS = true;

    const targetResolution = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);

    const app = new PIXI.Application({
        view: canvas,
        autoStart: true,
        transparent: true,
        backgroundAlpha: 0,
        width: canvas.clientWidth || 1300,
        height: canvas.clientHeight || 680,
        resolution: targetResolution,
        autoDensity: true,
        antialias: !isMobile,
        powerPreference: 'high-performance'
    });

    // Cap mobile FPS to 30 to eliminate smartphone scroll lag & overheating
    if (isMobile && app.ticker) {
        app.ticker.maxFPS = 30;
    }

    const modelPath = './assets/Asset Vtuber ( Interactive Web )/RetrynowMiku/VTS Model File/RetrynowMiku.model3.json';

    const poseState = {
        cutoff: 0.31,
        r0: -26,
        r1: 14,
        l0: 26,
        l1: -14
    };

    function updateHandPositions(canvasW, canvasH) {
        if (!leftHand || !rightHand) return;
        const w = canvasW || canvas.clientWidth || window.innerWidth;
        const h = canvasH || canvas.clientHeight || 500;
        const spread = Math.min(w * 0.36, h * 0.34);

        leftHand.style.left = `calc(50% - ${spread}px)`;
        rightHand.style.left = `calc(50% + ${spread}px)`;
    }

    try {
        const model = await PIXI.live2d.Live2DModel.from(modelPath);

        if (model.textures) {
            model.textures.forEach((tex) => {
                tex.baseTexture.mipmap = isMobile ? PIXI.MIPMAP_MODES.OFF : PIXI.MIPMAP_MODES.ON;
                tex.baseTexture.scaleMode = PIXI.SCALE_MODES.LINEAR;
                tex.baseTexture.update();
            });
        }

        app.stage.addChild(model);
        model.anchor.set(0.5, 0);

        const widthStretch = 1.12;

        function layoutGiantMiku() {
            const rect = canvas.getBoundingClientRect();
            const canvasW = rect.width;
            const canvasH = rect.height;

            if (!canvasW || !canvasH) return;

            app.renderer.resolution = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
            app.renderer.resize(canvasW, canvasH);

            const nativeHeight = model.internalModel.originalHeight || model.height;
            const fullTargetHeight = canvasH / poseState.cutoff;
            const baseScale = fullTargetHeight / nativeHeight;

            model.scale.set(baseScale * widthStretch, baseScale);
            model.x = canvasW / 2;
            model.y = -canvasH * 0.05;

            updateHandPositions(canvasW, canvasH);
        }

        layoutGiantMiku();

        // Pause WebGL ticker when Miku is scrolled off-screen (huge smartphone speedup)
        if (typeof IntersectionObserver !== 'undefined' && mikuStage) {
            const stageObserver = new IntersectionObserver((entries) => {
                const entry = entries[0];
                if (entry.isIntersecting) {
                    app.ticker.start();
                } else {
                    app.ticker.stop();
                }
            }, { threshold: 0.02 });
            stageObserver.observe(mikuStage);
        }

        // Re-layout cleanly on window resize, browser zoom, and orientation changes
        window.addEventListener('resize', () => {
            layoutGiantMiku();
            updateScrollProgress();
        });

        if (typeof ResizeObserver !== 'undefined') {
            const ro = new ResizeObserver(() => layoutGiantMiku());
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