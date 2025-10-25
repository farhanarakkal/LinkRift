import { Link as RouterLink, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { LogOut, LayoutDashboard, FolderCog, Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

interface NavbarProps {
  user?: { username: string; email: string } | null;
  onLogout?: () => void;
}

export function Navbar({ user, onLogout }: NavbarProps) {
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <RouterLink href={user ? "/dashboard" : "/"}>
          <div className="flex items-center gap-2 hover-elevate rounded-lg px-3 py-2 transition-all cursor-pointer" data-testid="link-logo">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-lg font-bold text-primary-foreground">LR</span>
            </div>
            <span className="text-xl font-bold text-foreground hidden sm:inline">LinkRift</span>
          </div>
        </RouterLink>

        <div className="flex items-center gap-3">
          {user && (
            <>
              <RouterLink href="/dashboard">
                <Button 
                  variant={location === "/dashboard" ? "default" : "ghost"}
                  className="hidden sm:flex"
                  data-testid="link-dashboard"
                >
                  <LayoutDashboard className="h-4 w-4 sm:mr-2" />
                  <span className="hidden sm:inline">Dashboard</span>
                </Button>
              </RouterLink>
              
              <RouterLink href="/admin">
                <Button 
                  variant={location === "/admin" ? "default" : "ghost"}
                  className="hidden sm:flex"
                  data-testid="link-admin"
                >
                  <FolderCog className="h-4 w-4 sm:mr-2" />
                  <span className="hidden sm:inline">Manage Links</span>
                </Button>
              </RouterLink>

              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-muted rounded-lg">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-sm font-medium text-foreground" data-testid="text-username">
                  {user.username}
                </span>
              </div>
            </>
          )}

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            data-testid="button-theme-toggle"
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>

          {user && (
            <Button
              variant="ghost"
              onClick={onLogout}
              data-testid="button-logout"
            >
              <LogOut className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
