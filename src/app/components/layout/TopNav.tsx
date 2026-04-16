import { Search, Bell, Settings, ChevronDown } from 'lucide-react';

export function TopNav() {
  return (
    <header className="h-16 glass-panel border-b border-white/10 flex items-center justify-between px-6">
      <div className="flex-1 max-w-2xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search workflows, agents, documents..."
            className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 ml-6">
        <button className="relative p-2 hover:bg-white/5 rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full"></span>
        </button>

        <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
          <Settings className="w-5 h-5 text-muted-foreground" />
        </button>

        <div className="h-8 w-px bg-white/10"></div>

        <button className="flex items-center gap-3 pl-2 pr-3 py-1 hover:bg-white/5 rounded-xl transition-colors">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-sm font-bold">
            AC
          </div>
          <div className="text-left">
            <p className="text-sm font-medium">Alex Chen</p>
            <p className="text-xs text-muted-foreground">Operations Lead</p>
          </div>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>
    </header>
  );
}
