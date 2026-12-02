import { Link } from 'react-router-dom';
import LegacyBadge from '../components/LegacyBadge';
import ProjectCard from '../components/ProjectCard';
import ProjectFilterBar from '../components/ProjectFilterBar';
import Button from '../components/ui/Button';
import { buttonVariants } from '../components/ui/buttonVariants';
import withLogger from '../hoc/withLogger';

const LoggedProjectCard = withLogger(ProjectCard, 'FeaturedProjectCard');

const Home = ({
  projects,
  totalCount,
  completedCount,
  filter,
  isPending,
  onFilterChange,
  onSelectProject,
}) => {
  const featuredProject = projects.find((project) => !project.isCompleted) || null;
  const gridProjects = featuredProject
    ? projects.filter((project) => project.id !== featuredProject.id)
    : projects;

  return (
    <div className="space-y-10">
      <section
        aria-labelledby="home-hero-title"
        className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch"
      >
        <div className="flex flex-col justify-between gap-6 rounded-lg border border-[var(--border)] border-t-4 border-t-[#f5c400] bg-[var(--surface)] p-6 sm:p-8 lg:col-span-7">
          <div className="space-y-4">
            <h1
              id="home-hero-title"
              className="fluid-h1 font-bold text-[var(--heading)]"
            >
              Bludylan Cyrus Pizarra
            </h1>

            <p className="max-w-[62ch] text-base leading-relaxed text-[var(--text)]">
              2nd Year BS Information Technology student at Asia Pacific College in
              Magallanes, Makati City. Focused on frontend engineering, relational
              databases, UI/UX design, algorithmic problem solving, and embedded
              hardware architectures.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/projects"
              className={buttonVariants({ variant: 'secondary' })}
            >
              View All {totalCount} Projects
            </Link>
            <Link
              to="/contact"
              className={buttonVariants({ variant: 'primary' })}
            >
              Send an Inquiry
            </Link>
            <a
              href="https://github.com/BluPizarra"
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: 'outline' })}
            >
              GitHub (@BluPizarra)
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <LegacyBadge />
        </div>
      </section>

      {featuredProject && (
        <section aria-labelledby="featured-lab-heading" className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border)] pb-3">
            <h2
              id="featured-lab-heading"
              className="text-xl font-bold text-[var(--heading)]"
            >
              Active Coursework Lab
            </h2>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Current Build
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <LoggedProjectCard
              featured
              {...featuredProject}
              onSelect={onSelectProject}
            />
          </div>
        </section>
      )}

      <section aria-labelledby="projects-section-heading" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <h2
              id="projects-section-heading"
              className="text-xl font-bold text-[var(--heading)]"
            >
              GitHub Projects
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {completedCount} completed builds and {totalCount - completedCount}{' '}
              active lab across coursework and open-source tooling.
            </p>
          </div>

          <ProjectFilterBar
            filter={filter}
            totalCount={totalCount}
            completedCount={completedCount}
            isPending={isPending}
            onFilterChange={onFilterChange}
          />
        </div>

        {gridProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {gridProjects.map((proj) => (
              <LoggedProjectCard
                key={proj.id}
                {...proj}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 text-center">
            <p className="text-sm font-medium text-[var(--text)]">
              No projects match the current filter.
            </p>
            <div className="mt-4">
              <Button variant="outline" onClick={() => onFilterChange('ALL')}>
                Show All Projects
              </Button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
