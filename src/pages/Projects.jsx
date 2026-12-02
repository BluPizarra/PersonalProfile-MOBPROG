import { useMemo, useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import ProjectFilterBar from '../components/ProjectFilterBar';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { Label } from '../components/ui/Label';
import withLogger from '../hoc/withLogger';

const LoggedProjectCard = withLogger(ProjectCard, 'ProjectCard');

const Projects = ({
  projects,
  totalCount,
  completedCount,
  filter,
  isPending,
  onFilterChange,
  onSelectProject,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const visibleProjects = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return projects;

    return projects.filter((project) => {
      const inTitle = project.title.toLowerCase().includes(query);
      const inCourse = project.course.toLowerCase().includes(query);
      const inSummary = project.summary.toLowerCase().includes(query);
      const inStack = project.techStack.some((tech) =>
        tech.toLowerCase().includes(query)
      );
      return inTitle || inCourse || inSummary || inStack;
    });
  }, [projects, searchTerm]);

  const handleResetFilters = () => {
    setSearchTerm('');
    if (filter !== 'ALL') {
      onFilterChange('ALL');
    }
  };

  return (
    <section aria-labelledby="projects-page-title" className="space-y-6">
      <div className="space-y-2 border-b border-[var(--border)] pb-5">
        <h1
          id="projects-page-title"
          className="fluid-h1 font-bold text-[var(--heading)]"
        >
          GitHub Repository Showcase
        </h1>
        <p className="max-w-[65ch] text-base text-[var(--text-muted)]">
          Coursework, frontend systems, algorithms, and hardware builds from
          @BluPizarra.
        </p>
      </div>

      <div className="flex flex-col gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full sm:max-w-xs">
          <Label htmlFor="project-search">Search repositories</Label>
          <Input
            id="project-search"
            type="search"
            placeholder="Title, course (WEBPROG), or stack..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <ProjectFilterBar
          filter={filter}
          totalCount={totalCount}
          completedCount={completedCount}
          isPending={isPending}
          onFilterChange={onFilterChange}
        />
      </div>

      {visibleProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleProjects.map((proj) => (
            <LoggedProjectCard
              key={proj.id}
              {...proj}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      ) : (
        <div
          role="status"
          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8 text-center"
        >
          <h2 className="text-lg font-bold text-[var(--heading)]">
            No matching repositories
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            No projects matched &ldquo;{searchTerm.trim()}&rdquo; under the current
            status filter.
          </p>
          <div className="mt-4">
            <Button variant="outline" onClick={handleResetFilters}>
              Reset Search &amp; Filters
            </Button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
