import { useNavigate } from 'react-router';
import { Bot, Mic, Video, Users, MessageSquare, ArrowRight, Sparkles } from 'lucide-react';

export function CollaborativeMeeting() {
  const navigate = useNavigate();

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      <div className="p-4 border-b border-white/10 glass-panel">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Live Meeting • 45:23</span>
            </div>
            <span className="text-sm text-muted-foreground">Cross-Functional Discovery Session</span>
          </div>
          <button
            onClick={() => navigate('/projects/1/design')}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
          >
            End & Generate Designs
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Main Meeting Area */}
        <div className="flex-1 flex flex-col p-6">
          <div className="flex-1 space-y-4 overflow-auto mb-4">
            <Message
              speaker="Sarah Chen"
              type="human"
              time="10:15"
              text="Let me share the current data. Line 4 averages 2.5 hours of unplanned downtime per shift. The scrap rate has climbed from 2.1% to 4.8%."
            />
            <Message
              speaker="Business Architect"
              type="ai"
              time="10:17"
              text="Thank you Sarah. That's a 129% increase in scrap rate. At 480 units/shift target, this translates to approximately $180K monthly impact. Would you like me to model the cost breakdown by shift?"
            />
            <Message
              speaker="Lisa Wang"
              type="human"
              time="10:19"
              text="I think part of the issue is drawing revisions. We're still using Revision C on the floor, but suppliers switched to Revision D last month."
            />
            <Message
              speaker="Technical Designer"
              type="ai"
              time="10:20"
              text="That's a critical finding. Drawing revision mismatch can cause dimensional issues. I recommend implementing automated revision sync. I can draft the technical approach - it would integrate with your document management system and push updates to the MES."
            />
            <Message
              speaker="David Kim"
              type="human"
              time="10:22"
              text="@Technical Designer can you check if our current MES supports that kind of integration?"
            />
            <Message
              speaker="Technical Designer"
              type="ai"
              time="10:23"
              text="@David Kim Yes, Siemens Opcenter v2021.2 has a document integration API. I'll add the technical specifications to the design document after this meeting."
            />

            <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-cyan-400 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-cyan-400 mb-1">Meeting Coordinator</p>
                  <p className="text-sm text-muted-foreground">
                    I've captured 3 key decisions and 5 action items so far. All questions from the requirements phase have been answered. Confidence score increased to 91%.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
            <Mic className="w-5 h-5 text-emerald-400" />
            <div className="flex-1">
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-[40%] bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full animate-pulse"></div>
              </div>
            </div>
            <span className="text-xs text-muted-foreground">Tom Anderson speaking...</span>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-80 border-l border-white/10 glass-panel p-4 flex flex-col">
          <h3 className="text-sm font-semibold mb-4">Participants (7)</h3>
          <div className="space-y-2 mb-6">
            <Participant name="Sarah Chen" type="human" speaking />
            <Participant name="David Kim" type="human" />
            <Participant name="Lisa Wang" type="human" />
            <Participant name="Tom Anderson" type="human" active />
            <Participant name="Business Architect" type="ai" />
            <Participant name="Technical Designer" type="ai" />
            <Participant name="Meeting Coordinator" type="ai" />
          </div>

          <h3 className="text-sm font-semibold mb-3">AI-Captured Decisions</h3>
          <div className="flex-1 space-y-2 overflow-auto">
            <DecisionCard text="Engineering owns drawing version control" />
            <DecisionCard text="Implement real-time quality monitoring" />
            <DecisionCard text="Budget approved: $150K for Phase 1" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Message({ speaker, type, time, text }: any) {
  return (
    <div className="flex items-start gap-3">
      {type === 'ai' ? (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
          <Bot className="w-4 h-4 text-white" />
        </div>
      ) : (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
          {speaker.split(' ').map(n => n[0]).join('')}
        </div>
      )}
      <div className="flex-1">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-sm font-semibold">{speaker}</span>
          {type === 'ai' && (
            <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs">AI</span>
          )}
          <span className="text-xs text-muted-foreground">{time}</span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
      </div>
    </div>
  );
}

function Participant({ name, type, speaking, active }: any) {
  return (
    <div className={`flex items-center gap-2 p-2 rounded-lg ${speaking ? 'bg-emerald-500/20 border border-emerald-500/30' : 'bg-white/5'}`}>
      {type === 'ai' ? (
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center">
          <Bot className="w-3 h-3 text-white" />
        </div>
      ) : (
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
          {name.split(' ').map(n => n[0]).join('')}
        </div>
      )}
      <span className="text-xs flex-1">{name}</span>
      {speaking && <Mic className="w-3 h-3 text-emerald-400" />}
    </div>
  );
}

function DecisionCard({ text }: any) {
  return (
    <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
      <p className="text-xs text-muted-foreground">{text}</p>
    </div>
  );
}
