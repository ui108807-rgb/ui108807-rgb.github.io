import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const segment = location.pathname.split('/')[1] || '';

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="nav-wrap">
      <nav className="container nav" aria-label="주 메뉴">
        <Link className="wordmark" to="/">
          <span className="wordmark-pixel" aria-hidden="true" />
          LEE WOOSUNG
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-label="메뉴 열기/닫기"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.path === '/' ? segment === '' : segment === item.path.slice(1);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={isActive ? 'active' : ''}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
