import { Link, useLocation } from 'react-router-dom';

const LINKS = [
  ['/', 'Home', /^\/$/],
  ['/explore', 'Explore roles', /^\/(explore|role|pay)/],
  ['/library', 'My library', /^\/(library|practice)/],
  ['/admin', 'Admin', /^\/admin/],
];

export default function Sidebar() {
  const { pathname } = useLocation();
  return (
    <nav className="side">
      <div className="logo">Role<span>Ready</span></div>
      {LINKS.map(([to, label, re]) => (
        <Link key={to} to={to} className={re.test(pathname) ? 'on' : ''}>{label}</Link>
      ))}
    </nav>
  );
}
