import { NavLink, Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border/60 bg-background/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2.5 group">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 rounded-full bg-primary/20" />
              <div className="absolute inset-1.5 rounded-full bg-primary/40" />
              <div className="absolute inset-3 rounded-full bg-primary" />
            </div>
            <span className="text-lg font-semibold text-foreground tracking-tight">
              羽径避难所
            </span>
          </NavLink>
          <nav className="flex gap-1">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`
              }
            >
              搜索
            </NavLink>
            <NavLink
              to="/report"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`
              }
            >
              上报
            </NavLink>
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 py-6 text-center space-y-1">
        <p className="text-xs text-muted-foreground">AvisFree Oasis · 愿你拥有安心的旅程</p>
        <p className="text-[10px] text-muted-foreground/50">本站信息由志愿者义务提供，仅供参考，不作为权威出行依据。</p>
      </footer>
    </div>
  );
};

export default Layout;
