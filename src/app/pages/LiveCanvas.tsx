import { Palette, Bot, Square, Circle, ArrowRight, Type } from 'lucide-react';

export function LiveCanvas() {
  return (
    <div className="h-[calc(100vh-4rem)] flex">
      <div className="w-16 glass-panel border-r border-white/10 p-2 flex flex-col gap-2">
        <ToolButton icon={Square} active />
        <ToolButton icon={Circle} />
        <ToolButton icon={ArrowRight} />
        <ToolButton icon={Type} />
      </div>

      <div className="flex-1 relative bg-gradient-to-br from-background-deep to-background">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <Palette className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="text-lg font-bold mb-2">Live Collaboration Canvas</h3>
            <p className="text-sm text-muted-foreground mb-4">Brainstorm with your AI team in real-time</p>
            <div className="flex items-center justify-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm text-muted-foreground">Business Architect is online and ready to help</span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-80 glass-panel border-l border-white/10 p-4">
        <h3 className="text-sm font-bold mb-4">Collaborators</h3>
        <div className="space-y-2">
          <CollaboratorStatus name="Alex Chen" type="human" active />
          <CollaboratorStatus name="Business Architect" type="ai" active />
        </div>
      </div>
    </div>
  );
}

function ToolButton({ icon: Icon, active }: any) {
  return (
    <button className={`p-3 rounded-lg transition-all ${active ? 'bg-cyan-500/20 border border-cyan-500/30 text-cyan-400' : 'hover:bg-white/5 text-muted-foreground'}`}>
      <Icon className="w-5 h-5" />
    </button>
  );
}

function CollaboratorStatus({ name, type, active }: any) {
  return (
    <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5">
      {type === 'ai' ? (
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center">
          <Bot className="w-3 h-3 text-white" />
        </div>
      ) : (
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
          {name.split(' ').map((n: string) => n[0]).join('')}
        </div>
      )}
      <div className="flex-1">
        <p className="text-xs font-medium">{name}</p>
        {active && <div className="w-2 h-2 bg-emerald-400 rounded-full inline-block"></div>}
      </div>
    </div>
  );
}
