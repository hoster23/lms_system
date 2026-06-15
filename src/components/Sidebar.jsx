import { NavLink } from 'react-router-dom';
import { Home, BookOpen, User, LogOut } from 'lucide-react';

export default function Sidebar({ onLogout }) {
  const navItems = [
    { path: '/', name: 'Dashboard', icon: Home },
    { path: '/courses', name: 'My Courses', icon: BookOpen },
    { path: '/profile', name: 'Profile', icon: User },
  ];

  return (
    /* Changed background from bg-slate-900 to bg-blue-950 (Deep Midnight Blue) */
    <aside className="w-64 bg-blue-950 text-white min-h-screen p-4 flex flex-col fixed left-0 top-0 justify-between border-r border-blue-900/50">
      <div>
        <div className="mb-8 px-4 py-2">
          {/* Enhanced the branding color text */}
          <h1 className="text-xl font-bold tracking-wider text-indigo-300">EduStream LMS</h1>
        </div>
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                /* Updated the unselected hover state to bg-blue-900/60 to match the blue base */
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/40' 
                      : 'text-blue-200 hover:bg-blue-900/60 hover:text-white'
                  }`
                }
              >
                <Icon size={20} />
                <span className="font-medium">{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Dynamic Log Out Interaction Button */}
      {/* Tweaked the hover color slightly to look cleaner against the new blue background */}
      <button
        onClick={onLogout}
        className="flex items-center gap-3 px-4 py-3 text-blue-300 hover:bg-red-950/80 hover:text-red-400 rounded-lg transition-colors w-full mt-auto mb-4"
      >
        <LogOut size={20} />
        <span className="font-medium">Sign Out</span>
      </button>
    </aside>
  );
}