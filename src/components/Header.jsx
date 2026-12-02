import { useContext, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ThemeContext } from '../context/themeContextValue';
import { buttonVariants } from './ui/buttonVariants';
import headerStyles from './Header.module.css';

const SunIcon = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 4.93-1.41 1.41" />
  </svg>
);

const MoonIcon = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects', end: false },
  { to: '/contact', label: 'Contact', end: false },
];

const Header = () => {
  const { state, dispatch } = useContext(ThemeContext);
  const { pathname } = useLocation();
  const [openPath, setOpenPath] = useState(null);
  const menuButtonRef = useRef(null);
  const menuOpen = openPath === pathname;

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenPath(null);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const themeLabel = state.darkMode ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <header className={headerStyles.siteHeader}>
      <nav className={headerStyles.navbar} aria-label="Main navigation">
        <div className={headerStyles.topRow}>
          <Link to="/" className={headerStyles.brand}>
            Bludylan Cyrus Pizarra
            <span className={headerStyles.brandDivider} aria-hidden="true">
              /
            </span>
            <span className={headerStyles.brandUnit}>APC</span>
          </Link>

          <div className={headerStyles.actions}>
            <div className={headerStyles.desktopLinks}>
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={headerStyles.navLink}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={state.darkMode}
              aria-label={themeLabel}
              title={themeLabel}
              className={`${headerStyles.slideToggle} ${
                state.darkMode ? headerStyles.slideToggleChecked : ''
              }`}
              onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
            >
              <span className={headerStyles.trackIcon} aria-hidden="true">
                <SunIcon size={13} />
              </span>
              <span className={headerStyles.trackIcon} aria-hidden="true">
                <MoonIcon size={13} />
              </span>
              <span className={headerStyles.slideThumb} aria-hidden="true">
                {state.darkMode ? <MoonIcon size={14} /> : <SunIcon size={14} />}
              </span>
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-panel"
              onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
              className={buttonVariants({
                variant: 'outline',
                size: 'sm',
                className: `${headerStyles.menuButton} border-[#ffdc5f] bg-[#102a71] text-[#fffdf0] hover:bg-[#001840] hover:text-[#ffdc5f]`,
              })}
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div id="mobile-nav-panel" className={headerStyles.mobilePanel}>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={headerStyles.mobileNavLink}
                onClick={() => setOpenPath(null)}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
