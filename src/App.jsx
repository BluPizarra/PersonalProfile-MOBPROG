import {
  Suspense,
  lazy,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useTransition,
} from 'react';
import { Link, BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Modal from './components/Modal';
import { buttonVariants } from './components/ui/buttonVariants';
import { ThemeProvider } from './context/ThemeContext';
import { ThemeContext } from './context/themeContextValue';
import { GITHUB_PROJECTS } from './data/projects';
import Home from './pages/Home';
import Projects from './pages/Projects';
import './styles/global.css';
import './styles/variables.scss';

const ContactForm = lazy(() => import('./components/ContactForm'));

const CURRENT_YEAR = new Date().getFullYear();

const NotFound = () => (
  <section className="mx-auto max-w-xl rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
    <h1 className="fluid-h1 font-bold text-[var(--heading)]">Page Not Found</h1>
    <p className="mt-3 text-sm text-[var(--text-muted)]">
      The requested route does not exist in this portfolio.
    </p>
    <div className="mt-5">
      <Link to="/" className={buttonVariants({ variant: 'primary' })}>
        Return Home
      </Link>
    </div>
  </section>
);

const PortfolioContent = () => {
  const { state } = useContext(ThemeContext);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    document.title = state.darkMode
      ? 'Bludylan Cyrus Pizarra | APC Portfolio (Dark)'
      : 'Bludylan Cyrus Pizarra | APC Portfolio (Light)';
  }, [state.darkMode]);

  const completedCount = useMemo(
    () => GITHUB_PROJECTS.filter((project) => project.isCompleted).length,
    []
  );

  const filteredProjects = useMemo(() => {
    return GITHUB_PROJECTS.filter((project) =>
      filter === 'ALL' ? true : project.isCompleted
    );
  }, [filter]);

  const handleSelectProject = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  const handleFilterChange = (newFilter) => {
    startTransition(() => {
      setFilter(newFilter);
    });
  };

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--bg)] text-[var(--text)] transition-colors duration-150">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 focus:outline-none"
      >
        <Routes>
          <Route
            path="/"
            element={
              <Home
                projects={filteredProjects}
                totalCount={GITHUB_PROJECTS.length}
                completedCount={completedCount}
                filter={filter}
                isPending={isPending}
                onFilterChange={handleFilterChange}
                onSelectProject={handleSelectProject}
              />
            }
          />
          <Route
            path="/projects"
            element={
              <Projects
                projects={filteredProjects}
                totalCount={GITHUB_PROJECTS.length}
                completedCount={completedCount}
                filter={filter}
                isPending={isPending}
                onFilterChange={handleFilterChange}
                onSelectProject={handleSelectProject}
              />
            }
          />
          <Route
            path="/contact"
            element={
              <Suspense
                fallback={
                  <div
                    role="status"
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8 text-center text-sm font-semibold text-[var(--heading)]"
                  >
                    Loading contact form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="mt-12 border-t-2 border-[#f5c400] bg-[#001840] text-[#fffdf0]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-6">
          <div className="flex flex-col gap-1">
            <span className="text-base font-bold text-[#f5c400]">
              Bludylan Cyrus Pizarra
            </span>
            <span className="text-sm text-[#ffdc5f]">
              BS Information Technology &bull; Asia Pacific College &bull;
              Magallanes, Makati City
            </span>
          </div>

          <nav
            className="flex flex-wrap items-center gap-2"
            aria-label="Footer navigation"
          >
            <Link
              to="/"
              className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-[#fffdf0] transition-colors hover:bg-[#102a71] hover:text-[#f5c400]"
            >
              Home
            </Link>
            <Link
              to="/projects"
              className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-[#fffdf0] transition-colors hover:bg-[#102a71] hover:text-[#f5c400]"
            >
              Projects
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-[#fffdf0] transition-colors hover:bg-[#102a71] hover:text-[#f5c400]"
            >
              Contact
            </Link>
            <a
              href="https://github.com/BluPizarra"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-[#fffdf0] transition-colors hover:bg-[#102a71] hover:text-[#f5c400]"
            >
              GitHub (@BluPizarra)
            </a>
          </nav>
        </div>

        <div className="border-t border-[#102a71] bg-[#00112e] px-5 py-3 text-center text-xs text-[#ffdc5f]">
          &copy; {CURRENT_YEAR} Bludylan Cyrus Pizarra
        </div>
      </footer>

      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <Router basename={import.meta.env.BASE_URL}>
        <PortfolioContent />
      </Router>
    </ThemeProvider>
  );
}
