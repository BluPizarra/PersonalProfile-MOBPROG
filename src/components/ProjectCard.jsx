import { Badge } from './ui/Badge';
import Button from './ui/Button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/Card';
import { cn } from '../lib/utils';

const ProjectCard = ({
  id,
  title,
  course,
  summary,
  techStack = [],
  isCompleted,
  repoUrl,
  liveUrl,
  onSelect,
  featured = false,
}) => {
  const handleOpen = () =>
    onSelect({
      id,
      title,
      course,
      summary,
      techStack,
      isCompleted,
      repoUrl,
      liveUrl,
    });

  return (
    <Card
      className={cn(
        'flex flex-col justify-between transition-colors duration-150',
        isCompleted
          ? 'border-t-4 border-t-[#102a71] dark:border-t-[#ffdc5f]'
          : 'border-t-4 border-t-[#f5c400] bg-[var(--surface)]',
        featured && 'md:col-span-2 md:grid md:grid-cols-12 md:items-start md:gap-6 md:p-6'
      )}
    >
      <div className={cn(featured ? 'md:col-span-8' : 'flex-1')}>
        <CardHeader className={cn(featured && 'p-0')}>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <Badge variant="course">{course}</Badge>
            <Badge variant={isCompleted ? 'statusDone' : 'statusActive'}>
              {isCompleted ? 'Completed' : 'Active Lab'}
            </Badge>
          </div>
          <CardTitle className={cn(featured ? 'text-xl md:text-2xl' : 'text-lg')}>
            {title}
          </CardTitle>
        </CardHeader>

        <CardContent className={cn('pt-2', featured && 'px-0 pb-0')}>
          {summary && (
            <p className="text-sm leading-relaxed text-[var(--text)]">{summary}</p>
          )}
        </CardContent>
      </div>

      <div
        className={cn(
          'flex flex-col justify-between gap-4',
          featured
            ? 'mt-4 border-t border-[var(--border)] pt-4 md:col-span-4 md:mt-0 md:border-t-0 md:border-l md:pl-6 md:pt-0'
            : ''
        )}
      >
        <div className={cn(featured ? '' : 'px-5')}>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <Badge key={tech} variant="default" className="font-mono">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        <CardFooter className={cn(featured && 'p-0')}>
          <Button variant="secondary" onClick={handleOpen}>
            View Details
          </Button>
        </CardFooter>
      </div>
    </Card>
  );
};

export default ProjectCard;
