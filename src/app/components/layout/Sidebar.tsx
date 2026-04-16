import { Link, useLocation } from 'react-router';
import { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Network,
  Inbox,
  Calendar,
  FolderKanban,
  FileText,
  MessageSquare,
  CheckSquare,
  Users,
  Palette,
  Bot,
  Plus,
  ChevronDown,
  Plug
} from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', matchPattern: '/dashboard' },
  { icon: Inbox, label: 'Inbox', path: '/inbox', matchPattern: '/inbox' },
  { icon: Calendar, label: 'Calendar', path: '/calendar', matchPattern: '/calendar' },
  { icon: FolderKanban, label: 'Projects', path: '/projects', matchPattern: '/projects' },
  { icon: FileText, label: 'Documents', path: '/documents', matchPattern: '/documents' },
  { icon: MessageSquare, label: 'Chat', path: '/chat/general', matchPattern: '/chat' },
  { icon: CheckSquare, label: 'Tasks', path: '/tasks', matchPattern: '/tasks' },
  { icon: Palette, label: 'Canvas', path: '/canvas/1', matchPattern: '/canvas' },
  { icon: Users, label: 'AI Team', path: '/ai-team', matchPattern: '/ai-team' },
  { icon: Plug, label: 'Integrations', path: '/integrations', matchPattern: '/integrations' },
];

export function Sidebar() {
  const location = useLocation();

  // Auto-expand projects when on a project route
  const isOnProjectRoute = location.pathname.startsWith('/projects');
  const [projectsExpanded, setProjectsExpanded] = useState(isOnProjectRoute);

  // Auto-expand when navigating to a project route
  useEffect(() => {
    if (isOnProjectRoute) {
      setProjectsExpanded(true);
    }
  }, [isOnProjectRoute]);

  return (
    <aside className="w-64 glass-panel border-r border-white/10 flex flex-col overflow-y-auto">
      <div className="p-6 border-b border-white/10">
        <Link to="/" className="block group">
          <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent group-hover:from-cyan-300 group-hover:to-purple-300 transition-all">
            AI Agency
          </h1>
          <p className="text-xs text-muted-foreground mt-1 group-hover:text-foreground/60 transition-colors">Human + AI Collaboration</p>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          // Improved active state logic
          const isActive = item.matchPattern === '/'
            ? location.pathname === '/'
            : location.pathname === item.matchPattern || location.pathname.startsWith(item.matchPattern + '/');

          const Icon = item.icon;
          const showBadge = item.label === 'Inbox';
          const isProjectsItem = item.label === 'Projects';

          // For Projects item, make it toggle instead of navigate
          if (isProjectsItem) {
            return (
              <div key={item.path}>
                <button
                  onClick={() => setProjectsExpanded(!projectsExpanded)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative
                    ${isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 text-cyan-400'
                      : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                  <ChevronDown className={`w-4 h-4 ml-auto transition-transform ${projectsExpanded ? 'rotate-180' : ''}`} />
                </button>

                {/* Collapseable Projects Section */}
                <div className={`overflow-hidden transition-all duration-300 ${projectsExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="pt-3 pb-2 space-y-2">
                    <Link to="/projects/new" className="mx-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 hover:shadow-lg hover:shadow-cyan-500/25 transition-all text-sm font-medium">
                      <Plus className="w-4 h-4" />
                      New Project
                    </Link>

                    <div className="pt-2">
                      <p className="text-xs text-muted-foreground px-4 mb-2 uppercase tracking-wider">Recent</p>
                      <div className="space-y-1">
                        <ProjectLink name="Plant 4 Assembly" members={6} id="1" />
                        <ProjectLink name="Q2 Financial Review" members={4} id="2" />
                        <ProjectLink name="Supplier Integration" members={5} id="3" />
                      </div>
                      <Link to="/projects" className="block mx-4 mt-3 text-xs text-cyan-400 hover:text-cyan-300 transition-colors text-center">
                        View All Projects →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          }

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative
                ${isActive
                  ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 text-cyan-400'
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                }
              `}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm">{item.label}</span>
              {showBadge && (
                <span className="ml-auto px-2 py-0.5 rounded-full bg-cyan-500 text-white text-xs font-bold">
                  4
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <div className="glass-card p-3 rounded-xl">
          <div className="flex items-center gap-2 mb-3">
            <Bot className="w-4 h-4 text-cyan-400" />
            <p className="text-xs font-medium">AI Collaborators Online</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 border-2 border-background flex items-center justify-center">
                <Bot className="w-3 h-3 text-white" />
              </div>
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 border-2 border-background flex items-center justify-center">
                <Bot className="w-3 h-3 text-white" />
              </div>
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 border-2 border-background flex items-center justify-center">
                <Bot className="w-3 h-3 text-white" />
              </div>
            </div>
            <span className="text-xs text-muted-foreground">+5 more</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

function ProjectLink({ name, members, id }: { name: string; members: number; id: string }) {
  const location = useLocation();
  const isActive = location.pathname === `/projects/${id}`;

  return (
    <Link
      to={`/projects/${id}`}
      className={`flex items-center justify-between px-4 py-2 transition-colors rounded-lg ${
        isActive
          ? 'bg-cyan-500/10 text-cyan-400'
          : 'text-muted-foreground/70 hover:text-foreground hover:bg-white/5'
      }`}
    >
      <span className="text-sm truncate">{name}</span>
      <div className="flex items-center gap-1 flex-shrink-0 ml-2">
        <Users className="w-3 h-3" />
        <span className="text-xs">{members}</span>
      </div>
    </Link>
  );
}
