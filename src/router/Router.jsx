import {
  Children,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

const RouterContext = createContext(null);

function normalizePathname(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

function readLocation() {
  return {
    pathname: normalizePathname(window.location.pathname),
    search: window.location.search || '',
    hash: window.location.hash || '',
  };
}

export function RouterProvider({ children }) {
  const [location, setLocation] = useState(readLocation);

  useEffect(() => {
    const handlePopState = () => {
      setLocation(readLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [location.pathname, location.search, location.hash]);

  const navigate = useCallback((to) => {
    if (!to) return;

    if (
      to.startsWith('http://') ||
      to.startsWith('https://') ||
      to.startsWith('mailto:') ||
      to.startsWith('tel:')
    ) {
      window.location.href = to;
      return;
    }

    const url = new URL(to, window.location.origin);
    const nextPath = normalizePathname(url.pathname);
    const nextSearch = url.search || '';
    const nextHash = url.hash || '';
    const fullTarget = `${nextPath}${nextSearch}${nextHash}`;

    const currentFull = `${location.pathname}${location.search}${location.hash}`;
    if (fullTarget === currentFull) {
      if (nextHash) {
        const el = document.getElementById(nextHash.slice(1));
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    window.history.pushState({}, '', fullTarget);
    setLocation({
      pathname: nextPath,
      search: nextSearch,
      hash: nextHash,
    });
  }, [location.hash, location.pathname, location.search]);

  const value = useMemo(
    () => ({ location, navigate }),
    [location, navigate]
  );

  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
}

export function useLocation() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useLocation must be used inside RouterProvider');
  }
  return ctx.location;
}

export function useNavigate() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useNavigate must be used inside RouterProvider');
  }
  return ctx.navigate;
}

export function Link({ to, onClick, children, ...rest }) {
  const navigate = useNavigate();

  const handleClick = (event) => {
    if (onClick) onClick(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey
    ) {
      return;
    }

    if (
      typeof to === 'string' &&
      (to.startsWith('/') || to.startsWith('#'))
    ) {
      event.preventDefault();
      navigate(to);
    }
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

export function Route() {
  return null;
}

export function Routes({ children }) {
  const { pathname } = useLocation();
  const routeElements = Children.toArray(children).filter(isValidElement);

  const matched =
    routeElements.find(
      (child) => normalizePathname(child.props.path) === pathname
    ) ||
    routeElements.find((child) => child.props.path === '*') ||
    routeElements[0];

  return matched ? matched.props.element : null;
}
