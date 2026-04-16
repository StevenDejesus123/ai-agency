import { Link } from 'react-router';
import { Mic, MicOff, Video, Users, MessageSquare, CheckCircle, AlertTriangle, ArrowRight, Activity } from 'lucide-react';

export function LiveMeeting() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Live Meeting Assistant</h1>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <p className="text-sm text-muted-foreground">Recording in progress • 45:23</p>
            </div>
            <span className="text-muted-foreground">•</span>
            <p className="text-sm text-muted-foreground">Cross-Functional Discovery Session</p>
          </div>
        </div>
        <Link
          to="/meeting-summary/1"
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
        >
          End & Generate Summary
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">Live Transcript</h2>
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span className="text-xs text-muted-foreground">AI Processing</span>
              </div>
            </div>

            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              <TranscriptEntry
                speaker="Sarah Chen"
                role="Production Manager"
                time="10:15"
                text="Let me walk through the data. Line 4 has been averaging 2.5 hours of unplanned downtime per shift. The pattern shows it's worse on night shifts - we're seeing 5.4% scrap versus 4.2% on days."
                highlighted
              />
              <TranscriptEntry
                speaker="Mike Torres"
                role="Maintenance Manager"
                time="10:16"
                text="That aligns with what we're seeing. The problem is we don't get alerted to quality issues until the end of shift. By then, we've already produced hundreds of defective units."
              />
              <TranscriptEntry
                speaker="Lisa Wang"
                role="Quality Engineer"
                time="10:17"
                text="I think part of the issue is we're still using Revision C drawings on the floor, but suppliers switched to Revision D last month. That mismatch is causing some of the quality variance."
                highlighted
              />
              <TranscriptEntry
                speaker="James Miller"
                role="Plant Manager"
                time="10:18"
                text="That's a critical finding. Who's responsible for drawing version control and making sure the floor has the latest revision?"
                highlighted
              />
              <TranscriptEntry
                speaker="David Kim"
                role="Engineering Manager"
                time="10:19"
                text="Engineering owns the master revisions, but we need a better handoff process to production. Currently it's manual and error-prone."
              />
              <TranscriptEntry
                speaker="Tom Anderson"
                role="Finance Director"
                time="10:21"
                text="The financial impact is significant - we're looking at $180K per month in lost productivity and scrap. If we need CAPEX for automation or a new system, anything over $100K will need VP approval."
                highlighted
              />
            </div>

            <div className="mt-4 p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
              <Mic className="w-5 h-5 text-cyan-400" />
              <div className="flex-1">
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[60%] bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full animate-pulse"></div>
                </div>
              </div>
              <span className="text-xs text-muted-foreground">Sarah Chen speaking...</span>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Speaking Timeline</h2>
            <div className="space-y-2">
              <SpeakingBar name="Sarah Chen" percentage={28} color="cyan" />
              <SpeakingBar name="Mike Torres" percentage={22} color="purple" />
              <SpeakingBar name="Lisa Wang" percentage={18} color="emerald" />
              <SpeakingBar name="James Miller" percentage={15} color="amber" />
              <SpeakingBar name="David Kim" percentage={10} color="violet" />
              <SpeakingBar name="Tom Anderson" percentage={7} color="rose" />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <Users className="w-4 h-4 text-purple-400" />
              Participants (6/8)
            </h3>
            <div className="space-y-2">
              <ParticipantBadge name="Sarah Chen" status="speaking" />
              <ParticipantBadge name="Mike Torres" status="active" />
              <ParticipantBadge name="Lisa Wang" status="active" />
              <ParticipantBadge name="James Miller" status="active" />
              <ParticipantBadge name="David Kim" status="active" />
              <ParticipantBadge name="Tom Anderson" status="active" />
              <ParticipantBadge name="Rachel Adams" status="absent" />
              <ParticipantBadge name="Emma Davis" status="absent" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              Confirmed Requirements (7)
            </h3>
            <div className="space-y-2">
              <ConfirmedItem text="Real-time quality alerts needed" />
              <ConfirmedItem text="Drawing revision sync process" />
              <ConfirmedItem text="MES integration required" />
              <ConfirmedItem text="Night shift has higher scrap rate" />
              <ConfirmedItem text="$180K/month financial impact" />
              <ConfirmedItem text="CAPEX >$100K needs VP approval" />
              <ConfirmedItem text="Manual handoff process error-prone" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              Decision Candidates (4)
            </h3>
            <div className="space-y-2">
              <DecisionCandidate
                text="Engineering to own drawing version control"
                confidence={92}
              />
              <DecisionCandidate
                text="Implement real-time quality monitoring"
                confidence={87}
              />
              <DecisionCandidate
                text="Establish cross-shift handoff protocol"
                confidence={78}
              />
              <DecisionCandidate
                text="Budget allocation up to $150K for Phase 1"
                confidence={65}
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">AI-Generated Follow-ups</h3>
            <div className="space-y-3">
              <FollowUpQuestion text="What is the current drawing distribution process timeline?" />
              <FollowUpQuestion text="Which MES system modules are currently deployed?" />
              <FollowUpQuestion text="Is there a preferred vendor for quality monitoring systems?" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Confidence Meter</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Requirements Clarity</span>
                  <span className="text-xl font-bold text-emerald-400">91%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[91%] bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"></div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                Confidence increasing as key information is confirmed in discussion
              </p>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm hover:bg-white/10 transition-all text-left">
                Mark as confirmed requirement
              </button>
              <button className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm hover:bg-white/10 transition-all text-left">
                Flag contradiction
              </button>
              <button className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm hover:bg-white/10 transition-all text-left">
                Assign follow-up task
              </button>
              <button className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm hover:bg-white/10 transition-all text-left">
                Request deeper analysis
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TranscriptEntry({ speaker, role, time, text, highlighted }: any) {
  return (
    <div className={`p-4 rounded-xl border transition-all ${highlighted ? 'bg-cyan-500/5 border-cyan-500/30' : 'bg-white/5 border-white/10'}`}>
      <div className="flex items-start justify-between mb-2">
        <div>
          <p className="text-sm font-medium">{speaker}</p>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
        <span className="text-xs text-muted-foreground">{time}</span>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
    </div>
  );
}

function SpeakingBar({ name, percentage, color }: any) {
  const colors = {
    cyan: 'from-cyan-500 to-cyan-600',
    purple: 'from-purple-500 to-purple-600',
    emerald: 'from-emerald-500 to-emerald-600',
    amber: 'from-amber-500 to-amber-600',
    violet: 'from-violet-500 to-violet-600',
    rose: 'from-rose-500 to-rose-600',
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-muted-foreground">{name}</span>
        <span className="text-xs font-medium">{percentage}%</span>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${colors[color as keyof typeof colors]} rounded-full`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}

function ParticipantBadge({ name, status }: any) {
  const statusConfig = {
    speaking: { bg: 'bg-cyan-500/20', border: 'border-cyan-500/40', text: 'text-cyan-400', icon: Mic },
    active: { bg: 'bg-emerald-500/20', border: 'border-emerald-500/40', text: 'text-emerald-400', icon: Video },
    absent: { bg: 'bg-muted/20', border: 'border-white/10', text: 'text-muted-foreground', icon: MicOff },
  };

  const config = statusConfig[status as keyof typeof statusConfig];
  const Icon = config.icon;

  return (
    <div className={`flex items-center justify-between p-2 rounded-lg ${config.bg} border ${config.border}`}>
      <span className={`text-sm ${config.text}`}>{name}</span>
      <Icon className={`w-4 h-4 ${config.text}`} />
    </div>
  );
}

function ConfirmedItem({ text }: any) {
  return (
    <div className="flex items-start gap-2 p-2 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
      <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
      <p className="text-xs text-muted-foreground">{text}</p>
    </div>
  );
}

function DecisionCandidate({ text, confidence }: any) {
  return (
    <div className="p-3 rounded-lg bg-white/5 border border-white/10">
      <div className="flex items-start justify-between mb-2">
        <p className="text-xs text-muted-foreground flex-1">{text}</p>
        <span className="text-xs font-medium text-cyan-400">{confidence}%</span>
      </div>
      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
          style={{ width: `${confidence}%` }}
        ></div>
      </div>
    </div>
  );
}

function FollowUpQuestion({ text }: any) {
  return (
    <div className="p-3 rounded-lg bg-white/5 border border-white/10 hover:border-amber-500/30 transition-all cursor-pointer">
      <div className="flex items-start gap-2">
        <MessageSquare className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
        <p className="text-xs text-muted-foreground">{text}</p>
      </div>
    </div>
  );
}
