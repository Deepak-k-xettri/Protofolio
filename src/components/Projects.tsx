import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Globe,
  Terminal,
  X,
} from 'lucide-react';
import {
  LINUX_SETUP_EXPLORER,
  SHOWCASE_CATEGORIES,
  SHOWCASE_PROJECTS,
  type ShowcaseCategory,
  type ShowcaseProject,
} from '../data/showcase';
import {
  filterShowcaseByTag,
  filterShowcaseProjects,
  isSafeExternalUrl,
  stepInterestIndex,
} from '../utils/portfolioLogic';
import { ProjectPlateArt } from './ProjectPlateArt';
import { Reveal } from './Reveal';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

function ProjectVisual({ project }: { project: ShowcaseProject }) {
  const [imgError, setImgError] = useState(false);

  if (project.image && !imgError) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#151719] border border-white/10 transition-colors duration-300 group-hover:border-white/25">
        <img
          src={project.image}
          alt={project.imageAlt ?? project.title}
          width={1376}
          height={768}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#151719]/75 via-transparent to-[#151719]/50"
        />
        <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] tracking-[0.06em] text-[#ECEEEA]">
          <span className="tabular-nums">Exploration {project.index}</span>
          <span>{project.stageLabel}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-sm border border-white/10 transition-colors duration-300 group-hover:border-white/25 overflow-hidden">
      <div className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
        <ProjectPlateArt
          variant={project.plateVariant ?? 'monolith'}
          index={project.index}
          label={project.status}
        />
      </div>
    </div>
  );
}

function LinuxSetupPlate() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#151719] border border-white/10 transition-colors duration-300 group-hover:border-white/25">
      <svg
        viewBox="0 0 640 400"
        className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="grad-linux-setup" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#292D30" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#151719" stopOpacity="1" />
          </linearGradient>
          <radialGradient id="glow-linux-setup" cx="50%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#B9BDC1" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#151719" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#grad-linux-setup)" />
        <rect width="640" height="400" fill="url(#glow-linux-setup)" />
        {/* Minimal tiling window wireframe inspired by Hyprland + Noctalia bar */}
        <g stroke="rgba(242,242,240,0.32)" fill="none" strokeWidth="1.2">
          <rect x="86" y="74" width="468" height="22" rx="2" fill="rgba(185,189,193,0.08)" />
          <line x1="106" y1="85" x2="162" y2="85" stroke="rgba(242,242,240,0.5)" />
          <line x1="482" y1="85" x2="534" y2="85" stroke="rgba(242,242,240,0.35)" />
          <rect x="86" y="108" width="248" height="218" rx="2" fill="rgba(185,189,193,0.04)" />
          <line x1="108" y1="138" x2="210" y2="138" stroke="rgba(242,242,240,0.48)" />
          <line x1="108" y1="160" x2="288" y2="160" stroke="rgba(255,255,255,0.18)" />
          <line x1="108" y1="180" x2="256" y2="180" stroke="rgba(255,255,255,0.16)" />
          <line x1="108" y1="200" x2="232" y2="200" stroke="rgba(255,255,255,0.14)" />
          <rect x="346" y="108" width="208" height="104" rx="2" fill="rgba(185,189,193,0.07)" stroke="rgba(242,242,240,0.5)" />
          <line x1="368" y1="138" x2="452" y2="138" stroke="rgba(242,242,240,0.48)" />
          <line x1="368" y1="160" x2="516" y2="160" stroke="rgba(255,255,255,0.2)" />
          <rect x="346" y="224" width="208" height="102" rx="2" fill="rgba(185,189,193,0.04)" />
          <line x1="368" y1="254" x2="440" y2="254" stroke="rgba(242,242,240,0.36)" />
          <line x1="368" y1="276" x2="496" y2="276" stroke="rgba(255,255,255,0.16)" />
        </g>
      </svg>

      <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] tracking-[0.06em] text-[#A4A8AC]">
        <span className="tabular-nums">Config {LINUX_SETUP_EXPLORER.index}</span>
        <span>Screenshots Pending</span>
      </div>
    </div>
  );
}

interface ProjectsProps {
  onOpenLinuxSetup: () => void;
}

export function Projects({ onOpenLinuxSetup }: ProjectsProps) {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] =
    useState<ShowcaseCategory>('All');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ShowcaseProject | null>(
    null
  );
  const dialogRef = useRef<HTMLDialogElement>(null);

  const categoryFiltered =
    selectedCategory === 'Linux Setup'
      ? []
      : filterShowcaseProjects(SHOWCASE_PROJECTS, selectedCategory);
  const visibleProjects = filterShowcaseByTag(categoryFiltered, selectedTag);

  const showLinuxTile =
    selectedCategory === 'Linux Setup' ||
    (selectedCategory === 'All' &&
      (!selectedTag ||
        LINUX_SETUP_EXPLORER.cardTags.some(
          (tag) => tag.toLowerCase() === selectedTag.toLowerCase()
        )));

  const activeModalIndex = activeProject
    ? visibleProjects.findIndex((p) => p.id === activeProject.id)
    : -1;
  const navigationList =
    activeModalIndex >= 0 ? visibleProjects : SHOWCASE_PROJECTS;
  const safeNavIndex =
    activeProject
      ? Math.max(
          0,
          navigationList.findIndex((p) => p.id === activeProject.id)
        )
      : 0;
  const activeProjectScreenshots = activeProject
    ? activeProject.gallery?.length
      ? activeProject.gallery
      : activeProject.image
        ? [
            {
              src: activeProject.image,
              alt: activeProject.imageAlt ?? activeProject.title,
            },
          ]
        : []
    : [];
  const activeProjectDetails = activeProject
    ? [
        { label: 'Problem', value: activeProject.problem },
        {
          label: 'My contribution',
          value: activeProject.contribution ?? activeProject.role,
        },
        { label: 'Challenge solved', value: activeProject.challengeSolved },
      ].filter((field) => field.value?.trim())
    : [];

  const handleStepProject = (delta: number) => {
    if (!activeProject || navigationList.length <= 1) return;
    const nextIdx = stepInterestIndex(safeNavIndex, delta, navigationList.length);
    setActiveProject(navigationList[nextIdx]);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeProject) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleStepProject(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleStepProject(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleSelectCategory = (category: ShowcaseCategory) => {
    setSelectedCategory(category);
    setSelectedTag(null);
  };

  const handleToggleTag = (tag: string) => {
    setSelectedTag((current) =>
      current && current.toLowerCase() === tag.toLowerCase() ? null : tag
    );
    setSelectedCategory('All');
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-[#202326] border-t border-white/10 py-24 md:py-32 px-6 md:px-10"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <p className="font-mono text-[12px] tracking-[0.08em] text-[#A4A8AC] tabular-nums">
                01 / Selected Projects
              </p>
              <h2
                id="projects-heading"
                className="mt-5 font-display text-[clamp(2rem,3.8vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#F2F2F0] max-w-[20ch]"
              >
                Things I&apos;ve explored. Things in progress.
              </h2>
              <p className="mt-4 max-w-[56ch] text-[15px] leading-[1.65] text-[#A4A8AC] text-pretty">
                Five website projects with verified live and repository links, plus a dedicated showcase for my customized Arch Linux setup.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter projects"
              className="flex flex-nowrap items-center gap-0.5 sm:gap-1 overflow-x-auto max-w-full border border-white/10 bg-[#151719] p-1 rounded-sm shrink-0"
            >
              {SHOWCASE_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category && !selectedTag;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectCategory(category)}
                    className={`relative min-h-[40px] px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-[12px] font-medium rounded-[2px] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isActive
                        ? 'text-[#151719]'
                        : 'text-[#A4A8AC] hover:text-[#F2F2F0] hover:bg-white/[0.06]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-filter-pill"
                        aria-hidden="true"
                        transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                        className="absolute inset-0 rounded-[2px] bg-[#F2F2F0]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active tag filter disclosure (shown only when a tag is clicked) */}
          <AnimatePresence initial={false}>
            {selectedTag && (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                data-testid="active-tag-filter"
                className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4 font-mono text-[12px] text-[#B9BDC1]"
              >
                <span>
                  Filtered by technology:{' '}
                  <strong className="font-medium text-[#F2F2F0]">
                    {selectedTag}
                  </strong>
                </span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedTag(null)}
                  className="underline decoration-white/30 underline-offset-4 text-[#F2F2F0] hover:decoration-[#F2F2F0] transition-colors"
                >
                  Clear filter
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>

        <motion.div
          layout={!prefersReduced}
          data-testid="project-grid"
          className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-10 gap-y-12"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.length === 0 && !showLinuxTile ? (
              <motion.div
                key="empty-filter"
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                className="md:col-span-2 lg:col-span-3 rounded-sm border border-white/10 bg-[#151719] p-10 text-center"
              >
                <p className="font-mono text-[12px] text-[#A4A8AC]">
                  No project entries added under {selectedCategory} yet.
                </p>
                <button
                  type="button"
                  onClick={() => handleSelectCategory('All')}
                  className="mt-4 inline-flex min-h-[40px] items-center rounded-sm border border-white/20 px-4 py-2 font-mono text-[12px] text-[#F2F2F0] hover:bg-white/10 transition-colors"
                >
                  Show all projects
                </button>
              </motion.div>
            ) : (
              visibleProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout={!prefersReduced}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.36,
                  delay: prefersReduced ? 0 : idx * 0.04,
                  ease: EASE_EDITORIAL,
                }}
                className="group flex h-full flex-col"
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`View details for ${project.title}`}
                  className="text-left focus-visible:outline-offset-4 rounded-sm"
                >
                  <ProjectVisual project={project} />
                </button>

                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-white/10 pb-3.5">
                  <p className="font-mono text-[12px] text-[#A4A8AC] flex items-center gap-2">
                    <span>{project.category}</span>
                    <span aria-hidden="true" className="text-white/25">
                      /
                    </span>
                    <span>{project.stageLabel}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="group/btn inline-flex items-center gap-1 font-mono text-[12px] text-[#F2F2F0] hover:text-[#B9BDC1] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>View details</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </button>
                </div>

                <h3 className="mt-4 font-display text-[24px] md:text-[26px] font-medium tracking-[-0.02em] text-[#F2F2F0]">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="text-left transition-colors hover:text-[#B9BDC1]"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#A4A8AC] max-w-[54ch]">
                  {project.shortDescription}
                </p>

                <div className="mt-auto pt-4 font-mono text-[12px] text-[#B9BDC1] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  {project.technologies.map((tech, techIdx) => {
                    const isTagActive =
                      selectedTag?.toLowerCase() === tech.toLowerCase();
                    return (
                      <span key={tech} className="inline-flex items-center gap-2.5">
                        {techIdx > 0 && (
                          <span aria-hidden="true" className="text-white/25">
                            ·
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => handleToggleTag(tech)}
                          aria-pressed={isTagActive}
                          aria-label={`Filter explorations by ${tech}`}
                          className={`underline-offset-4 transition-colors ${
                            isTagActive
                              ? 'text-[#F2F2F0] underline decoration-[#F2F2F0]'
                              : 'text-[#B9BDC1] hover:text-[#F2F2F0] hover:underline hover:decoration-white/40'
                          }`}
                        >
                          {tech}
                        </button>
                      </span>
                    );
                  })}
                </div>

                {(() => {
                  const safeGithubUrl = isSafeExternalUrl(project.githubUrl)
                    ? project.githubUrl
                    : undefined;
                  const safeLiveUrl = isSafeExternalUrl(project.liveUrl)
                    ? project.liveUrl
                    : undefined;
                  if (!safeGithubUrl && !safeLiveUrl) return null;

                  return (
                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-3.5 font-mono text-[12px]">
                      {safeGithubUrl && (
                        <a
                          href={safeGithubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View source code for ${project.title} on GitHub (opens in a new tab)`}
                          data-testid={`card-repo-${project.id}`}
                          className="group/link inline-flex items-center gap-1.5 text-[#A4A8AC] hover:text-[#F2F2F0] transition-colors"
                        >
                          <Code2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Source Code</span>
                          <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true" />
                        </a>
                      )}
                      {safeLiveUrl && (
                        <a
                          href={safeLiveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open live website for ${project.title} (opens in a new tab)`}
                          data-testid={`card-live-${project.id}`}
                          className="group/link inline-flex items-center gap-1.5 text-[#F2F2F0] hover:text-white transition-colors"
                        >
                          <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Live Website</span>
                          <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  );
                })()}
              </motion.article>
              ))
            )}

            {showLinuxTile && (
              <motion.article
                key={LINUX_SETUP_EXPLORER.id}
                layout={!prefersReduced}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.36,
                  delay: prefersReduced ? 0 : visibleProjects.length * 0.04,
                  ease: EASE_EDITORIAL,
                }}
                data-testid="linux-setup-tile"
                className="group flex h-full flex-col"
              >
                <button
                  type="button"
                  onClick={onOpenLinuxSetup}
                  aria-label={`Open ${LINUX_SETUP_EXPLORER.title} configuration showcase`}
                  className="text-left focus-visible:outline-offset-4 rounded-sm"
                >
                  <LinuxSetupPlate />
                </button>

                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-white/10 pb-3.5">
                  <p className="font-mono text-[12px] text-[#A4A8AC] flex items-center gap-2">
                    <span>Linux Setup</span>
                    <span aria-hidden="true" className="text-white/25">
                      /
                    </span>
                    <span>Arch Linux</span>
                  </p>
                  <button
                    type="button"
                    onClick={onOpenLinuxSetup}
                    className="group/btn inline-flex items-center gap-1 font-mono text-[12px] text-[#F2F2F0] hover:text-[#B9BDC1] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Explore setup</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </button>
                </div>

                <h3 className="mt-4 font-display text-[24px] md:text-[26px] font-medium tracking-[-0.02em] text-[#F2F2F0]">
                  <button
                    type="button"
                    onClick={onOpenLinuxSetup}
                    className="text-left transition-colors hover:text-[#B9BDC1]"
                  >
                    {LINUX_SETUP_EXPLORER.title}
                  </button>
                </h3>

                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#A4A8AC] max-w-[54ch]">
                  {LINUX_SETUP_EXPLORER.subtitle} {LINUX_SETUP_EXPLORER.cardSummary}
                </p>

                <div className="mt-auto pt-4 font-mono text-[12px] text-[#B9BDC1] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  {LINUX_SETUP_EXPLORER.cardTags.map((tag, tagIdx) => {
                    const isTagActive =
                      selectedTag?.toLowerCase() === tag.toLowerCase();
                    return (
                      <span key={tag} className="inline-flex items-center gap-2.5">
                        {tagIdx > 0 && (
                          <span aria-hidden="true" className="text-white/25">
                            ·
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => handleToggleTag(tag)}
                          aria-pressed={isTagActive}
                          aria-label={`Filter explorations by ${tag}`}
                          className={`underline-offset-4 transition-colors ${
                            isTagActive
                              ? 'text-[#F2F2F0] underline decoration-[#F2F2F0]'
                              : 'text-[#B9BDC1] hover:text-[#F2F2F0] hover:underline hover:decoration-white/40'
                          }`}
                        >
                          {tag}
                        </button>
                      </span>
                    );
                  })}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-3.5 font-mono text-[12px]">
                  <button
                    type="button"
                    onClick={onOpenLinuxSetup}
                    data-testid="card-open-linux-setup"
                    className="group/link inline-flex items-center gap-1.5 text-[#F2F2F0] hover:text-white transition-colors"
                  >
                    <Terminal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Open Configuration Showcase</span>
                    <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Accessible native modal dialog for project details with Prev/Next navigation */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          setActiveProject(null);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveProject(null);
        }}
        aria-labelledby="project-dialog-title"
        data-testid="project-detail-dialog"
        className="vyxo-dialog m-auto w-[min(780px,calc(100vw-24px))] max-h-[calc(100svh-32px)] overflow-y-auto rounded-sm border border-white/15 bg-[#151719] p-0 text-[#F2F2F0]"
      >
        {activeProject && (
          <div>
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#151719] px-6 py-4">
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="group inline-flex min-h-[40px] items-center gap-2 font-mono text-[12px] text-[#B9BDC1] hover:text-[#F2F2F0] transition-colors whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
                <span>Back to Projects</span>
              </button>

              <div className="flex items-center gap-2">
                {navigationList.length > 1 && (
                  <div className="hidden sm:flex items-center gap-1 mr-1">
                    <button
                      type="button"
                      onClick={() => handleStepProject(-1)}
                      aria-label="Previous project"
                      data-testid="modal-prev-project"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 text-[#F2F2F0] transition-colors hover:bg-white/10 active:scale-[0.96]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStepProject(1)}
                      aria-label="Next project"
                      data-testid="modal-next-project"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 text-[#F2F2F0] transition-colors hover:bg-white/10 active:scale-[0.96]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#F2F2F0] transition-colors hover:bg-white/10 shrink-0 active:scale-[0.96]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                className="p-6 md:p-8"
              >
                <p className="font-mono text-[12px] text-[#A4A8AC] flex flex-wrap items-center gap-2">
                  <span className="tabular-nums">Entry {activeProject.index}</span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span>{activeProject.category}</span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span>{activeProject.stageLabel}</span>
                </p>

                <h3
                  id="project-dialog-title"
                  className="mt-2 font-display text-[26px] md:text-[32px] font-medium tracking-[-0.02em] text-[#F2F2F0]"
                >
                  {activeProject.title}
                </h3>

                <div className="mt-6">
                  <ProjectVisual project={activeProject} />
                </div>

                <p className="mt-6 text-[16px] leading-[1.7] text-[#D4D6D8]">
                  {activeProject.overview}
                </p>

                <dl className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-[13px]">
                  {activeProjectDetails.map((field) => (
                    <div key={field.label}>
                      <dt className="font-mono text-[10px] tracking-[0.06em] text-[#8E9499] uppercase">
                        {field.label}
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#F2F2F0]">
                        {field.value}
                      </dd>
                    </div>
                  ))}
                  {activeProject.team && (
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.06em] text-[#8E9499] uppercase">
                        Team
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#F2F2F0]">
                        {activeProject.team}
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.06em] text-[#8E9499] uppercase">
                      Status
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#F2F2F0]">
                      {activeProject.status}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="font-mono text-[11px] tracking-[0.06em] text-[#A4A8AC] mb-3">
                    Highlights
                  </p>
                  <ul className="space-y-2.5 text-[14px] leading-[1.6] text-[#C8CCD0]">
                    {activeProject.highlights.map((line, i) => (
                      <motion.li
                        key={i}
                        initial={prefersReduced ? false : { opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.24,
                          delay: i * 0.04,
                          ease: EASE_EDITORIAL,
                        }}
                        className="flex gap-3"
                      >
                        <span className="font-mono text-[12px] text-[#7C8288] tabular-nums shrink-0 mt-0.5">
                          0{i + 1}
                        </span>
                        <span>{line}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {activeProjectScreenshots.length > 0 && (
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="font-mono text-[11px] tracking-[0.06em] text-[#A4A8AC] mb-2">
                      Screenshots
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                      {activeProjectScreenshots.map((shot) => (
                        <img
                          key={shot.src}
                          src={shot.src}
                          alt={shot.alt}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[16/10] w-full rounded-sm border border-white/10 object-cover"
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="font-mono text-[11px] tracking-[0.06em] text-[#A4A8AC] mb-2">
                    Technologies &amp; Topics
                  </p>
                  <p className="font-mono text-[12px] text-[#D4D6D8] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    {activeProject.technologies.map((tech, idx) => (
                      <span key={tech} className="inline-flex items-center gap-2.5">
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-white/25">
                            ·
                          </span>
                        )}
                        <span>{tech}</span>
                      </span>
                    ))}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap items-center gap-3">
                    {(() => {
                      const safeGithubUrl = isSafeExternalUrl(
                        activeProject.githubUrl
                      )
                        ? activeProject.githubUrl
                        : undefined;
                      const safeLiveUrl = isSafeExternalUrl(
                        activeProject.liveUrl
                      )
                        ? activeProject.liveUrl
                        : undefined;

                      if (!safeGithubUrl && !safeLiveUrl) {
                        return (
                          <p className="font-mono text-[12px] text-[#A4A8AC]">
                            {activeProject.linksNote}
                          </p>
                        );
                      }

                      return (
                        <>
                          {safeGithubUrl && (
                            <a
                              href={safeGithubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-testid="modal-source-code-link"
                              className="group inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-white/20 px-4 py-2 text-[13px] font-medium text-[#F2F2F0] hover:bg-white/10 transition-colors"
                            >
                              <Code2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>Source Code</span>
                              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                            </a>
                          )}
                          {safeLiveUrl && (
                            <a
                              href={safeLiveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-testid="modal-live-website-link"
                              className="group inline-flex min-h-[40px] items-center gap-2 rounded-sm bg-[#F2F2F0] px-4 py-2 text-[13px] font-medium text-[#151719] hover:bg-white transition-colors"
                            >
                              <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>Live Website</span>
                              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                            </a>
                          )}
                        </>
                      );
                    })()}
                  </div>

                  <div className="flex items-center gap-2 ml-auto">
                    {navigationList.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleStepProject(1)}
                        className="sm:hidden inline-flex min-h-[40px] items-center gap-1 rounded-sm border border-white/15 px-3.5 py-2 font-mono text-[12px] text-[#F2F2F0] transition-colors hover:bg-white/10"
                      >
                        <span>Next</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveProject(null)}
                      className="min-h-[40px] rounded-sm bg-[#F2F2F0] px-5 py-2 text-[13px] font-medium text-[#151719] transition-colors hover:bg-white whitespace-nowrap shrink-0 active:scale-[0.98]"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </dialog>
    </section>
  );
}
