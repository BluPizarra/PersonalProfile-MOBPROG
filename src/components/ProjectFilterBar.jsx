import Button from './ui/Button';

const ProjectFilterBar = ({
  filter,
  totalCount,
  completedCount,
  isPending,
  onFilterChange,
}) => {
  return (
    <div
      className="flex flex-wrap items-center gap-2"
      role="group"
      aria-label="Filter projects by completion status"
    >
      <Button
        variant={filter === 'ALL' ? 'secondary' : 'outline'}
        size="sm"
        aria-pressed={filter === 'ALL'}
        onClick={() => onFilterChange('ALL')}
      >
        All ({totalCount})
      </Button>

      <Button
        variant={filter === 'COMPLETED' ? 'secondary' : 'outline'}
        size="sm"
        aria-pressed={filter === 'COMPLETED'}
        onClick={() => onFilterChange('COMPLETED')}
      >
        Completed Only ({completedCount})
      </Button>

      {isPending && (
        <span
          role="status"
          aria-live="polite"
          className="px-2 font-mono text-xs font-semibold text-[var(--heading)]"
        >
          Updating list...
        </span>
      )}
    </div>
  );
};

export default ProjectFilterBar;
