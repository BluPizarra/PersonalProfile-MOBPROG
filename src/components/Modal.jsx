import { Badge } from './ui/Badge';
import Button from './ui/Button';
import { buttonVariants } from './ui/buttonVariants';
import { Dialog } from './ui/Dialog';

const Modal = ({ isOpen, onClose, project, projectTitle }) => {
  const resolvedTitle = project?.title || projectTitle || 'Project Details';

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="project-modal-title"
    >
      <div className="flex items-center justify-between gap-4 border-b-2 border-[#f5c400] bg-[#001840] px-5 py-4 text-[#fffdf0]">
        <h2
          id="project-modal-title"
          className="text-lg font-bold leading-snug text-[#ffdc5f]"
        >
          {resolvedTitle}
        </h2>
        <Button variant="primary" size="sm" onClick={onClose}>
          Close
        </Button>
      </div>

      <div className="space-y-4 p-5 leading-relaxed">
        {project ? (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="course">{project.course}</Badge>
              <Badge variant={project.isCompleted ? 'statusDone' : 'statusActive'}>
                {project.isCompleted ? 'Completed' : 'Active Lab'}
              </Badge>
            </div>

            <p className="text-sm leading-relaxed text-[var(--text)]">
              {project.summary}
            </p>

            {project.techStack?.length > 0 && (
              <div>
                <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="default" className="font-mono">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {(project.repoUrl || project.liveUrl) && (
              <div className="flex flex-wrap gap-3 border-t border-[var(--border)] pt-4">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonVariants({ variant: 'secondary' })}
                  >
                    View GitHub Repo
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonVariants({ variant: 'primary' })}
                  >
                    Open Live Demo
                  </a>
                )}
              </div>
            )}
          </>
        ) : (
          <p className="text-sm text-[var(--text)]">
            Built at Asia Pacific College. Ready for demonstration and code review.
          </p>
        )}
      </div>
    </Dialog>
  );
};

export default Modal;
