import { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import {
    SiNextdotjs,
    SiReact,
    SiTypescript,
    SiJavascript,
    SiNodedotjs,
    SiExpress,
    SiPostgresql,
    SiPrisma,
    SiStripe,
    SiTailwindcss,
    SiMongodb,
    SiFirebase,
    SiJsonwebtokens,
    SiLaravel,
    SiPhp,
    SiVuedotjs,
    SiMysql,
    SiVercel,
} from 'react-icons/si';
import {
    ArrowUpRight,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Code2,
    ExternalLink,
    Globe,
    Layers,
    Lock,
    Search,
    X,
    Zap,
} from 'lucide-react';
import './Projects.css';

const ACCENT_THEMES = [
    {
        primary: '#3b82f6',
        secondary: '#06b6d4',
        glow: 'rgba(59, 130, 246, 0.22)',
        softBg: 'rgba(59, 130, 246, 0.1)',
        border: 'rgba(59, 130, 246, 0.28)',
    },
    {
        primary: '#8b5cf6',
        secondary: '#ec4899',
        glow: 'rgba(139, 92, 246, 0.22)',
        softBg: 'rgba(139, 92, 246, 0.1)',
        border: 'rgba(139, 92, 246, 0.28)',
    },
    {
        primary: '#10b981',
        secondary: '#3b82f6',
        glow: 'rgba(16, 185, 129, 0.2)',
        softBg: 'rgba(16, 185, 129, 0.1)',
        border: 'rgba(16, 185, 129, 0.28)',
    },
    {
        primary: '#f59e0b',
        secondary: '#6366f1',
        glow: 'rgba(245, 158, 11, 0.2)',
        softBg: 'rgba(245, 158, 11, 0.1)',
        border: 'rgba(245, 158, 11, 0.28)',
    },
];

const TECH_META = {
    'next.js': { label: 'Next.js', Icon: SiNextdotjs, color: null },
    nextjs: { label: 'Next.js', Icon: SiNextdotjs, color: null },
    react: { label: 'React', Icon: SiReact, color: '#38bdf8' },
    'react.js': { label: 'React.js', Icon: SiReact, color: '#38bdf8' },
    typescript: { label: 'TypeScript', Icon: SiTypescript, color: '#3178c6' },
    javascript: { label: 'JavaScript', Icon: SiJavascript, color: '#eab308' },
    'node.js': { label: 'Node.js', Icon: SiNodedotjs, color: '#22c55e' },
    nodejs: { label: 'Node.js', Icon: SiNodedotjs, color: '#22c55e' },
    'express.js': { label: 'Express.js', Icon: SiExpress, color: null },
    express: { label: 'Express.js', Icon: SiExpress, color: null },
    postgresql: { label: 'PostgreSQL', Icon: SiPostgresql, color: '#3b82f6' },
    postgres: { label: 'PostgreSQL', Icon: SiPostgresql, color: '#3b82f6' },
    prisma: { label: 'Prisma', Icon: SiPrisma, color: '#38bdf8' },
    'prisma orm': { label: 'Prisma ORM', Icon: SiPrisma, color: '#38bdf8' },
    stripe: { label: 'Stripe', Icon: SiStripe, color: '#635bff' },
    'tailwind css': { label: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06b6d4' },
    tailwindcss: { label: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06b6d4' },
    mongodb: { label: 'MongoDB', Icon: SiMongodb, color: '#22c55e' },
    firebase: { label: 'Firebase', Icon: SiFirebase, color: '#f59e0b' },
    jwt: { label: 'JWT', Icon: SiJsonwebtokens, color: '#c084fc' },
    laravel: { label: 'Laravel', Icon: SiLaravel, color: '#ff2d20' },
    php: { label: 'PHP', Icon: SiPhp, color: '#818cf8' },
    'vue.js': { label: 'Vue.js', Icon: SiVuedotjs, color: '#10b981' },
    mysql: { label: 'MySQL', Icon: SiMysql, color: '#0ea5e9' },
    vercel: { label: 'Vercel', Icon: SiVercel, color: null },
};

const PRIORITY_FILTERS = [
    'laravel',
    'next.js',
    'react',
    'vue.js',
    'typescript',
    'postgresql',
    'mysql',
    'mongodb',
];

const getTechInfo = (rawTech = '') => {
    const cleaned = rawTech.trim();
    const key = cleaned.toLowerCase();
    if (TECH_META[key]) {
        return { key, ...TECH_META[key] };
    }
    return { key, label: cleaned, Icon: Code2, color: '#3b82f6' };
};

const parseProjectTitle = (rawTitle = '') => {
    const parts = rawTitle.split(/\s+[–—-]\s+/);
    if (parts.length >= 2) {
        return {
            name: parts[0].trim(),
            subtitle: parts.slice(1).join(' – ').trim(),
        };
    }
    return {
        name: rawTitle.trim(),
        subtitle: 'Full Stack Application',
    };
};

const formatDomain = (url = '') => {
    if (!url) return 'localhost:3000';
    try {
        const parsed = new URL(url);
        return parsed.hostname.replace(/^www\./, '');
    } catch {
        return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    }
};

const Projects = ({ projects = [] }) => {
    const [activeFilter, setActiveFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [canScrollFiltersLeft, setCanScrollFiltersLeft] = useState(false);
    const [canScrollFiltersRight, setCanScrollFiltersRight] = useState(false);
    const listRef = useRef(null);
    const filterStripRef = useRef(null);
    const itemRefs = useRef([]);
    const isFirstRender = useRef(true);
    const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });

    // Auto-build compact filter tabs from projects
    const filterTabs = useMemo(() => {
        const counts = new Map();
        const labels = new Map();

        projects.forEach((project) => {
            const seen = new Set();
            (project.tech || []).forEach((t) => {
                const info = getTechInfo(t);
                const canonicalKey = info.label.toLowerCase();
                if (!seen.has(canonicalKey)) {
                    seen.add(canonicalKey);
                    counts.set(canonicalKey, (counts.get(canonicalKey) || 0) + 1);
                    labels.set(canonicalKey, info.label);
                }
            });
        });

        const sorted = Array.from(counts.keys()).sort((a, b) => {
            const pa = PRIORITY_FILTERS.indexOf(a);
            const pb = PRIORITY_FILTERS.indexOf(b);
            if (pa !== -1 && pb !== -1) return pa - pb;
            if (pa !== -1) return -1;
            if (pb !== -1) return 1;
            return (counts.get(b) || 0) - (counts.get(a) || 0);
        });

        return [
            { key: 'All', label: 'All', count: projects.length },
            ...sorted.slice(0, 10).map((key) => ({
                key,
                label: labels.get(key),
                count: counts.get(key),
            })),
        ];
    }, [projects]);

    const updateFilterScrollState = () => {
        const el = filterStripRef.current;
        if (!el) return;
        setCanScrollFiltersLeft(el.scrollLeft > 2);
        setCanScrollFiltersRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
    };

    useEffect(() => {
        const el = filterStripRef.current;
        updateFilterScrollState();
        window.addEventListener('resize', updateFilterScrollState);

        if (!el) {
            return () => window.removeEventListener('resize', updateFilterScrollState);
        }

        const onWheel = (e) => {
            if (el.scrollWidth <= el.clientWidth) return;
            if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                e.preventDefault();
                el.scrollLeft += e.deltaY;
            }
        };

        el.addEventListener('wheel', onWheel, { passive: false });
        return () => {
            window.removeEventListener('resize', updateFilterScrollState);
            el.removeEventListener('wheel', onWheel);
        };
    }, [filterTabs]);

    const scrollFiltersBy = (amount) => {
        const el = filterStripRef.current;
        if (!el) return;
        el.scrollBy({ left: amount, behavior: 'smooth' });
    };

    const handleFilterMouseDown = (e) => {
        const el = filterStripRef.current;
        if (!el) return;
        dragState.current = {
            isDown: true,
            startX: e.pageX - el.offsetLeft,
            scrollLeft: el.scrollLeft,
            moved: false,
        };
    };

    const handleFilterMouseMove = (e) => {
        const el = filterStripRef.current;
        if (!el || !dragState.current.isDown) return;
        const x = e.pageX - el.offsetLeft;
        const walk = x - dragState.current.startX;
        if (Math.abs(walk) > 4) {
            dragState.current.moved = true;
            el.scrollLeft = dragState.current.scrollLeft - walk;
        }
    };

    const handleFilterMouseUpOrLeave = () => {
        dragState.current.isDown = false;
        setTimeout(() => {
            dragState.current.moved = false;
        }, 0);
    };

    // Filtered projects list
    const filteredProjects = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return projects.filter((project) => {
            const matchesFilter =
                activeFilter === 'All' ||
                (project.tech || []).some(
                    (t) => getTechInfo(t).label.toLowerCase() === activeFilter
                );

            if (!matchesFilter) return false;
            if (!q) return true;

            const text = [
                project.title || '',
                project.description || '',
                ...(project.features || []),
                ...(project.tech || []),
            ]
                .join(' ')
                .toLowerCase();

            return text.includes(q);
        });
    }, [projects, activeFilter, searchQuery]);

    const safeIndex =
        filteredProjects.length === 0
            ? 0
            : Math.min(selectedIndex, filteredProjects.length - 1);

    const activeProject = filteredProjects[safeIndex] || null;
    const theme = ACCENT_THEMES[safeIndex % ACCENT_THEMES.length];

    // Keep selected item visible inside the sidebar container ONLY (never scrolls window!)
    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        const container = listRef.current;
        const el = itemRefs.current[safeIndex];
        if (!container || !el) return;

        if (container.scrollWidth > container.clientWidth + 10) {
            const targetLeft = el.offsetLeft - container.clientWidth / 2 + el.offsetWidth / 2;
            container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
        } else if (container.scrollHeight > container.clientHeight + 10) {
            const elTop = el.offsetTop;
            const elBottom = elTop + el.offsetHeight;
            if (elTop < container.scrollTop) {
                container.scrollTo({ top: Math.max(0, elTop - 10), behavior: 'smooth' });
            } else if (elBottom > container.scrollTop + container.clientHeight) {
                container.scrollTo({
                    top: elBottom - container.clientHeight + 10,
                    behavior: 'smooth',
                });
            }
        }
    }, [safeIndex]);

    const handleSelectFilter = (key) => {
        setActiveFilter(key);
        setSelectedIndex(0);
    };

    const handleSearch = (val) => {
        setSearchQuery(val);
        setSelectedIndex(0);
    };

    const stepProject = (dir) => {
        if (filteredProjects.length <= 1) return;
        setSelectedIndex((prev) => {
            const base = Math.min(prev, filteredProjects.length - 1);
            return (base + dir + filteredProjects.length) % filteredProjects.length;
        });
    };

    return (
        <section id="projects" className="projects-studio-section">
            <div className="section-container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="section-title skills-intro">
                        Featured <span>Projects</span>
                    </h2>
                    <div className="section-line"></div>
                    <p className="section-desc">
                        Interactive showcase of full-stack applications — select any project to explore its architecture
                    </p>
                </motion.div>

                <motion.div
                    className="projects-studio-shell"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                >
                    {/* LEFT DOCK: Project Explorer Rail (Fixed height, scales to 50+ projects with internal scroll) */}
                    <aside className="studio-sidebar" aria-label="Project directory">
                        <div className="sidebar-top">
                            <div className="sidebar-title-row">
                                <span className="sidebar-eyebrow">
                                    <Globe size={13} />
                                    Project Directory
                                </span>
                                <span className="sidebar-counter">
                                    {filteredProjects.length > 0
                                        ? `${String(safeIndex + 1).padStart(2, '0')} / ${String(
                                              filteredProjects.length
                                          ).padStart(2, '0')}`
                                        : '00 / 00'}
                                </span>
                            </div>

                            <div className="sidebar-search">
                                <Search size={14} className="sidebar-search-icon" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => handleSearch(e.target.value)}
                                    placeholder="Quick find project or tech..."
                                    aria-label="Search projects"
                                />
                                {searchQuery && (
                                    <button
                                        type="button"
                                        className="sidebar-search-clear"
                                        onClick={() => handleSearch('')}
                                        aria-label="Clear search"
                                    >
                                        <X size={12} />
                                    </button>
                                )}
                            </div>

                            <div className="sidebar-filter-wrap">
                                {canScrollFiltersLeft && (
                                    <button
                                        type="button"
                                        className="filter-scroll-btn left"
                                        onClick={() => scrollFiltersBy(-140)}
                                        aria-label="Scroll filters left"
                                    >
                                        <ChevronLeft size={14} />
                                    </button>
                                )}

                                <div
                                    ref={filterStripRef}
                                    className="sidebar-filter-strip"
                                    role="tablist"
                                    onScroll={updateFilterScrollState}
                                    onMouseDown={handleFilterMouseDown}
                                    onMouseMove={handleFilterMouseMove}
                                    onMouseUp={handleFilterMouseUpOrLeave}
                                    onMouseLeave={handleFilterMouseUpOrLeave}
                                >
                                    {filterTabs.map((tab) => {
                                        const isActive = activeFilter === tab.key;
                                        return (
                                            <button
                                                key={tab.key}
                                                type="button"
                                                role="tab"
                                                aria-selected={isActive}
                                                className={`sidebar-filter-chip ${isActive ? 'active' : ''}`}
                                                onClick={() => {
                                                    if (!dragState.current.moved) {
                                                        handleSelectFilter(tab.key);
                                                    }
                                                }}
                                            >
                                                {tab.label}
                                            </button>
                                        );
                                    })}
                                </div>

                                {canScrollFiltersRight && (
                                    <button
                                        type="button"
                                        className="filter-scroll-btn right"
                                        onClick={() => scrollFiltersBy(140)}
                                        aria-label="Scroll filters right"
                                    >
                                        <ChevronRight size={14} />
                                    </button>
                                )}
                            </div>
                        </div>

                        <div
                            ref={listRef}
                            className="sidebar-list"
                            role="listbox"
                            aria-label="Projects list"
                        >
                            {filteredProjects.length > 0 ? (
                                filteredProjects.map((project, idx) => {
                                    const isSelected = idx === safeIndex;
                                    const { name, subtitle } = parseProjectTitle(project.title);
                                    const itemAccent = ACCENT_THEMES[idx % ACCENT_THEMES.length];
                                    const previewIcons = (project.tech || [])
                                        .slice(0, 3)
                                        .map(getTechInfo);

                                    return (
                                        <button
                                            key={project.id ?? `${name}-${idx}`}
                                            ref={(el) => {
                                                itemRefs.current[idx] = el;
                                            }}
                                            type="button"
                                            role="option"
                                            aria-selected={isSelected}
                                            className={`sidebar-project-item ${isSelected ? 'active' : ''}`}
                                            onClick={() => setSelectedIndex(idx)}
                                            style={{ '--item-accent': itemAccent.primary }}
                                        >
                                            {isSelected && (
                                                <motion.div
                                                    className="sidebar-active-bg"
                                                    layoutId="studioActiveProject"
                                                    transition={{
                                                        type: 'spring',
                                                        stiffness: 380,
                                                        damping: 32,
                                                    }}
                                                />
                                            )}

                                            <span className="sidebar-item-num">
                                                {String(idx + 1).padStart(2, '0')}
                                            </span>

                                            <div className="sidebar-item-info">
                                                <span className="sidebar-item-name">{name}</span>
                                                <span className="sidebar-item-sub">{subtitle}</span>
                                            </div>

                                            <div className="sidebar-item-icons">
                                                {previewIcons.map((t, i) => {
                                                    const IconComp = t.Icon;
                                                    return (
                                                        <span
                                                            key={i}
                                                            className={`mini-tech-icon ${!t.color ? 'mono-icon' : ''}`}
                                                            style={t.color ? { color: t.color } : undefined}
                                                            title={t.label}
                                                        >
                                                            <IconComp size={13} />
                                                        </span>
                                                    );
                                                })}
                                            </div>
                                        </button>
                                    );
                                })
                            ) : (
                                <div className="sidebar-empty">
                                    <p>No matching projects found.</p>
                                    <button
                                        type="button"
                                        className="sidebar-reset-btn"
                                        onClick={() => {
                                            setActiveFilter('All');
                                            setSearchQuery('');
                                            setSelectedIndex(0);
                                        }}
                                    >
                                        Reset filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </aside>

                    {/* RIGHT STAGE: Rich Interactive Browser Spotlight Window */}
                    <div
                        className="studio-stage"
                        style={{
                            '--stage-primary': theme.primary,
                            '--stage-secondary': theme.secondary,
                            '--stage-glow': theme.glow,
                            '--stage-soft': theme.softBg,
                            '--stage-border': theme.border,
                        }}
                    >
                        <div className="stage-ambient-orb orb-1"></div>
                        <div className="stage-ambient-orb orb-2"></div>

                        {/* macOS / Browser Top Window Chrome */}
                        <div className="stage-window-bar">
                            <div className="window-dots" aria-hidden="true">
                                <span className="win-dot red"></span>
                                <span className="win-dot amber"></span>
                                <span className="win-dot green"></span>
                            </div>

                            {activeProject?.liveDemo ? (
                                <a
                                    href={activeProject.liveDemo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="window-address-pill"
                                    title="Open live application"
                                >
                                    <Lock size={11} className="address-lock" />
                                    <span>{formatDomain(activeProject.liveDemo)}</span>
                                    <ArrowUpRight size={13} className="address-arrow" />
                                </a>
                            ) : (
                                <div className="window-address-pill static">
                                    <Lock size={11} className="address-lock" />
                                    <span>portfolio.showcase</span>
                                </div>
                            )}

                            <div className="window-nav-controls">
                                <button
                                    type="button"
                                    className="window-step-btn"
                                    onClick={() => stepProject(-1)}
                                    disabled={filteredProjects.length <= 1}
                                    aria-label="Previous project"
                                    title="Previous project"
                                >
                                    <ChevronLeft size={16} />
                                </button>
                                <button
                                    type="button"
                                    className="window-step-btn"
                                    onClick={() => stepProject(1)}
                                    disabled={filteredProjects.length <= 1}
                                    aria-label="Next project"
                                    title="Next project"
                                >
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Active Project Stage Content */}
                        {activeProject ? (
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeProject.id ?? activeProject.title}
                                    className="stage-content"
                                    initial={{ opacity: 0, y: 14 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -12 }}
                                    transition={{ duration: 0.24, ease: 'easeOut' }}
                                >
                                    {(() => {
                                        const { name } = parseProjectTitle(
                                            activeProject.title
                                        );
                                        const techInfos = (activeProject.tech || []).map(
                                            getTechInfo
                                        );
                                        const spotlightIcons = techInfos.slice(0, 4);
                                        const numFormatted = String(safeIndex + 1).padStart(2, '0');

                                        return (
                                            <>
                                                {/* Stage Hero Banner */}
                                                <div className="stage-hero">
                                                    <div className="stage-hero-text">
                                                        <h3 className="stage-project-title">
                                                            {name}
                                                        </h3>

                                                        <p className="stage-project-desc">
                                                            {activeProject.description}
                                                        </p>
                                                    </div>

                                                    {/* Floating Brand Icon Dock + Watermark */}
                                                    <div className="stage-hero-visual" aria-hidden="true">
                                                        <span className="stage-watermark">
                                                            {numFormatted}
                                                        </span>
                                                        <div className="stage-icon-grid">
                                                            {spotlightIcons.map((t, i) => {
                                                                const IconComp = t.Icon;
                                                                return (
                                                                    <motion.div
                                                                        key={i}
                                                                        className={`stage-floating-tile ${!t.color ? 'mono-icon' : ''}`}
                                                                        style={
                                                                            t.color
                                                                                ? { color: t.color }
                                                                                : undefined
                                                                        }
                                                                        initial={{ scale: 0.85, opacity: 0 }}
                                                                        animate={{ scale: 1, opacity: 1 }}
                                                                        transition={{ delay: i * 0.06 }}
                                                                    >
                                                                        <IconComp size={24} />
                                                                    </motion.div>
                                                                );
                                                            })}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Inner Bento: Key Features + Full Icon Tech Stack */}
                                                <div className="stage-bento-grid">
                                                    <div className="stage-panel features-panel">
                                                        <div className="stage-panel-header">
                                                            <Layers size={15} />
                                                            <h4>Key Highlights &amp; Architecture</h4>
                                                        </div>
                                                        <ul className="stage-feature-list">
                                                            {(activeProject.features || []).map(
                                                                (feature, i) => (
                                                                    <li key={i}>
                                                                        <CheckCircle2
                                                                            size={16}
                                                                            className="stage-check-icon"
                                                                        />
                                                                        <span>{feature}</span>
                                                                    </li>
                                                                )
                                                            )}
                                                        </ul>
                                                    </div>

                                                    <div className="stage-panel stack-panel">
                                                        <div className="stage-panel-header">
                                                            <Zap size={15} />
                                                            <h4>Tech Stack</h4>
                                                        </div>
                                                        <div className="stage-tech-badges">
                                                            {techInfos.map((t, i) => {
                                                                const IconComp = t.Icon;
                                                                return (
                                                                    <span
                                                                        key={i}
                                                                        className="stage-tech-badge"
                                                                    >
                                                                        <span
                                                                            className={`badge-tech-icon ${!t.color ? 'mono-icon' : ''}`}
                                                                            style={
                                                                                t.color
                                                                                    ? { color: t.color }
                                                                                    : undefined
                                                                            }
                                                                        >
                                                                            <IconComp size={14} />
                                                                        </span>
                                                                        <span>{t.label}</span>
                                                                    </span>
                                                                );
                                                            })}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Bottom Action Bar */}
                                                <div className="stage-footer">
                                                    <div className="stage-cta-group">
                                                        {activeProject.liveDemo && (
                                                            <a
                                                                href={activeProject.liveDemo}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="stage-btn primary"
                                                            >
                                                                <span>Live Demo</span>
                                                                <ExternalLink size={15} />
                                                            </a>
                                                        )}
                                                        {activeProject.clientRepo && (
                                                            <a
                                                                href={activeProject.clientRepo}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="stage-btn"
                                                            >
                                                                <FaGithub size={15} />
                                                                <span>Client Repo</span>
                                                            </a>
                                                        )}
                                                        {activeProject.serverRepo && (
                                                            <a
                                                                href={activeProject.serverRepo}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="stage-btn"
                                                            >
                                                                <FaGithub size={15} />
                                                                <span>Server Repo</span>
                                                            </a>
                                                        )}
                                                        {!activeProject.clientRepo &&
                                                            !activeProject.serverRepo &&
                                                            activeProject.repo && (
                                                                <a
                                                                    href={activeProject.repo}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="stage-btn"
                                                                >
                                                                    <FaGithub size={15} />
                                                                    <span>Source Code</span>
                                                                </a>
                                                            )}
                                                    </div>

                                                    {/* Quick dot indicator (caps neatly if 50+ projects) */}
                                                    <div className="stage-progress-info">
                                                        {filteredProjects.length <= 8 ? (
                                                            <div className="stage-dots">
                                                                {filteredProjects.map((p, i) => (
                                                                    <button
                                                                        key={p.id ?? i}
                                                                        type="button"
                                                                        className={`stage-dot ${i === safeIndex ? 'active' : ''}`}
                                                                        onClick={() => setSelectedIndex(i)}
                                                                        aria-label={`Select project ${i + 1}`}
                                                                    />
                                                                ))}
                                                            </div>
                                                        ) : (
                                                            <span className="stage-fraction">
                                                                Project {safeIndex + 1} of{' '}
                                                                {filteredProjects.length}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </>
                                        );
                                    })()}
                                </motion.div>
                            </AnimatePresence>
                        ) : (
                            <div className="stage-empty-state">
                                <p>No project matches your current search or filter.</p>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
