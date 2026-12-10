import { useMemo, useState } from 'react';
import { ArrowRight, Download, MapPin, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { FIELD_DELIVERY_ARCHIVE, PROJECTS, ProjectItem } from '../data/siteData';
import { TransformationShowcase } from '../components/TransformationShowcase';

interface ProjectsPageProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenBrochure: () => void;
}

const SECTORS = [
  'All Sectors',
  'Building & Structural',
  'Civil & Roads',
  'Industrial & Steel',
  'Interiors & Turnkey',
] as const;

const LOCATIONS = [
  'All Locations',
  'Lagos',
  'Ogun Corridor',
  'Abuja FCT',
  'National / Multi-Site',
] as const;

const STATUSES = ['All Statuses', 'Completed', 'Commissioned', 'In Delivery'] as const;

type SectorFilter = (typeof SECTORS)[number];
type LocationFilter = (typeof LOCATIONS)[number];
type StatusFilter = (typeof STATUSES)[number];
type SortMode = 'featured' | 'newest' | 'title';

function matchesLocation(projectLocation: string, selectedLocation: LocationFilter): boolean {
  if (selectedLocation === 'All Locations') return true;
  const loc = projectLocation.toLowerCase();
  if (selectedLocation === 'Lagos') return loc.includes('lagos');
  if (selectedLocation === 'Ogun Corridor') return loc.includes('ogun');
  if (selectedLocation === 'Abuja FCT') return loc.includes('abuja');
  if (selectedLocation === 'National / Multi-Site') {
    return loc === 'nigeria' || loc.includes('&');
  }
  return true;
}

export function ProjectsPage({ onSelectProject, onOpenBrochure }: ProjectsPageProps) {
  const [activeSector, setActiveSector] = useState<SectorFilter>('All Sectors');
  const [activeLocation, setActiveLocation] = useState<LocationFilter>('All Locations');
  const [activeStatus, setActiveStatus] = useState<StatusFilter>('All Statuses');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortMode>('featured');

  const hasActiveFilters =
    activeSector !== 'All Sectors' ||
    activeLocation !== 'All Locations' ||
    activeStatus !== 'All Statuses' ||
    searchQuery.trim().length > 0;

  const sectorCounts = useMemo(() => {
    const counts: Record<SectorFilter, number> = {
      'All Sectors': 0,
      'Building & Structural': 0,
      'Civil & Roads': 0,
      'Industrial & Steel': 0,
      'Interiors & Turnkey': 0,
    };
    const q = searchQuery.trim().toLowerCase();

    for (const project of PROJECTS) {
      if (!matchesLocation(project.location, activeLocation)) continue;
      if (activeStatus !== 'All Statuses' && project.status !== activeStatus) continue;
      if (q) {
        const haystack = `${project.title} ${project.client} ${project.sector} ${project.location} ${project.summary} ${project.solution}`.toLowerCase();
        if (!haystack.includes(q)) continue;
      }
      counts['All Sectors'] += 1;
      counts[project.sector] += 1;
    }
    return counts;
  }, [activeLocation, activeStatus, searchQuery]);

  const locationCounts = useMemo(() => {
    const counts: Record<LocationFilter, number> = {
      'All Locations': 0,
      Lagos: 0,
      'Ogun Corridor': 0,
      'Abuja FCT': 0,
      'National / Multi-Site': 0,
    };
    const q = searchQuery.trim().toLowerCase();

    for (const project of PROJECTS) {
      if (activeSector !== 'All Sectors' && project.sector !== activeSector) continue;
      if (activeStatus !== 'All Statuses' && project.status !== activeStatus) continue;
      if (q) {
        const haystack = `${project.title} ${project.client} ${project.sector} ${project.location} ${project.summary} ${project.solution}`.toLowerCase();
        if (!haystack.includes(q)) continue;
      }
      counts['All Locations'] += 1;
      (['Lagos', 'Ogun Corridor', 'Abuja FCT', 'National / Multi-Site'] as const).forEach(
        (locKey) => {
          if (matchesLocation(project.location, locKey)) {
            counts[locKey] += 1;
          }
        }
      );
    }
    return counts;
  }, [activeSector, activeStatus, searchQuery]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PROJECTS.filter((project) => {
      if (activeSector !== 'All Sectors' && project.sector !== activeSector) return false;
      if (!matchesLocation(project.location, activeLocation)) return false;
      if (activeStatus !== 'All Statuses' && project.status !== activeStatus) return false;
      if (q) {
        const haystack = `${project.title} ${project.client} ${project.sector} ${project.location} ${project.summary} ${project.challenge} ${project.solution}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'newest') {
      sorted.sort((a, b) => Number(b.year) - Number(a.year));
    } else if (sortBy === 'title') {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }
    return sorted;
  }, [activeSector, activeLocation, activeStatus, searchQuery, sortBy]);

  const resetAllFilters = () => {
    setActiveSector('All Sectors');
    setActiveLocation('All Locations');
    setActiveStatus('All Statuses');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="pt-28 bg-white dark:bg-[#050810]">
      {/* Page Editorial Header & Portfolio Archive */}
      <section className="pb-24 border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
                Portfolio &amp; Case Studies
              </p>
              <h1
                className="font-display font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.08 }}
              >
                Field-proven infrastructure, structural steel, and turnkey EPC commissions.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                Filter completed and active commissions by engineering sector, project location, delivery status, or keyword across athletics stadia, wide-span industrial steel portals, multi-storey institutional estates, rigid concrete roads, and command interiors.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenBrochure}
              className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-sm border border-[#14367D] dark:border-[#60A5FA] text-[#14367D] dark:text-[#60A5FA] hover:bg-[#14367D] hover:text-white dark:hover:bg-[#2D82C9] dark:hover:text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Portfolio Brochure (PDF)</span>
            </button>
          </div>

          {/* Multi-Faceted Sector, Location & Search Toolbar */}
          <div className="space-y-8">
            {/* Primary Hairline Underline Sector Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by engineering sector"
              className="flex items-center gap-6 overflow-x-auto no-scrollbar border-b border-slate-200 dark:border-slate-800"
            >
              {SECTORS.map((sector) => {
                const active = sector === activeSector;
                const count = sectorCounts[sector];
                return (
                  <button
                    key={sector}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSector(sector)}
                    className={`relative min-h-[44px] pb-2 inline-flex items-center gap-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                      active
                        ? 'text-[#14367D] dark:text-[#60A5FA] font-semibold'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100'
                    }`}
                  >
                    <span>{sector}</span>
                    <span
                      className={`font-mono-tabular text-[11px] ${
                        active ? 'text-[#14367D] dark:text-[#60A5FA]' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {count}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-px h-[2px] bg-[#14367D] dark:bg-[#60A5FA] transition-transform duration-150 origin-left ${
                        active ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Secondary Faceted Controls: Location Corridor + Status + Search + Sort */}
            <div className="p-4 sm:p-5 bg-[#F6F8FA] dark:bg-[#080D18] border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Location Filter Segmented Controls */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-[#14367D] dark:text-[#60A5FA]" aria-hidden="true" />
                    <span>Project Corridor / Location</span>
                  </div>
                  <div
                    role="group"
                    aria-label="Filter projects by corridor location"
                    className="flex flex-wrap items-center gap-2"
                  >
                    {LOCATIONS.map((location) => {
                      const active = location === activeLocation;
                      const count = locationCounts[location];
                      return (
                        <button
                          key={location}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setActiveLocation(location)}
                          className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-sm border text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#14367D] dark:bg-[#2D82C9] border-[#14367D] dark:border-[#2D82C9] text-white'
                              : 'bg-white dark:bg-[#050810] border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-950 dark:hover:border-slate-400'
                          }`}
                        >
                          <span>{location}</span>
                          <span
                            className={`font-mono-tabular text-[11px] ${
                              active ? 'text-sky-100' : 'text-slate-400 dark:text-slate-500'
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Keyword Search, Delivery Status, Sort */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:w-[540px] shrink-0">
                  <div className="relative sm:col-span-1">
                    <label htmlFor="project-search" className="sr-only">
                      Search projects by keyword, client, or specification
                    </label>
                    <Search
                      className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="project-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Keyword, client..."
                      className="w-full min-h-[40px] pl-9 pr-8 py-2 rounded-sm bg-white dark:bg-[#050810] border border-slate-300 dark:border-slate-700 text-base sm:text-xs text-slate-950 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#14367D] dark:focus:border-[#60A5FA]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search query"
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div>
                    <label htmlFor="project-status-filter" className="sr-only">
                      Filter by delivery status
                    </label>
                    <select
                      id="project-status-filter"
                      value={activeStatus}
                      onChange={(e) => setActiveStatus(e.target.value as StatusFilter)}
                      className="w-full min-h-[40px] px-3 py-2 rounded-sm bg-white dark:bg-[#050810] border border-slate-300 dark:border-slate-700 text-base sm:text-xs text-slate-950 dark:text-slate-100 focus:outline-none focus:border-[#14367D] dark:focus:border-[#60A5FA]"
                    >
                      {STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="project-sort" className="sr-only">
                      Sort projects
                    </label>
                    <select
                      id="project-sort"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortMode)}
                      className="w-full min-h-[40px] px-3 py-2 rounded-sm bg-white dark:bg-[#050810] border border-slate-300 dark:border-slate-700 text-base sm:text-xs text-slate-950 dark:text-slate-100 focus:outline-none focus:border-[#14367D] dark:focus:border-[#60A5FA]"
                    >
                      <option value="featured">Sort: Featured Order</option>
                      <option value="newest">Sort: Newest Year</option>
                      <option value="title">Sort: Alphabetical A–Z</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Active Result Count & Reset Bar */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#14367D] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span>
                    Showing{' '}
                    <span className="font-mono-tabular font-semibold text-slate-950 dark:text-white">
                      {filtered.length}
                    </span>{' '}
                    of{' '}
                    <span className="font-mono-tabular">{PROJECTS.length}</span> portfolio commissions
                  </span>
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#14367D] dark:text-[#60A5FA] hover:underline underline-offset-4 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset All Filters</span>
                  </button>
                )}
              </div>
            </div>

            {/* Clean Architectural Showcase Grid or Empty Recovery State */}
            {filtered.length === 0 ? (
              <div className="p-12 text-center border border-slate-200 dark:border-slate-800 bg-[#F6F8FA] dark:bg-[#080D18] space-y-4">
                <p className="font-display text-xl font-bold text-slate-950 dark:text-slate-50">
                  No commissions match this exact filter combination.
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                  Try widening your location corridor, delivery status, or clearing the keyword filter to browse our full multidisciplinary portfolio.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white text-xs sm:text-sm font-semibold hover:bg-[#0F2A63] dark:hover:bg-[#3B8FD6] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Reset Filters &amp; Show All {PROJECTS.length} Projects</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
                {filtered.map((project) => (
                  <article key={project.id} className="group flex flex-col">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="w-full h-full text-left flex flex-col justify-between gap-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B8FD6]"
                    >
                      <div className="space-y-4">
                        <div className="aspect-[4/3] overflow-hidden bg-slate-900">
                          <img
                            src={project.coverImage}
                            alt={project.title}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                        </div>

                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                            <span>{project.sector}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.location}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-tabular">{project.status}</span>
                          </div>
                          <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-950 dark:text-slate-50 group-hover:text-[#14367D] dark:group-hover:text-[#60A5FA] transition-colors">
                            {project.title}
                          </h2>
                          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {project.summary}
                          </p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                        <div>
                          <div className="font-mono-tabular text-base font-semibold text-slate-950 dark:text-white">
                            {project.metrics[0].value}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {project.metrics[0].label}
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14367D] dark:text-[#60A5FA]">
                          <span>Inspect ({project.gallery.length})</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Site-to-Handover Visual Transformation */}
      <TransformationShowcase />

      {/* Field Operations & Site Supervision Archive */}
      <section className="py-24 lg:py-28 bg-white dark:bg-[#050810]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
              On-Site Supervision &amp; HSE Culture
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
              Engineering discipline from setting-out peg to commissioning handover.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {FIELD_DELIVERY_ARCHIVE.map((item) => (
              <figure key={item.src} className="space-y-3">
                <div className="aspect-[4/3] overflow-hidden bg-slate-900">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1">
                  <div className="font-display text-sm font-bold text-slate-950 dark:text-slate-50">
                    {item.title}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
