import { useNavigate } from 'react-router';
import { Calendar, Users, Clock, ArrowRight, Bot, CheckCircle } from 'lucide-react';

export function MeetingSetup() {
  const navigate = useNavigate();

  return (
    <div className="max-w-[1200px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Discovery Meeting Setup</h1>
          <p className="text-muted-foreground">AI-Proposed Meeting to Clarify Requirements</p>
        </div>
        <button
          onClick={() => navigate('/projects/1/meeting')}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
        >
          Start Meeting
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      <div className="glass-card rounded-2xl p-8 border border-white/10">
        <div className="flex items-start gap-4 mb-8">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-cyan-400 mb-2">Meeting Coordinator</p>
            <p className="text-muted-foreground leading-relaxed">
              Based on the 12 open questions and cross-functional dependencies, I recommend a 90-minute discovery meeting
              with key stakeholders. I've prepared an agenda focused on production bottlenecks, technical constraints,
              and budget alignment.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              <p className="text-xs text-muted-foreground">Duration</p>
            </div>
            <p className="text-lg font-bold">90 minutes</p>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-4 h-4 text-purple-400" />
              <p className="text-xs text-muted-foreground">Participants</p>
            </div>
            <p className="text-lg font-bold">4 humans + 3 AI</p>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <p className="text-xs text-muted-foreground">Questions</p>
            </div>
            <p className="text-lg font-bold">12 to resolve</p>
          </div>
        </div>

        <h3 className="text-sm font-semibold mb-4">Proposed Agenda</h3>
        <div className="space-y-3 mb-8">
          <AgendaItem time="0-15 min" title="Context Setting & Requirements Review" />
          <AgendaItem time="15-35 min" title="Production & Quality Discussion" />
          <AgendaItem time="35-55 min" title="Technical Architecture & Integration" />
          <AgendaItem time="55-75 min" title="Budget & Timeline Alignment" />
          <AgendaItem time="75-90 min" title="Action Items & Next Steps" />
        </div>

        <h3 className="text-sm font-semibold mb-4">Participants</h3>
        <div className="grid grid-cols-2 gap-4">
          <ParticipantCard name="Sarah Chen" role="Production Manager" type="human" required />
          <ParticipantCard name="David Kim" role="Engineering Manager" type="human" required />
          <ParticipantCard name="Lisa Wang" role="Quality Engineer" type="human" required />
          <ParticipantCard name="Tom Anderson" role="Finance Director" type="human" required />
          <ParticipantCard name="Business Architect" role="Strategy & Planning" type="ai" />
          <ParticipantCard name="Technical Designer" role="System Architecture" type="ai" />
          <ParticipantCard name="Meeting Coordinator" role="Facilitation & Notes" type="ai" />
        </div>
      </div>
    </div>
  );
}

function AgendaItem({ time, title }: any) {
  return (
    <div className="flex items-center gap-4 p-3 rounded-lg bg-white/5 border border-white/10">
      <span className="text-xs font-mono text-muted-foreground w-24">{time}</span>
      <span className="text-sm flex-1">{title}</span>
    </div>
  );
}

function ParticipantCard({ name, role, type, required }: any) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
      <div className="flex items-center gap-3">
        {type === 'ai' ? (
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center">
            <Bot className="w-4 h-4 text-white" />
          </div>
        ) : (
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
            {name.split(' ').map(n => n[0]).join('')}
          </div>
        )}
        <div>
          <p className="text-sm font-medium">{name}</p>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
      </div>
      {required && (
        <span className="px-2 py-0.5 rounded-full bg-red-500/20 border border-red-500/30 text-red-400 text-xs">
          Required
        </span>
      )}
    </div>
  );
}
