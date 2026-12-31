import React, { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

// Presets by Event Category
export const EVENT_THEME_PRESETS = {
    Tech: {
        id: 'event-tech',
        name: 'Vanguard Circuit',
        category: 'Tech',
        type: 'video',
        source: 'https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-with-code-31911-large.mp4',
        fallbackImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1600',
        accent: 'cyan',
        description: 'Digital gridlines & cool titanium cyan atmosphere',
        opacity: 0.72,
        blur: 0
    },
    Music: {
        id: 'event-music',
        name: 'Acoustic Pulse',
        category: 'Music',
        type: 'video',
        source: 'https://assets.mixkit.co/videos/preview/mixkit-dj-playing-music-at-a-club-41717-large.mp4',
        fallbackImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=1600',
        accent: 'purple',
        description: 'Live stage acoustics & deep violet resonance',
        opacity: 0.70,
        blur: 0
    },
    Art: {
        id: 'event-art',
        name: 'Chroma Atelier',
        category: 'Art',
        type: 'video',
        source: 'https://assets.mixkit.co/videos/preview/mixkit-ink-swirling-in-water-43394-large.mp4',
        fallbackImage: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=1600',
        accent: 'rose',
        description: 'Fluid pigment motion & warm gallery rose',
        opacity: 0.68,
        blur: 1
    },
    Sports: {
        id: 'event-sports',
        name: 'Floodlight Turf',
        category: 'Sports',
        type: 'image',
        source: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=1600',
        accent: 'emerald',
        description: 'Matchday stadium glare & crisp emerald energy',
        opacity: 0.75,
        blur: 0
    },
    Conference: {
        id: 'event-conference',
        name: 'Monolith Forum',
        category: 'Conference',
        type: 'image',
        source: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600',
        accent: 'indigo',
        description: 'Twilight skyline architecture & slate sapphire',
        opacity: 0.78,
        blur: 0
    },
    Party: {
        id: 'event-party',
        name: 'Afterhours Lounge',
        category: 'Party',
        type: 'video',
        source: 'https://assets.mixkit.co/videos/preview/mixkit-silhouette-of-a-crowd-at-a-concert-40156-large.mp4',
        fallbackImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1600',
        accent: 'amber',
        description: 'Late-night silhouette crowd & amber spotlight',
        opacity: 0.68,
        blur: 0
    }
};

// Curated Video Presets (Direct MP4, YouTube, Facebook, Stream links)
export const VIDEO_PRESETS = [
    {
        id: 'vid-matrix',
        name: 'Circuit Stream',
        source: 'https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-with-code-31911-large.mp4',
        category: 'Tech',
        tag: 'Direct MP4'
    },
    {
        id: 'vid-concert',
        name: 'Club Resonance',
        source: 'https://assets.mixkit.co/videos/preview/mixkit-dj-playing-music-at-a-club-41717-large.mp4',
        category: 'Music',
        tag: 'Direct MP4'
    },
    {
        id: 'vid-tunnel',
        name: 'Prism Corridor',
        source: 'https://assets.mixkit.co/videos/preview/mixkit-tunnel-of-futuristic-lights-in-motion-32771-large.mp4',
        category: 'Tech',
        tag: 'Motion Loop'
    },
    {
        id: 'vid-ink',
        name: 'Pigment Drift',
        source: 'https://assets.mixkit.co/videos/preview/mixkit-ink-swirling-in-water-43394-large.mp4',
        category: 'Art',
        tag: 'Fluid Art'
    },
    {
        id: 'vid-crowd',
        name: 'Afterhours Crowd',
        source: 'https://assets.mixkit.co/videos/preview/mixkit-silhouette-of-a-crowd-at-a-concert-40156-large.mp4',
        category: 'Party',
        tag: 'Festival'
    },
    {
        id: 'vid-yt-cybercity',
        name: 'Midnight Skyline',
        source: 'https://www.youtube.com/watch?v=5qap5aO4i9A',
        category: 'Tech',
        tag: 'YouTube 4K'
    },
    {
        id: 'vid-yt-motion',
        name: 'Starlight Drift',
        source: 'https://www.youtube.com/watch?v=jfKfPfyJRdk',
        category: 'Art',
        tag: 'YouTube Stream'
    },
    {
        id: 'vid-fb-sample',
        name: 'Stage Spotlight',
        source: 'https://www.facebook.com/facebook/videos/10153231379946729/',
        category: 'Party',
        tag: 'Facebook Video'
    }
];

// Curated Image Presets
export const IMAGE_PRESETS = [
    {
        id: 'img-cybercity',
        name: 'Neon District',
        source: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&q=80&w=1600',
        category: 'Tech'
    },
    {
        id: 'img-galaxy',
        name: 'Deep Orbit',
        source: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&q=80&w=1600',
        category: 'Art'
    },
    {
        id: 'img-stage',
        name: 'Mainstage Rig',
        source: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=1600',
        category: 'Music'
    },
    {
        id: 'img-architecture',
        name: 'Glass Atrium',
        source: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600',
        category: 'Conference'
    },
    {
        id: 'img-arena',
        name: 'Warehouse Floor',
        source: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1600',
        category: 'Party'
    },
    {
        id: 'img-luxury',
        name: 'Grand Hall',
        source: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1600',
        category: 'Conference'
    },
    {
        id: 'img-stadium',
        name: 'Arena Floods',
        source: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=1600',
        category: 'Sports'
    },
    {
        id: 'img-aurora',
        name: 'Northern Horizon',
        source: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&q=80&w=1600',
        category: 'Art'
    }
];

// Curated Gradient Presets
export const GRADIENT_PRESETS = [
    {
        id: 'grad-default',
        name: 'INVITOR Nocturne (Signature)',
        gradient: 'radial-gradient(ellipse at top, #131c31 0%, #090d16 62%, #04060b 100%)',
        accent: 'indigo'
    },
    {
        id: 'grad-cyber',
        name: 'Glacier Steel',
        gradient: 'radial-gradient(ellipse at top right, #0b2f45 0%, #071626 52%, #030912 100%)',
        accent: 'cyan'
    },
    {
        id: 'grad-synthwave',
        name: 'Amethyst Dusk',
        gradient: 'radial-gradient(circle at 50% 0%, #330b52 0%, #19052e 52%, #080112 100%)',
        accent: 'purple'
    },
    {
        id: 'grad-emerald',
        name: 'Emerald Canopy',
        gradient: 'radial-gradient(ellipse at top, #084232 0%, #03241b 52%, #01100c 100%)',
        accent: 'emerald'
    },
    {
        id: 'grad-crimson',
        name: 'Garnet Velvet',
        gradient: 'radial-gradient(circle at 30% 0%, #450718 0%, #24040d 52%, #0c0104 100%)',
        accent: 'rose'
    }
];

const STORAGE_KEY = 'invitor_theme_customizer_v2';
const EVENT_THEMES_KEY = 'invitor_event_themes_v2';

export const ThemeProvider = ({ children }) => {
    // Initial global theme state
    const [themeConfig, setThemeConfig] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) return JSON.parse(saved);
        } catch (e) {
            console.error('Failed to parse saved theme settings:', e);
        }
        return {
            type: 'default', // 'default' | 'video' | 'image' | 'gradient'
            source: '',
            name: 'INVITOR Nocturne',
            accent: 'indigo',
            opacity: 0.70,
            blur: 0,
            eventCategory: null
        };
    });

    // Per-Event Customized Themes Map: { [eventId]: themeConfig }
    const [eventThemes, setEventThemes] = useState(() => {
        try {
            const saved = localStorage.getItem(EVENT_THEMES_KEY);
            if (saved) return JSON.parse(saved);
        } catch (e) {
            console.error('Failed to parse event theme map:', e);
        }
        return {};
    });

    // Track if customizer is currently opened for a specific event
    const [activeEvent, setActiveEvent] = useState(null);
    const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);

    // Save global theme to localStorage
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(themeConfig));
        } catch (e) {
            console.error('Failed to save theme settings:', e);
        }
    }, [themeConfig]);

    // Save eventThemes map to localStorage
    useEffect(() => {
        try {
            localStorage.setItem(EVENT_THEMES_KEY, JSON.stringify(eventThemes));
        } catch (e) {
            console.error('Failed to save event themes map:', e);
        }
    }, [eventThemes]);

    // Apply accent class or custom css variable on root
    useEffect(() => {
        const root = document.documentElement;
        const accentColors = {
            indigo: '#6366f1',
            cyan: '#06b6d4',
            purple: '#a855f7',
            emerald: '#10b981',
            amber: '#f59e0b',
            rose: '#f43f5e'
        };
        root.style.setProperty('--theme-accent', accentColors[themeConfig.accent] || '#6366f1');
    }, [themeConfig.accent]);

    // Helper to set video background
    const setVideoBackground = (url, name = 'Custom Video', accent = themeConfig.accent, targetEventId = null) => {
        const newConf = {
            type: 'video',
            source: url,
            name: name,
            accent: accent || themeConfig.accent,
            opacity: themeConfig.opacity,
            blur: themeConfig.blur,
            eventCategory: themeConfig.eventCategory
        };

        if (targetEventId) {
            setEventThemes(prev => ({ ...prev, [targetEventId]: newConf }));
        }
        setThemeConfig(prev => ({ ...prev, ...newConf }));
    };

    // Helper to set image background
    const setImageBackground = (url, name = 'Custom Image', accent = themeConfig.accent, targetEventId = null) => {
        const newConf = {
            type: 'image',
            source: url,
            name: name,
            accent: accent || themeConfig.accent,
            opacity: themeConfig.opacity,
            blur: themeConfig.blur,
            eventCategory: themeConfig.eventCategory
        };

        if (targetEventId) {
            setEventThemes(prev => ({ ...prev, [targetEventId]: newConf }));
        }
        setThemeConfig(prev => ({ ...prev, ...newConf }));
    };

    // Helper to set gradient background
    const setGradientBackground = (gradientCss, name = 'Custom Gradient', accent = 'indigo', targetEventId = null) => {
        const newConf = {
            type: 'gradient',
            source: gradientCss,
            name: name,
            accent: accent,
            opacity: themeConfig.opacity,
            blur: themeConfig.blur
        };

        if (targetEventId) {
            setEventThemes(prev => ({ ...prev, [targetEventId]: newConf }));
        }
        setThemeConfig(prev => ({ ...prev, ...newConf }));
    };

    // Apply category preset
    const applyEventCategoryPreset = (category, targetEventId = null) => {
        const preset = EVENT_THEME_PRESETS[category] || EVENT_THEME_PRESETS.Tech;
        const newConf = {
            type: preset.type,
            source: preset.source,
            name: preset.name,
            accent: preset.accent,
            opacity: preset.opacity !== undefined ? preset.opacity : themeConfig.opacity,
            blur: preset.blur !== undefined ? preset.blur : themeConfig.blur,
            eventCategory: category
        };

        if (targetEventId) {
            setEventThemes(prev => ({ ...prev, [targetEventId]: newConf }));
        }
        setThemeConfig(prev => ({ ...prev, ...newConf }));
    };

    // Intelligently apply background when viewing an Invite / Event
    const applyInviteTheme = (invite) => {
        if (!invite) return;

        // 1. Check if user or admin saved a personalized override for this event
        if (eventThemes[invite._id]) {
            setThemeConfig(eventThemes[invite._id]);
            return;
        }

        // 2. Check if the event in DB has an admin-configured video background
        if (invite.backgroundVideo && (invite.backgroundType === 'video' || !invite.backgroundType)) {
            setVideoBackground(invite.backgroundVideo, `${invite.title} Video`, 'cyan');
            return;
        }

        // 3. Check if the event in DB has an admin-configured image background
        if (invite.backgroundImage && (invite.backgroundType === 'image' || !invite.backgroundType)) {
            setImageBackground(invite.backgroundImage, `${invite.title} Wallpaper`, 'indigo');
            return;
        }

        // 4. Fallback to category preset
        if (invite.category && EVENT_THEME_PRESETS[invite.category]) {
            applyEventCategoryPreset(invite.category);
            return;
        }

        // 5. If event has its main poster image, optionally use it or keep default
        if (invite.imageUrl) {
            setImageBackground(invite.imageUrl, `${invite.title} Backdrop`, 'indigo');
        }
    };

    const setOverlayOpacity = (opacityVal) => {
        setThemeConfig(prev => ({ ...prev, opacity: Number(opacityVal) }));
    };

    const setBlur = (blurVal) => {
        setThemeConfig(prev => ({ ...prev, blur: Number(blurVal) }));
    };

    const setAccentTheme = (accentName) => {
        setThemeConfig(prev => ({ ...prev, accent: accentName }));
    };

    const resetToDefault = (targetEventId = null) => {
        const defaultConf = {
            type: 'default',
            source: '',
            name: 'Default Obsidian',
            accent: 'indigo',
            opacity: 0.70,
            blur: 0,
            eventCategory: null
        };
        if (targetEventId) {
            setEventThemes(prev => {
                const next = { ...prev };
                delete next[targetEventId];
                return next;
            });
        }
        setThemeConfig(defaultConf);
    };

    return (
        <ThemeContext.Provider value={{
            themeConfig,
            eventThemes,
            activeEvent,
            setActiveEvent,
            isCustomizerOpen,
            setIsCustomizerOpen,
            setVideoBackground,
            setImageBackground,
            setGradientBackground,
            applyEventCategoryPreset,
            applyInviteTheme,
            setOverlayOpacity,
            setBlur,
            setAccentTheme,
            resetToDefault
        }}>
            {children}
        </ThemeContext.Provider>
    );
};
