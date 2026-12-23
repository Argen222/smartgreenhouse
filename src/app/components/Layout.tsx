import { Outlet, NavLink, ScrollRestoration } from "react-router";
import { Sprout, LayoutDashboard, Sliders, LineChart, Leaf, Store, Phone } from "lucide-react";

const appLinks = [
  { to: "/", label: "Панель", icon: LayoutDashboard },
  { to: "/controls", label: "Управление", icon: Sliders },
  { to: "/monitoring", label: "Мониторинг", icon: LineChart },
  { to: "/plants", label: "Растения", icon: Leaf },
];

const businessLinks = [
  { to: "/services", label: "Услуги", icon: Store },
  { to: "/contacts", label: "Контакты", icon: Phone },
];

export function Layout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-100">
      <header className="bg-white border-b border-green-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-2 rounded-lg">
                <Sprout className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-semibold text-green-900">Умная Теплица</span>
            </div>
            <nav className="hidden lg:flex gap-1">
              {[...appLinks, ...businessLinks].map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/"}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-2 xl:px-3 py-2 rounded-lg transition-colors ${
                      isActive
                        ? "bg-green-100 text-green-700"
                        : "text-gray-600 hover:bg-green-50 hover:text-green-600"
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* На телефоне услуги и контакты стоят под названием сайта */}
          <nav className="lg:hidden grid grid-cols-2 gap-2 pb-3">
            {businessLinks.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center justify-center gap-2 py-2 rounded-lg border transition-colors ${
                    isActive
                      ? "bg-green-600 border-green-600 text-white"
                      : "border-green-200 text-green-700"
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 pb-28 lg:pb-8">
        <Outlet />
      </main>

      {/* На телефоне меню закреплено внизу экрана */}
      <nav className="lg:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 bg-white border-t border-green-200 pb-[env(safe-area-inset-bottom)]">
        {appLinks.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-2.5 text-xs transition-colors ${
                isActive ? "text-green-700 bg-green-50" : "text-gray-600"
              }`
            }
          >
            <Icon className="h-5 w-5" />
            {label}
          </NavLink>
        ))}
      </nav>
      <ScrollRestoration />
    </div>
  );
}
