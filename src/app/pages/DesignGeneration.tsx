import { useNavigate } from 'react-router';
import { Bot, FileText, Code, ArrowRight, Activity, CheckCircle, Bell } from 'lucide-react';

export function DesignGeneration() {
  const navigate = useNavigate();

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">AI Design Generation</h1>
          <p className="text-muted-foreground">Business & Technical Designs</p>
        </div>
        <button
          onClick={() => navigate('/projects/1/review')}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
        >
          Continue to Review
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-6 h-6 text-emerald-400" />
              <h2 className="text-lg font-bold">Business Design Complete</h2>
            </div>

            <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 mb-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-cyan-400 mb-2">Business Architect</p>
                  <p className="text-sm text-muted-foreground mb-3">
                    I've generated a comprehensive business design based on the meeting outcomes. It includes:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li className="flex items-start gap-2">
                      <span className="text-cyan-400">•</span>
                      <span>Process flows showing current vs future state</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cyan-400">•</span>
                      <span>3-phase implementation roadmap (18 weeks total)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cyan-400">•</span>
                      <span>ROI model showing 320% return in Year 1</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cyan-400">•</span>
                      <span>Risk assessment and mitigation strategies</span>
                    </li>
                  </ul>
                  <button className="mt-4 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-sm font-medium">
                    <FileText className="w-4 h-4 inline mr-2" />
                    View Business Design
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-6 h-6 text-emerald-400" />
              <h2 className="text-lg font-bold">Technical Design Complete</h2>
            </div>

            <div className="p-4 rounded-xl bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/30">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-purple-400 mb-2">Technical Designer</p>
                  <p className="text-sm text-muted-foreground mb-3">
                    Technical specification is ready with full system architecture:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400">•</span>
                      <span>Microservices architecture diagram</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400">•</span>
                      <span>MES & ERP integration specifications</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400">•</span>
                      <span>Drawing sync service design</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400">•</span>
                      <span>API documentation and data models</span>
                    </li>
                  </ul>
                  <button className="mt-4 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-sm font-medium">
                    <Code className="w-4 h-4 inline mr-2" />
                    View Technical Design
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">AI Collaboration Timeline</h3>
            <div className="space-y-3">
              <TimelineItem
                time="2 min ago"
                agent="Business Architect"
                action="Updated ROI calculations based on Tom's budget feedback"
                status="completed"
              />
              <TimelineItem
                time="5 min ago"
                agent="Technical Designer"
                action="Added security specifications per David's requirements"
                status="completed"
              />
              <TimelineItem
                time="8 min ago"
                agent="Business Architect"
                action="Notified Sarah Chen about phased rollout approach"
                status="notification"
              />
              <TimelineItem
                time="12 min ago"
                agent="Technical Designer"
                action="Requested approval from David Kim on API design"
                status="pending"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Generation Status</h3>
            <div className="space-y-3">
              <StatusItem label="Business Design" status="completed" />
              <StatusItem label="Technical Design" status="completed" />
              <StatusItem label="Requirements Traceability" status="completed" />
              <StatusItem label="Review Queue" status="in-progress" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Notifications</h3>
            <div className="space-y-3">
              <NotificationItem
                agent="Reviewer"
                message="Ready to perform consistency check"
                time="Just now"
              />
              <NotificationItem
                agent="Business Architect"
                message="Shared draft with Sarah Chen for early feedback"
                time="3 min ago"
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Document Metrics</h3>
            <div className="space-y-3">
              <MetricItem label="Total Pages" value="42" />
              <MetricItem label="Requirements Covered" value="24/24" />
              <MetricItem label="Decisions Documented" value="8" />
              <MetricItem label="Confidence Score" value="91%" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimelineItem({ time, agent, action, status }: any) {
  const statusConfig = {
    completed: { icon: CheckCircle, color: 'text-emerald-400' },
    notification: { icon: Bell, color: 'text-cyan-400' },
    pending: { icon: Activity, color: 'text-amber-400' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];
  const Icon = config.icon;

  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-white/5">
      <Icon className={`w-4 h-4 ${config.color} mt-0.5 flex-shrink-0`} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium mb-1">{agent}</p>
        <p className="text-xs text-muted-foreground mb-1">{action}</p>
        <p className="text-xs text-muted-foreground/60">{time}</p>
      </div>
    </div>
  );
}

function StatusItem({ label, status }: any) {
  const statusConfig = {
    completed: { icon: CheckCircle, color: 'text-emerald-400' },
    'in-progress': { icon: Activity, color: 'text-cyan-400' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];
  const Icon = config.icon;

  return (
    <div className="flex items-center justify-between p-2 rounded-lg bg-white/5">
      <span className="text-sm text-muted-foreground">{label}</span>
      <Icon className={`w-4 h-4 ${config.color}`} />
    </div>
  );
}

function NotificationItem({ agent, message, time }: any) {
  return (
    <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
      <p className="text-xs font-medium text-cyan-400 mb-1">{agent}</p>
      <p className="text-xs text-muted-foreground mb-1">{message}</p>
      <p className="text-xs text-muted-foreground/60">{time}</p>
    </div>
  );
}

function MetricItem({ label, value }: any) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-bold text-cyan-400">{value}</span>
    </div>
  );
}
