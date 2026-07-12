const POPULAR_ICONS = [
    'android', 'home', 'settings', 'favorite', 'face', 'star', 'pets', 'explore',
    'build', 'eco', 'extension', 'palette', 'grade', 'info', 'lock', 'thumb_up',
    'shopping_cart', 'verified', 'rocket', 'lightbulb', 'schedule', 'flight',
    'opacity', 'visibility', 'wifi', 'camera_alt', 'mic', 'music_note',
    'local_fire_department', 'work', 'school', 'emoji_events', 'emoji_objects',
    'sports_esports', 'brush', 'computer', 'phone', 'mail', 'map', 'navigation',
    'restaurant', 'coffee', 'directions_car', 'terrain', 'beach_access', 'ac_unit',
    'wb_sunny', 'nightlight', 'fingerprint', 'auto_awesome', 'key', 'cloud',
    'search', 'delete', 'check_circle', 'account_circle', 'help', 'info_outline',
    'lock_open', 'thumb_down', 'credit_card', 'visibility_off', 'alarm', 'event',
    'dashboard', 'accessibility', 'announcement', 'book', 'bookmark', 'bug_report',
    'calendar_today', 'code', 'compare_arrows', 'copyright', 'description',
    'dns', 'done', 'done_all', 'euro_symbol', 'find_in_page', 'gavel', 'group_work',
    'history', 'hourglass_empty', 'input', 'label', 'launch', 'list', 'loyalty',
    'maximize', 'minimize', 'note_add', 'offline_bolt', 'open_in_new', 'pageview',
    'print', 'query_builder', 'question_answer', 'receipt', 'redeem', 'restore',
    'room', 'rowing', 'save', 'shop', 'shopping_basket', 'supervisor_account',
    'timeline', 'today', 'translate', 'trending_down', 'trending_flat', 'trending_up',
    'update', 'watch_later', 'accessibility_new', 'check_circle_outline',
    'call', 'chat', 'email', 'forum', 'contact_phone', 'share', 'person', 'group',
    'public', 'people', 'notifications', 'ring_volume', 'contact_mail', 'import_export',
    'live_help', 'rss_feed', 'chat_bubble', 'chat_bubble_outline', 'alternate_email',
    'add_a_photo', 'add_comment', 'business', 'call_end', 'call_made', 'call_merge',
    'call_missed', 'call_received', 'call_split', 'dialer_sip', 'dialpad',
    'mail_outline', 'message', 'no_sim', 'phone_android', 'phone_in_talk',
    'phone_iphone', 'phonelink_erase', 'phonelink_ring', 'phonelink_setup',
    'portable_wifi_off', 'present_to_all', 'speaker_phone', 'stay_current_portrait',
    'swap_calls', 'voicemail', 'vpn_key', 'domain', 'cake', 'deck', 'emoji_emotions',
    'emoji_food_beverage', 'emoji_nature', 'emoji_people', 'emoji_symbols',
    'emoji_transportation', 'group_add', 'location_city', 'mood', 'mood_bad',
    'pages', 'party_mode', 'people_outline', 'person_add', 'person_outline',
    'plus_one', 'poll', 'post_add', 'sentiment_satisfied', 'sentiment_very_satisfied',
    'play_arrow', 'pause', 'skip_next', 'volume_up', 'volume_down', 'volume_mute',
    'volume_off', 'videocam', 'movie', 'equalizer', 'mic_off', 'album', 'fast_forward',
    'fast_rewind', 'games', 'hearing', 'library_books', 'library_music', 'loop',
    'new_releases', 'not_interested', 'queue_music', 'radio', 'recent_actors',
    'repeat', 'replay', 'shuffle', 'skip_previous', 'snooze', 'stop', 'subtitles',
    'video_library', 'web', 'av_timer', 'closed_caption', 'featured_play_list',
    'featured_video', 'playlist_add', 'playlist_add_check', 'playlist_play',
    'battery_alert', 'battery_charging_full', 'battery_full', 'battery_std',
    'battery_unknown', 'bluetooth', 'bluetooth_connected', 'bluetooth_disabled',
    'bluetooth_searching', 'brightness_auto', 'brightness_high', 'brightness_low',
    'brightness_medium', 'data_usage', 'developer_mode', 'devices', 'dvr',
    'gps_fixed', 'gps_not_fixed', 'gps_off', 'graphic_eq', 'network_check',
    'network_locked', 'sd_storage', 'settings_system_daydream', 'usb', 'wifi_lock',
    'wifi_tethering', 'cast', 'cast_connected', 'computer', 'desktop_mac',
    'desktop_windows', 'dock', 'gamepad', 'headset', 'headset_mic', 'keyboard',
    'keyboard_arrow_down', 'keyboard_arrow_left', 'keyboard_arrow_right',
    'keyboard_arrow_up', 'keyboard_voice', 'laptop_chromebook', 'laptop_mac',
    'laptop_windows', 'memory', 'mouse', 'phone_link', 'power_input', 'router',
    'tv', 'watch',
    'directions_bike', 'directions_bus', 'directions_run', 'directions_subway',
    'directions_walk', 'flight_land', 'flight_takeoff', 'hotel', 'local_airport',
    'local_bar', 'local_cafe', 'local_dining', 'local_florist', 'local_gas_station',
    'local_hospital', 'local_hotel', 'local_mall', 'local_parking', 'local_pharmacy',
    'local_pizza', 'local_post_office', 'local_shipping', 'local_taxi', 'navigation',
    'pin_drop', 'place', 'restaurant_menu', 'traffic', 'train', 'tram', 'transfer_within_a_station'
];

const POPULAR_FONTS = [
    'Inter', 'Roboto', 'Outfit', 'Plus Jakarta Sans', 'Space Grotesk',
    'Montserrat', 'Oswald', 'Poppins', 'Raleway', 'Ubuntu',
    'Pacifico', 'Lobster', 'Righteous', 'Comfortaa', 'Cinzel',
    'Abril Fatface', 'Playfair Display', 'Permanent Marker', 'Fredoka One', 'Bungee'
];

const state = {
    mode: 'material',
    selectedIcon: 'android',
    text: 'A',
    fontFamily: 'Space Grotesk',
    uploadedImage: null,
    uploadedFilename: '',
    pixelGridSize: 8,
    pixelColor: '#ffffff',
    pixelData: {},
    pixelDrawMode: 'draw',
    bgMode: 'solid',
    bgColor: '#1a73e8',
    bgGrad1: '#1a73e8',
    bgGrad2: '#0d47a1',
    bgGradAngle: 135,
    fgColor: '#ffffff',
    scale: 60,
    offsetX: 0,
    offsetY: 0,
    rotation: 0,
    mask: 'none',
    showSafeZone: false,
    darkTheme: false
};

const el = {
    tabs: document.querySelectorAll('.tab-btn'),
    tabContents: document.querySelectorAll('.tab-content'),
    iconSearch: document.getElementById('icon-search'),
    iconsGrid: document.getElementById('material-icons-grid'),
    fgText: document.getElementById('fg-text'),
    fontSearch: document.getElementById('font-search'),
    fontSuggestions: document.getElementById('font-suggestions-list'),
    dropZone: document.getElementById('drop-zone'),
    fgImageInput: document.getElementById('fg-image-input'),
    imageInfoBox: document.getElementById('image-info-box'),
    uploadedFilename: document.getElementById('uploaded-filename'),
    btnRemoveImage: document.getElementById('btn-remove-image'),
    pixelGridSize: document.getElementById('pixel-grid-size'),
    gridSizeVal: document.getElementById('grid-size-val'),
    pixelColor: document.getElementById('pixel-color'),
    pixelColorHex: document.getElementById('pixel-color-hex'),
    btnPixelDraw: document.getElementById('btn-pixel-draw'),
    btnPixelErase: document.getElementById('btn-pixel-erase'),
    btnPixelClear: document.getElementById('btn-pixel-clear'),
    pixelGridCanvas: document.getElementById('pixel-grid-canvas'),
    bgModeButtons: document.querySelectorAll('.bg-mode-btn'),
    solidBgPicker: document.getElementById('solid-bg-picker'),
    gradientBgPicker: document.getElementById('gradient-bg-picker'),
    bgColor: document.getElementById('bg-color'),
    bgColorHex: document.getElementById('bg-color-hex'),
    bgGrad1: document.getElementById('bg-grad-1'),
    bgGrad1Hex: document.getElementById('bg-grad-1-hex'),
    bgGrad2: document.getElementById('bg-grad-2'),
    bgGrad2Hex: document.getElementById('bg-grad-2-hex'),
    bgGradAngle: document.getElementById('bg-grad-angle'),
    gradAngleVal: document.getElementById('grad-angle-val'),
    fgColor: document.getElementById('fg-color'),
    fgColorHex: document.getElementById('fg-color-hex'),
    fgScale: document.getElementById('fg-scale'),
    scaleVal: document.getElementById('scale-val'),
    resetScale: document.getElementById('reset-scale'),
    fgX: document.getElementById('fg-x'),
    fgXVal: document.getElementById('fg-x-val'),
    resetX: document.getElementById('reset-x'),
    fgY: document.getElementById('fg-y'),
    fgYVal: document.getElementById('fg-y-val'),
    resetY: document.getElementById('reset-y'),
    fgRotate: document.getElementById('fg-rotate'),
    fgRotateVal: document.getElementById('fg-rotate-val'),
    resetRotate: document.getElementById('reset-rotate'),
    maskContainer: document.getElementById('mask-container'),
    adaptiveIcon: document.getElementById('adaptive-icon'),
    previewBg: document.getElementById('preview-bg'),
    previewFg: document.getElementById('preview-fg'),
    safeZone: document.getElementById('safe-zone'),
    maskButtons: document.querySelectorAll('.mask-btn'),
    toggleSafeZone: document.getElementById('toggle-safe-zone'),
    toggleDarkTheme: document.getElementById('toggle-dark-theme'),
    previewStage: document.querySelector('.preview-stage'),
    btnExportSingle: document.getElementById('btn-export-single'),
    btnExportAndroid: document.getElementById('btn-export-android'),
    exportCanvas: document.getElementById('export-canvas')
};

document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    initMaterialIcons();
    initFonts();
    initImageUpload();
    initPixelArtGrid();
    initColorsAndStyling();
    initTransforms();
    initMasks();
    updatePreview();
    loadExternalMetadata();
});

function initTabs() {
    el.tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            el.tabs.forEach(t => t.classList.remove('active'));
            el.tabContents.forEach(c => c.classList.remove('active'));

            tab.classList.add('active');
            const targetTab = tab.getAttribute('data-tab');
            document.getElementById(`tab-${targetTab}`).classList.add('active');

            state.mode = targetTab;
            updatePreview();
        });
    });
}

function initMaterialIcons() {
    renderIconsGrid(POPULAR_ICONS);

    el.iconSearch.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const filtered = POPULAR_ICONS.filter(icon => icon.includes(query));
        renderIconsGrid(filtered, query);
    });

    el.iconSearch.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const query = e.target.value.toLowerCase().trim();
            if (query && query.match(/^[a-z0-9_]+$/)) {
                state.selectedIcon = query;
                if (!POPULAR_ICONS.includes(query)) {
                    POPULAR_ICONS.unshift(query);
                }
                renderIconsGrid(POPULAR_ICONS.filter(icon => icon.includes(query)), query);
                updatePreview();
            }
        }
    });
}

function renderIconsGrid(iconsList, searchQuery = '') {
    el.iconsGrid.innerHTML = '';

    if (searchQuery && !iconsList.includes(searchQuery) && searchQuery.match(/^[a-z0-9_]+$/)) {
        const customBtn = document.createElement('button');
        customBtn.className = `grid-icon-item ${state.selectedIcon === searchQuery ? 'active' : ''}`;
        customBtn.style.gridColumn = 'span 2';
        customBtn.style.aspectRatio = 'auto';
        customBtn.style.height = '40px';
        customBtn.style.fontSize = '0.7rem';
        customBtn.innerHTML = `<span class="material-icons" style="font-size: 1rem; margin-right: 4px;">add</span><span>Use: "${searchQuery}"</span>`;
        customBtn.title = `Use custom icon: ${searchQuery}`;
        customBtn.addEventListener('click', () => {
            state.selectedIcon = searchQuery;
            if (!POPULAR_ICONS.includes(searchQuery)) {
                POPULAR_ICONS.unshift(searchQuery);
            }
            updatePreview();
            const curQuery = el.iconSearch.value.toLowerCase().trim();
            renderIconsGrid(POPULAR_ICONS.filter(icon => icon.includes(curQuery)), curQuery);
        });
        el.iconsGrid.appendChild(customBtn);
    }

    if (iconsList.length === 0 && !searchQuery) {
        el.iconsGrid.innerHTML = `<div style="grid-column: span 4; text-align: center; font-size: 0.75rem; color: var(--bg-black); padding: 20px 0; opacity: 0.6;">No icons found</div>`;
        return;
    }

    iconsList.forEach(iconName => {
        const iconBtn = document.createElement('button');
        iconBtn.className = `grid-icon-item ${state.selectedIcon === iconName ? 'active' : ''}`;
        iconBtn.innerHTML = `<span class="material-icons">${iconName}</span>`;
        iconBtn.title = iconName;
        iconBtn.addEventListener('click', () => {
            document.querySelectorAll('.grid-icon-item').forEach(i => i.classList.remove('active'));
            iconBtn.classList.add('active');
            state.selectedIcon = iconName;
            updatePreview();
        });
        el.iconsGrid.appendChild(iconBtn);
    });
}

function initFonts() {
    POPULAR_FONTS.forEach(font => loadGoogleFont(font));
    renderFontSuggestions(POPULAR_FONTS);

    el.fgText.addEventListener('input', (e) => {
        state.text = e.target.value;
        updatePreview();
    });

    el.fontSearch.addEventListener('input', (e) => {
        const query = e.target.value.trim();
        const queryLower = query.toLowerCase();
        const filtered = POPULAR_FONTS.filter(font => font.toLowerCase().includes(queryLower));

        if (query && !filtered.some(f => f.toLowerCase() === queryLower)) {
            const prettyName = query.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
            filtered.unshift(prettyName);
        }
        renderFontSuggestions(filtered);
    });
}

function renderFontSuggestions(fontsList) {
    el.fontSuggestions.innerHTML = '';
    fontsList.slice(0, 8).forEach(font => {
        const fontItem = document.createElement('div');
        fontItem.className = `font-item ${state.fontFamily === font ? 'active' : ''}`;
        fontItem.style.fontFamily = `"${font}", sans-serif`;

        const isCustom = !POPULAR_FONTS.includes(font);
        const label = isCustom ? 'Load Font' : 'Apply';
        fontItem.innerHTML = `<span>${font}</span><span style="font-size: 0.65rem; opacity: 0.6;">${label}</span>`;

        fontItem.addEventListener('click', () => {
            document.querySelectorAll('.font-item').forEach(f => f.classList.remove('active'));
            fontItem.classList.add('active');
            state.fontFamily = font;
            if (isCustom) {
                POPULAR_FONTS.unshift(font);
            }
            loadGoogleFont(font);
            updatePreview();
        });
        el.fontSuggestions.appendChild(fontItem);
    });
}

async function loadGoogleFont(fontName) {
    const normalizedName = fontName.trim();
    if (!normalizedName) return;


    if (normalizedName === 'Plus Jakarta Sans' || normalizedName === 'Space Grotesk') {
        return;
    }

    const fontKey = `gfont-${normalizedName.replace(/\s+/g, '-').toLowerCase()}`;


    for (let f of document.fonts) {
        if (f.family.toLowerCase() === normalizedName.toLowerCase()) {
            return;
        }
    }

    try {
        const cache = await caches.open('local-fonts-cache');
        const cacheKey = `https://local-fonts-cache/${fontKey}.woff2`;
        let response = await cache.match(cacheKey);

        let fontBuffer;
        if (response) {
            fontBuffer = await response.arrayBuffer();
        } else {

            const cssUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(normalizedName)}:wght@400;700&display=swap`;
            const cssResponse = await fetch(cssUrl, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/100.0.0.0 Safari/537.36'
                }
            });
            if (!cssResponse.ok) throw new Error(`Google CSS fetch failed: ${cssResponse.statusText}`);
            const cssText = await cssResponse.text();


            const woff2Regex = /url\((https:\/\/fonts\.gstatic\.com\/s\/[^\/]+\/v\d+\/[^)]+\.woff2)\)/g;
            const matches = [...cssText.matchAll(woff2Regex)];
            if (!matches || matches.length === 0) {
                throw new Error(`Could not parse woff2 font URL from Google Fonts CSS for ${normalizedName}`);
            }


            const woff2Url = matches[matches.length - 1][1];


            const woff2Response = await fetch(woff2Url);
            if (!woff2Response.ok) throw new Error(`Woff2 fetch failed: ${woff2Response.statusText}`);
            fontBuffer = await woff2Response.arrayBuffer();


            const cacheResponse = new Response(fontBuffer, {
                headers: { 'Content-Type': 'font/woff2' }
            });
            await cache.put(cacheKey, cacheResponse);
        }


        const fontFace = new FontFace(normalizedName, fontBuffer);
        const loadedFace = await fontFace.load();
        document.fonts.add(loadedFace);


        if (typeof updatePreview === 'function') {
            updatePreview();
        }
    } catch (err) {
        console.error(`Error dynamically loading or caching font "${normalizedName}":`, err);
    }
}

function initImageUpload() {
    ['dragenter', 'dragover'].forEach(eventName => {
        el.dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            el.dropZone.classList.add('dragover');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        el.dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            el.dropZone.classList.remove('dragover');
        }, false);
    });

    el.dropZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        if (files.length) handleImageFile(files[0]);
    });

    el.dropZone.addEventListener('click', () => el.fgImageInput.click());
    el.fgImageInput.addEventListener('change', (e) => {
        if (e.target.files.length) handleImageFile(e.target.files[0]);
    });

    el.btnRemoveImage.addEventListener('click', (e) => {
        e.stopPropagation();
        state.uploadedImage = null;
        state.uploadedFilename = '';
        el.imageInfoBox.style.display = 'none';
        el.dropZone.style.display = 'block';
        updatePreview();
    });
}

function handleImageFile(file) {
    if (!file.type.startsWith('image/')) {
        alert('Please drop an image file (PNG/JPEG).');
        return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
        state.uploadedImage = e.target.result;
        state.uploadedFilename = file.name;

        el.uploadedFilename.textContent = file.name;
        el.dropZone.style.display = 'none';
        el.imageInfoBox.style.display = 'flex';
        updatePreview();
    };
    reader.readAsDataURL(file);
}

function initPixelArtGrid() {
    el.pixelGridSize.addEventListener('input', (e) => {
        const size = parseInt(e.target.value);
        state.pixelGridSize = size;
        el.gridSizeVal.textContent = `${size}x${size}`;
        renderPixelArtCanvas();
        updatePreview();
    });

    el.pixelColor.addEventListener('input', (e) => {
        state.pixelColor = e.target.value;
        el.pixelColorHex.textContent = e.target.value.toUpperCase();
    });

    el.btnPixelDraw.addEventListener('click', () => {
        el.btnPixelDraw.classList.add('active');
        el.btnPixelErase.classList.remove('active');
        state.pixelDrawMode = 'draw';
    });

    el.btnPixelErase.addEventListener('click', () => {
        el.btnPixelErase.classList.add('active');
        el.btnPixelDraw.classList.remove('active');
        state.pixelDrawMode = 'erase';
    });

    el.btnPixelClear.addEventListener('click', () => {
        state.pixelData = {};
        renderPixelArtCanvas();
        updatePreview();
    });

    renderPixelArtCanvas();
}

function renderPixelArtCanvas() {
    const size = state.pixelGridSize;
    el.pixelGridCanvas.innerHTML = '';
    el.pixelGridCanvas.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
    el.pixelGridCanvas.style.gridTemplateRows = `repeat(${size}, 1fr)`;

    let isDrawing = false;

    const stopDrawing = () => { isDrawing = false; };
    window.addEventListener('mouseup', stopDrawing);

    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            const cell = document.createElement('div');
            cell.className = 'pixel-cell';

            const key = `${x},${y}`;
            if (state.pixelData[key]) {
                cell.style.backgroundColor = state.pixelData[key];
            }

            const drawAction = () => {
                if (state.pixelDrawMode === 'draw') {
                    state.pixelData[key] = state.pixelColor;
                    cell.style.backgroundColor = state.pixelColor;
                } else {
                    delete state.pixelData[key];
                    cell.style.backgroundColor = '';
                }
                updatePreview();
            };

            cell.addEventListener('mousedown', (e) => {
                e.preventDefault();
                isDrawing = true;
                drawAction();
            });

            cell.addEventListener('mouseenter', () => {
                if (isDrawing) drawAction();
            });

            el.pixelGridCanvas.appendChild(cell);
        }
    }
}

function initColorsAndStyling() {
    el.bgModeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            el.bgModeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const mode = btn.getAttribute('data-bg-mode');
            state.bgMode = mode;

            if (mode === 'solid') {
                el.solidBgPicker.style.display = 'flex';
                el.gradientBgPicker.style.display = 'none';
            } else {
                el.solidBgPicker.style.display = 'none';
                el.gradientBgPicker.style.display = 'block';
            }
            updatePreview();
        });
    });

    el.bgColor.addEventListener('input', (e) => {
        state.bgColor = e.target.value;
        el.bgColorHex.textContent = e.target.value.toUpperCase();
        updatePreview();
    });

    el.bgGrad1.addEventListener('input', (e) => {
        state.bgGrad1 = e.target.value;
        el.bgGrad1Hex.textContent = e.target.value.toUpperCase();
        updatePreview();
    });

    el.bgGrad2.addEventListener('input', (e) => {
        state.bgGrad2 = e.target.value;
        el.bgGrad2Hex.textContent = e.target.value.toUpperCase();
        updatePreview();
    });

    el.bgGradAngle.addEventListener('input', (e) => {
        state.bgGradAngle = e.target.value;
        el.gradAngleVal.textContent = `${e.target.value}°`;
        updatePreview();
    });

    el.fgColor.addEventListener('input', (e) => {
        state.fgColor = e.target.value;
        el.fgColorHex.textContent = e.target.value.toUpperCase();
        updatePreview();
    });
}

function initTransforms() {
    el.fgScale.addEventListener('input', (e) => {
        state.scale = parseInt(e.target.value);
        el.scaleVal.textContent = `${state.scale}%`;
        updatePreview();
    });

    el.resetScale.addEventListener('click', () => {
        state.scale = 60;
        el.fgScale.value = 60;
        el.scaleVal.textContent = '60%';
        updatePreview();
    });

    el.fgX.addEventListener('input', (e) => {
        state.offsetX = parseInt(e.target.value);
        el.fgXVal.textContent = `${state.offsetX}px`;
        updatePreview();
    });

    el.resetX.addEventListener('click', () => {
        state.offsetX = 0;
        el.fgX.value = 0;
        el.fgXVal.textContent = '0px';
        updatePreview();
    });

    el.fgY.addEventListener('input', (e) => {
        state.offsetY = parseInt(e.target.value);
        el.fgYVal.textContent = `${state.offsetY}px`;
        updatePreview();
    });

    el.resetY.addEventListener('click', () => {
        state.offsetY = 0;
        el.fgY.value = 0;
        el.fgYVal.textContent = '0px';
        updatePreview();
    });

    el.fgRotate.addEventListener('input', (e) => {
        state.rotation = parseInt(e.target.value);
        el.fgRotateVal.textContent = `${state.rotation}°`;
        updatePreview();
    });

    el.resetRotate.addEventListener('click', () => {
        state.rotation = 0;
        el.fgRotate.value = 0;
        el.fgRotateVal.textContent = '0°';
        updatePreview();
    });
}

function initMasks() {
    el.adaptiveIcon.className = 'adaptive-icon-container mask-none';
    el.safeZone.style.opacity = '0';

    el.maskButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            el.maskButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const mask = btn.getAttribute('data-mask');
            state.mask = mask;

            el.adaptiveIcon.className = 'adaptive-icon-container';

            if (mask !== 'none') {
                el.adaptiveIcon.classList.add(`mask-${mask}`);
            } else {
                el.adaptiveIcon.classList.add('mask-none');
            }
        });
    });

    el.toggleSafeZone.addEventListener('change', (e) => {
        state.showSafeZone = e.target.checked;
        el.safeZone.style.opacity = state.showSafeZone ? '1' : '0';
    });

    el.toggleDarkTheme.addEventListener('change', (e) => {
        state.darkTheme = e.target.checked;
        updatePreview();
    });
}

function updatePreview() {
    let computedBg = state.bgColor;
    let computedFg = state.fgColor;

    if (state.darkTheme) {
        computedBg = '#2b2d30';
        computedFg = '#c2e7ff';
        el.previewStage.style.background = '#111318';
        el.previewStage.style.backgroundImage = 'radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)';
        el.previewStage.style.backgroundSize = '24px 24px';
    } else {
        el.previewStage.style.background = '';
        el.previewStage.style.backgroundImage = '';
        el.previewStage.style.backgroundSize = '';
    }

    if (state.darkTheme) {
        el.previewBg.style.background = computedBg;
    } else if (state.bgMode === 'solid') {
        el.previewBg.style.background = computedBg;
    } else {
        el.previewBg.style.background = `linear-gradient(${state.bgGradAngle}deg, ${state.bgGrad1}, ${state.bgGrad2})`;
    }

    el.previewFg.style.transform = `translate(${state.offsetX}px, ${state.offsetY}px) scale(${state.scale / 100}) rotate(${state.rotation}deg)`;
    el.previewFg.style.filter = state.darkTheme ? 'brightness(0) saturate(100%) invert(85%) sepia(20%) saturate(1000%) hue-rotate(180deg)' : '';

    el.previewFg.innerHTML = '';

    if (state.mode === 'material') {
        const iconSpan = document.createElement('span');
        iconSpan.className = 'material-icons fg-render-icon';
        iconSpan.style.color = computedFg;
        iconSpan.textContent = state.selectedIcon;
        el.previewFg.appendChild(iconSpan);
    }
    else if (state.mode === 'text') {
        const textSpan = document.createElement('span');
        textSpan.className = 'fg-render-text';
        textSpan.style.fontFamily = `"${state.fontFamily}", sans-serif`;
        textSpan.style.color = computedFg;
        textSpan.textContent = state.text;

        const len = state.text.length || 1;
        const fontSize = Math.max(24, Math.min(140, 140 * (2.2 / Math.max(2.2, len))));
        textSpan.style.fontSize = `${fontSize}px`;

        el.previewFg.appendChild(textSpan);
    }
    else if (state.mode === 'image') {
        if (state.uploadedImage) {
            const img = document.createElement('img');
            img.className = 'fg-render-img';
            img.src = state.uploadedImage;
            el.previewFg.appendChild(img);
        } else {
            const fallback = document.createElement('span');
            fallback.className = 'material-icons fg-render-icon';
            fallback.style.color = 'rgba(255,255,255,0.2)';
            fallback.textContent = 'image';
            el.previewFg.appendChild(fallback);
        }
    }
    else if (state.mode === 'pixel') {
        const gridCanvas = document.createElement('canvas');
        const s = state.pixelGridSize;
        gridCanvas.width = s;
        gridCanvas.height = s;
        const ctx = gridCanvas.getContext('2d');

        ctx.clearRect(0, 0, s, s);
        for (let key in state.pixelData) {
            const [x, y] = key.split(',').map(Number);
            ctx.fillStyle = state.pixelData[key];
            ctx.fillRect(x, y, 1, 1);
        }

        const img = document.createElement('img');
        img.className = 'fg-render-pixel-canvas';
        img.src = gridCanvas.toDataURL();
        el.previewFg.appendChild(img);
    }
}

async function drawLayerToCanvas(canvas, type) {
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    ctx.clearRect(0, 0, W, H);

    if (type === 'background') {
        if (state.bgMode === 'solid') {
            ctx.fillStyle = state.bgColor;
            ctx.fillRect(0, 0, W, H);
        } else {
            const angleRad = (state.bgGradAngle * Math.PI) / 180;
            const x1 = W / 2 - Math.cos(angleRad) * W / 2;
            const y1 = H / 2 - Math.sin(angleRad) * H / 2;
            const x2 = W / 2 + Math.cos(angleRad) * W / 2;
            const y2 = H / 2 + Math.sin(angleRad) * H / 2;

            const grad = ctx.createLinearGradient(x1, y1, x2, y2);
            grad.addColorStop(0, state.bgGrad1);
            grad.addColorStop(1, state.bgGrad2);
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, W, H);
        }
    }
    else if (type === 'foreground') {
        ctx.save();

        const relativeX = (state.offsetX / 300) * W;
        const relativeY = (state.offsetY / 300) * H;
        const relativeScale = state.scale / 100;

        ctx.translate(W / 2 + relativeX, H / 2 + relativeY);
        ctx.scale(relativeScale, relativeScale);
        ctx.rotate((state.rotation * Math.PI) / 180);

        if (state.mode === 'material') {
            ctx.fillStyle = state.fgColor;
            ctx.font = `${W * 0.6}px 'Material Icons'`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(state.selectedIcon, 0, 0);
        }
        else if (state.mode === 'text') {
            ctx.fillStyle = state.fgColor;
            const len = state.text.length || 1;
            const sizeFactor = Math.max(0.08, Math.min(0.45, 0.45 * (2.2 / Math.max(2.2, len))));
            ctx.font = `bold ${W * sizeFactor}px "${state.fontFamily}", sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(state.text, 0, 0);
        }
        else if (state.mode === 'image' && state.uploadedImage) {
            const img = new Image();
            await new Promise((resolve) => {
                img.onload = resolve;
                img.src = state.uploadedImage;
            });
            const size = W * 0.8;
            ctx.drawImage(img, -size / 2, -size / 2, size, size);
        }
        else if (state.mode === 'pixel') {
            const offscreenPixelCanvas = document.createElement('canvas');
            const nativeSize = 512;
            offscreenPixelCanvas.width = nativeSize;
            offscreenPixelCanvas.height = nativeSize;
            const pCtx = offscreenPixelCanvas.getContext('2d');

            const s = state.pixelGridSize;
            const cellSize = nativeSize / s;

            for (let key in state.pixelData) {
                const [px, py] = key.split(',').map(Number);
                pCtx.fillStyle = state.pixelData[key];

                const startX = Math.floor(px * cellSize);
                const startY = Math.floor(py * cellSize);
                const nextX = Math.floor((px + 1) * cellSize);
                const nextY = Math.floor((py + 1) * cellSize);

                pCtx.fillRect(startX, startY, nextX - startX, nextY - startY);
            }

            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(offscreenPixelCanvas, -W / 2, -H / 2, W, H);
        }
        ctx.restore();
    }
}

async function renderComposedIcon(canvas) {
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    await drawLayerToCanvas(canvas, 'background');

    const fgCanvas = document.createElement('canvas');
    fgCanvas.width = W;
    fgCanvas.height = H;

    await drawLayerToCanvas(fgCanvas, 'foreground');

    ctx.drawImage(fgCanvas, 0, 0);
}

el.btnExportSingle.addEventListener('click', () => {
    setTimeout(async () => {
        try {
            await renderComposedIcon(el.exportCanvas);
            const dataUrl = el.exportCanvas.toDataURL('image/png');

            const link = document.createElement('a');
            link.download = `icon.png`;
            link.href = dataUrl;
            link.click();
        } catch (err) {
            console.error("Single export failed:", err);
            alert("Failed to export PNG: " + err.message);
        }
    }, 100);
});

el.btnExportAndroid.addEventListener('click', async () => {
    try {
        if (typeof JSZip === 'undefined') {
            throw new Error("The JSZip library failed to load. Please verify your internet connection or use a different browser.");
        }

        const zip = new JSZip();
        const dpSizes = {
            'mipmap-mdpi': 108,
            'mipmap-hdpi': 162,
            'mipmap-xhdpi': 216,
            'mipmap-xxhdpi': 324,
            'mipmap-xxxhdpi': 432
        };

        const offscreenCanvas = document.createElement('canvas');

        for (let folder in dpSizes) {
            const size = dpSizes[folder];
            offscreenCanvas.width = size;
            offscreenCanvas.height = size;

            await drawLayerToCanvas(offscreenCanvas, 'background');
            const bgData = offscreenCanvas.toDataURL('image/png').split(',')[1];
            zip.file(`res/${folder}/ic_launcher_background.png`, bgData, { base64: true });

            await drawLayerToCanvas(offscreenCanvas, 'foreground');
            const fgData = offscreenCanvas.toDataURL('image/png').split(',')[1];
            zip.file(`res/${folder}/ic_launcher_foreground.png`, fgData, { base64: true });

            const composedCanvas = document.createElement('canvas');
            composedCanvas.width = size;
            composedCanvas.height = size;
            await renderComposedIcon(composedCanvas);
            const composedData = composedCanvas.toDataURL('image/png').split(',')[1];
            zip.file(`res/${folder}/ic_launcher.png`, composedData, { base64: true });
        }

        const adaptiveXml = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@mipmap/ic_launcher_background" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
</adaptive-icon>`;

        zip.file('res/mipmap-anydpi-v26/ic_launcher.xml', adaptiveXml);
        zip.file('res/mipmap-anydpi-v26/ic_launcher_round.xml', adaptiveXml);

        const rootIconCanvas = document.createElement('canvas');
        rootIconCanvas.width = 512;
        rootIconCanvas.height = 512;
        await renderComposedIcon(rootIconCanvas);
        const rootIconData = rootIconCanvas.toDataURL('image/png').split(',')[1];
        zip.file('icon.png', rootIconData, { base64: true });

        const content = await zip.generateAsync({ type: 'blob' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(content);
        link.download = 'android_icons.zip';
        link.click();
    } catch (err) {
        console.error("ZIP export failed:", err);
        alert("Failed to export Android project ZIP: " + err.message);
    }
});

async function loadExternalMetadata() {
    try {
        const iconRes = await fetch('https://raw.githubusercontent.com/google/material-design-icons/master/font/MaterialIcons-Regular.codepoints');
        if (iconRes.ok) {
            const text = await iconRes.text();
            const names = text.split('\n')
                .map(line => line.trim().split(' ')[0])
                .filter(name => name);
            if (names.length > 0) {
                const uniqueIcons = Array.from(new Set([...names, ...POPULAR_ICONS]));
                POPULAR_ICONS.length = 0;
                POPULAR_ICONS.push(...uniqueIcons);
                renderIconsGrid(POPULAR_ICONS);
            }
        }
    } catch (e) {
        console.warn("Failed to fetch full Material Icons library, using popular fallback.", e);
    }
}
