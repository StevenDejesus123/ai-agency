import { useState } from 'react';
import { Bot, CheckCircle, Clock, AlertCircle, FileText, Users, Calendar as CalendarIcon, MessageSquare, Edit, X, ExternalLink } from 'lucide-react';

const mockInboxItems = [
  {
    id: 1,
    type: 'approval',
    priority: 'high',
    from: 'Technical Designer',
    fromType: 'ai',
    title: 'Approve API integration architecture',
    description: 'Technical Designer has completed the MES integration architecture design and needs your approval to proceed with implementation.',
    action: 'Review & Approve',
    timestamp: '2026-04-14 14:30',
    project: 'Plant 4 Assembly',
    unread: true,
    details: {
      summary: 'I\'ve completed the comprehensive architecture design for the Siemens Opcenter MES integration. This includes API endpoint design, data flow diagrams, error handling strategies, and security considerations.',
      keyPoints: [
        'RESTful API architecture with OAuth 2.0 authentication',
        'Real-time status updates every 30 seconds via webhooks',
        'Comprehensive error handling with retry logic and circuit breaker pattern',
        'Data validation layer to ensure consistency between systems',
        'Scalable design supporting up to 1000 concurrent connections'
      ],
      impact: 'This architecture will enable real-time manufacturing data sync, reducing manual data entry by 85% and improving production visibility.',
      nextSteps: 'Upon approval, I will generate implementation tasks and begin development phase with estimated 3-week timeline.',
      attachments: [
        { name: 'MES_Integration_Architecture.pdf', size: '2.4 MB' },
        { name: 'API_Endpoints_Specification.md', size: '156 KB' },
        { name: 'Data_Flow_Diagram.png', size: '892 KB' }
      ],
      relatedTasks: ['Design MES integration architecture', 'Draft API integration code samples']
    }
  },
  {
    id: 2,
    type: 'action',
    priority: 'high',
    from: 'Business Architect',
    fromType: 'ai',
    title: 'Create clarification meeting',
    description: 'Business Architect identified 6 gaps in requirements that need team discussion. Requesting you to schedule a 30-min standup with engineering team.',
    action: 'Schedule Meeting',
    timestamp: '2026-04-14 13:15',
    project: 'Plant 4 Assembly',
    unread: true,
    details: {
      summary: 'While analyzing the current drawing sync workflow, I identified 6 critical gaps in our requirements that need clarification from the engineering team before we can proceed.',
      keyPoints: [
        'Gap 1: Drawing version control - unclear if we need to maintain full version history or just latest 3 versions',
        'Gap 2: Quality sign-off process - need to confirm if Lisa Wang (Quality) has veto power or advisory role',
        'Gap 3: File format support - do we need to support DWG, DXF, and PDF, or just PDF exports?',
        'Gap 4: Access permissions - need clarity on which roles can approve Class A vs Class B drawings',
        'Gap 5: Notification timing - should stakeholders be notified immediately or in daily digest?',
        'Gap 6: Integration with PLM - is Teamcenter integration in scope for Phase 1?'
      ],
      impact: 'Resolving these gaps will prevent rework and ensure we build the right solution. Estimated 2-3 days of development impact if we guess wrong.',
      nextSteps: 'I recommend scheduling a 30-minute standup with David Kim (Engineering), Lisa Wang (Quality), and Sarah Chen. I\'ve drafted an agenda and can auto-send calendar invites once you approve.',
      suggestedAttendees: [
        { name: 'David Kim', role: 'Engineering Manager', type: 'human' },
        { name: 'Lisa Wang', role: 'Quality Engineer', type: 'human' },
        { name: 'Sarah Chen', role: 'Production Manager', type: 'human' },
        { name: 'Business Architect', role: 'AI Agent', type: 'ai' },
        { name: 'Technical Designer', role: 'AI Agent', type: 'ai' }
      ],
      proposedTime: '2026-04-15 10:00 AM (30 min)',
      relatedTasks: ['Analyze current drawing sync workflow']
    }
  },
  {
    id: 3,
    type: 'approval',
    priority: 'medium',
    from: 'Business Architect',
    fromType: 'ai',
    title: 'Approve new task creation',
    description: 'Business Architect wants to create 3 new tasks for Phase 2 implementation. Review task details and budget impact ($45K estimated).',
    action: 'Review Tasks',
    timestamp: '2026-04-14 11:45',
    project: 'Plant 4 Assembly',
    unread: true,
    details: {
      summary: 'Based on the approved Phase 1 architecture, I\'ve identified 3 critical tasks for Phase 2 that will complete the MES integration. These tasks require budget approval before I can assign them to the team.',
      proposedTasks: [
        {
          title: 'Implement real-time data synchronization',
          assignee: 'Technical Designer',
          assigneeType: 'ai',
          duration: '2 weeks',
          budget: '$18,000',
          description: 'Build the real-time sync engine that pushes manufacturing data from Opcenter to our dashboard every 30 seconds using webhooks.',
          dependencies: ['API integration architecture approval']
        },
        {
          title: 'Build operator dashboard UI',
          assignee: 'Sarah Chen + Technical Designer',
          assigneeType: 'mixed',
          duration: '3 weeks',
          budget: '$22,000',
          description: 'Create the operator-facing dashboard showing real-time production status, quality alerts, and drawing sync status. Sarah will define UX requirements, Technical Designer will implement.',
          dependencies: ['Real-time data sync', 'User research with operators']
        },
        {
          title: 'Integration testing and UAT',
          assignee: 'David Kim + Reviewer',
          assigneeType: 'mixed',
          duration: '1 week',
          budget: '$5,000',
          description: 'Comprehensive testing of the integrated system in staging environment. David will coordinate with operators for user acceptance testing.',
          dependencies: ['Dashboard UI completion']
        }
      ],
      impact: 'These tasks will complete Phase 2, delivering the full MES integration. Expected ROI: $380K annually in productivity savings.',
      budgetBreakdown: {
        tasks: '$45,000',
        contingency: '$5,400 (12%)',
        total: '$50,400'
      },
      nextSteps: 'Upon approval, I will create these tasks in the project board, assign them to team members, and update the project timeline.',
      relatedTasks: []
    }
  },
  {
    id: 4,
    type: 'update',
    priority: 'low',
    from: 'Technical Designer',
    fromType: 'ai',
    title: 'Completed API code samples',
    description: 'Technical Designer finished drafting API integration code with 100% test coverage. Ready for your review when convenient.',
    action: 'View Details',
    timestamp: '2026-04-14 10:20',
    project: 'Plant 4 Assembly',
    unread: true,
    details: {
      summary: 'I\'ve completed the API integration code samples with comprehensive test coverage. The code is production-ready pending your review.',
      keyPoints: [
        'OAuth 2.0 authentication module with automatic token refresh',
        'Work Order status retrieval with retry logic',
        'Error handling for all common API failures (401, 403, 429, 500)',
        'Comprehensive logging framework for debugging',
        '35 unit tests with 100% code coverage'
      ],
      attachments: [
        { name: 'opcenter_client.py', size: '24 KB' },
        { name: 'test_opcenter_client.py', size: '18 KB' },
        { name: 'API_Error_Handling_Guide.md', size: '12 KB' }
      ]
    }
  },
  {
    id: 5,
    type: 'action',
    priority: 'medium',
    from: 'Reviewer',
    fromType: 'ai',
    title: 'Document editing needed',
    description: 'Reviewer found inconsistency in budget document (Phase 1: $150K vs $155K). Needs your input to reconcile the numbers.',
    action: 'Edit Document',
    timestamp: '2026-04-14 09:00',
    project: 'Plant 4 Assembly',
    unread: false,
    details: {
      summary: 'I found a $5K discrepancy in the Phase 1 budget document that needs your attention.',
      keyPoints: [
        'Business design mentions $150K for Phase 1',
        'Technical design line items total $155K',
        'Difference appears to be in the "Integration Testing" line item',
        'Business doc shows $8K, Technical doc shows $13K'
      ],
      impact: 'This 3% variance needs to be reconciled before stakeholder presentation on Friday.',
      nextSteps: 'Please review both documents and confirm which number is correct. I can update all references once clarified.'
    }
  },
  {
    id: 6,
    type: 'approval',
    priority: 'medium',
    from: 'Meeting Coordinator',
    fromType: 'ai',
    title: 'Approve retrospective agenda',
    description: 'Meeting Coordinator prepared agenda for Phase 1 retrospective. Review topics and approve to send calendar invites.',
    action: 'Review Agenda',
    timestamp: '2026-04-13 16:30',
    project: 'Plant 4 Assembly',
    unread: false,
    details: {
      summary: 'I\'ve prepared a comprehensive agenda for the Phase 1 retrospective meeting.',
      proposedAgenda: [
        { topic: 'What went well', duration: '15 min', facilitator: 'Meeting Coordinator' },
        { topic: 'What could be improved', duration: '15 min', facilitator: 'Meeting Coordinator' },
        { topic: 'Action items for Phase 2', duration: '20 min', facilitator: 'Business Architect' },
        { topic: 'Team feedback and concerns', duration: '10 min', facilitator: 'Meeting Coordinator' }
      ],
      proposedTime: '2026-04-15 02:00 PM (1 hour)',
      suggestedAttendees: [
        { name: 'Sarah Chen', type: 'human' },
        { name: 'Tom Anderson', type: 'human' },
        { name: 'David Kim', type: 'human' },
        { name: 'Business Architect', type: 'ai' },
        { name: 'Technical Designer', type: 'ai' },
        { name: 'Reviewer', type: 'ai' }
      ]
    }
  },
  {
    id: 7,
    type: 'update',
    priority: 'low',
    from: 'Intake Analyst',
    fromType: 'ai',
    title: 'New project uploaded',
    description: 'Sarah Chen uploaded materials for "Supplier Integration" project. Intake Analyst started requirements extraction.',
    action: 'View Project',
    timestamp: '2026-04-13 14:15',
    project: 'Supplier Integration',
    unread: false,
    details: {
      summary: 'Sarah Chen uploaded project materials and I\'ve begun initial analysis.',
      keyPoints: [
        'Received: 1 meeting transcript (52 min), 5 email threads, 8 chat messages',
        'Preliminary analysis shows 18 functional requirements',
        'Identified 3 major integration points with existing systems',
        'Estimated project complexity: Medium-High'
      ],
      nextSteps: 'I\'ll complete the full requirements extraction by tomorrow and propose a discovery meeting with stakeholders.'
    }
  },
];

export function Inbox() {
  const [filter, setFilter] = useState<'all' | 'unread' | 'approvals' | 'actions'>('all');
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const filteredItems = mockInboxItems.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'unread') return item.unread;
    if (filter === 'approvals') return item.type === 'approval';
    if (filter === 'actions') return item.type === 'action';
    return true;
  });

  const unreadCount = mockInboxItems.filter((item) => item.unread).length;
  const approvalCount = mockInboxItems.filter((item) => item.type === 'approval').length;
  const actionCount = mockInboxItems.filter((item) => item.type === 'action').length;

  return (
    <div className="max-w-[1200px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Inbox</h1>
          <p className="text-muted-foreground">AI updates and action items requiring your attention</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm hover:bg-white/10 transition-all">
            Mark All Read
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Total Items" value={mockInboxItems.length.toString()} color="cyan" />
        <StatCard label="Unread" value={unreadCount.toString()} color="purple" />
        <StatCard label="Approvals Needed" value={approvalCount.toString()} color="amber" />
        <StatCard label="Action Items" value={actionCount.toString()} color="emerald" />
      </div>

      <div className="flex gap-2">
        <FilterButton
          active={filter === 'all'}
          onClick={() => setFilter('all')}
          label="All"
          count={mockInboxItems.length}
        />
        <FilterButton
          active={filter === 'unread'}
          onClick={() => setFilter('unread')}
          label="Unread"
          count={unreadCount}
        />
        <FilterButton
          active={filter === 'approvals'}
          onClick={() => setFilter('approvals')}
          label="Approvals"
          count={approvalCount}
        />
        <FilterButton
          active={filter === 'actions'}
          onClick={() => setFilter('actions')}
          label="Actions"
          count={actionCount}
        />
      </div>

      <div className="space-y-3">
        {filteredItems.map((item) => (
          <InboxItem key={item.id} item={item} onClick={() => setSelectedItem(item)} />
        ))}
      </div>

      {selectedItem && <InboxDetailPanel item={selectedItem} onClose={() => setSelectedItem(null)} />}
    </div>
  );
}

function StatCard({ label, value, color }: any) {
  const colors = {
    cyan: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/30 text-cyan-400',
    purple: 'from-purple-500/20 to-purple-500/5 border-purple-500/30 text-purple-400',
    emerald: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-400',
    amber: 'from-amber-500/20 to-amber-500/5 border-amber-500/30 text-amber-400',
  };

  return (
    <div className={`glass-card rounded-xl p-4 border bg-gradient-to-br ${colors[color as keyof typeof colors]}`}>
      <p className="text-sm text-muted-foreground mb-1">{label}</p>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}

function FilterButton({ active, onClick, label, count }: any) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
        active
          ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 text-cyan-400'
          : 'bg-white/5 border border-white/10 text-muted-foreground hover:text-foreground hover:bg-white/10'
      }`}
    >
      {label} ({count})
    </button>
  );
}

function InboxItem({ item, onClick }: any) {
  const typeConfig = {
    approval: {
      icon: CheckCircle,
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
      label: 'Approval Required',
    },
    action: {
      icon: AlertCircle,
      color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
      label: 'Action Required',
    },
    update: {
      icon: Clock,
      color: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
      label: 'Update',
    },
  };

  const priorityColors = {
    high: 'border-l-red-500',
    medium: 'border-l-amber-500',
    low: 'border-l-blue-500',
  };

  const config = typeConfig[item.type as keyof typeof typeConfig];
  const Icon = config.icon;

  return (
    <div
      onClick={onClick}
      className={`glass-card rounded-xl p-5 border border-white/10 hover:border-cyan-500/30 transition-all cursor-pointer border-l-4 ${
        priorityColors[item.priority as keyof typeof priorityColors]
      } ${item.unread ? 'bg-white/5' : ''}`}
    >
      <div className="flex items-start gap-4">
        <div className={`w-10 h-10 rounded-full border ${config.color} flex items-center justify-center flex-shrink-0`}>
          <Icon className="w-5 h-5" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold">{item.title}</h3>
              {item.unread && (
                <span className="w-2 h-2 rounded-full bg-cyan-400 flex-shrink-0" />
              )}
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap ml-4">{item.timestamp}</span>
          </div>

          <div className="flex items-center gap-2 mb-3">
            {item.fromType === 'ai' ? (
              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                <Bot className="w-3 h-3 text-white" />
              </div>
            ) : (
              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                {item.from.split(' ').map((n: string) => n[0]).join('')}
              </div>
            )}
            <span className="text-xs text-muted-foreground">{item.from}</span>
            <span className="text-xs text-muted-foreground">•</span>
            <span className="text-xs text-muted-foreground">{item.project}</span>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed mb-4">{item.description}</p>

          <div className="flex items-center gap-2">
            <ActionButton type={item.type} label={item.action} />
            <button className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium hover:bg-white/10 transition-colors">
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionButton({ type, label }: any) {
  const actionConfig = {
    approval: 'bg-gradient-to-r from-amber-500 to-amber-600 hover:shadow-lg hover:shadow-amber-500/25',
    action: 'bg-gradient-to-r from-cyan-500 to-purple-500 hover:shadow-lg hover:shadow-cyan-500/25',
    update: 'bg-gradient-to-r from-purple-500 to-purple-600 hover:shadow-lg hover:shadow-purple-500/25',
  };

  const config = actionConfig[type as keyof typeof actionConfig];

  return (
    <button className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${config}`}>
      {label}
    </button>
  );
}

function InboxDetailPanel({ item, onClose }: any) {
  const typeConfig = {
    approval: {
      icon: CheckCircle,
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
      label: 'Approval Required',
    },
    action: {
      icon: AlertCircle,
      color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
      label: 'Action Required',
    },
    update: {
      icon: Clock,
      color: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
      label: 'Update',
    },
  };

  const config = typeConfig[item.type as keyof typeof typeConfig];
  const Icon = config.icon;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-end">
      <div className="w-full max-w-3xl h-full glass-panel border-l border-white/10 overflow-y-auto">
        <div className="sticky top-0 glass-panel border-b border-white/10 p-6 z-10">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-10 h-10 rounded-full border ${config.color} flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">{item.title}</h2>
                  <p className="text-xs text-muted-foreground">{item.timestamp}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 ml-13">
                <span className={`px-2 py-1 rounded text-xs border ${config.color}`}>
                  {config.label}
                </span>
                {item.unread && <span className="px-2 py-1 rounded bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs">Unread</span>}
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {item.fromType === 'ai' ? (
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              ) : (
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                  {item.from.split(' ').map((n: string) => n[0]).join('')}
                </div>
              )}
              <div>
                <p className="text-xs text-muted-foreground">From</p>
                <p className="text-sm font-medium">{item.from}</p>
              </div>
            </div>

            <div className="border-l border-white/10 pl-4">
              <p className="text-xs text-muted-foreground">Project</p>
              <p className="text-sm font-medium">{item.project}</p>
            </div>

            <div className="border-l border-white/10 pl-4">
              <p className="text-xs text-muted-foreground">Priority</p>
              <p className={`text-sm font-medium ${
                item.priority === 'high' ? 'text-red-400' :
                item.priority === 'medium' ? 'text-amber-400' :
                'text-blue-400'
              }`}>{item.priority.toUpperCase()}</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {item.details && (
            <>
              <div>
                <h3 className="text-sm font-semibold mb-2">Summary</h3>
                <p className="text-muted-foreground leading-relaxed">{item.details.summary}</p>
              </div>

              {item.details.keyPoints && (
                <div>
                  <h3 className="text-sm font-semibold mb-3">Key Points</h3>
                  <div className="space-y-2">
                    {item.details.keyPoints.map((point: string, i: number) => (
                      <div key={i} className="flex items-start gap-3 glass-card p-3 rounded-lg border border-white/10">
                        <CheckCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-muted-foreground">{point}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {item.details.proposedTasks && (
                <div>
                  <h3 className="text-sm font-semibold mb-3">Proposed Tasks</h3>
                  <div className="space-y-3">
                    {item.details.proposedTasks.map((task: any, i: number) => (
                      <div key={i} className="glass-card p-4 rounded-xl border border-white/10">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="text-sm font-semibold">{task.title}</h4>
                          <span className="px-2 py-1 rounded bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
                            {task.budget}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">{task.description}</p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span>👤 {task.assignee}</span>
                          <span>•</span>
                          <span>⏱️ {task.duration}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  {item.details.budgetBreakdown && (
                    <div className="glass-card p-4 rounded-xl border border-amber-500/30 bg-amber-500/10 mt-3">
                      <h4 className="text-sm font-semibold mb-2">Budget Summary</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Tasks Total:</span>
                          <span className="font-medium">{item.details.budgetBreakdown.tasks}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Contingency:</span>
                          <span className="font-medium">{item.details.budgetBreakdown.contingency}</span>
                        </div>
                        <div className="flex justify-between border-t border-white/10 pt-1 mt-1">
                          <span className="font-semibold">Total:</span>
                          <span className="font-bold text-amber-400">{item.details.budgetBreakdown.total}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {item.details.proposedAgenda && (
                <div>
                  <h3 className="text-sm font-semibold mb-3">Proposed Agenda</h3>
                  <div className="space-y-2">
                    {item.details.proposedAgenda.map((agenda: any, i: number) => (
                      <div key={i} className="glass-card p-3 rounded-lg border border-white/10 flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">{agenda.topic}</p>
                          <p className="text-xs text-muted-foreground">Facilitated by {agenda.facilitator}</p>
                        </div>
                        <span className="text-xs text-muted-foreground">{agenda.duration}</span>
                      </div>
                    ))}
                  </div>
                  {item.details.proposedTime && (
                    <div className="glass-card p-3 rounded-lg border border-cyan-500/30 bg-cyan-500/10 mt-3">
                      <div className="flex items-center gap-2">
                        <CalendarIcon className="w-4 h-4 text-cyan-400" />
                        <span className="text-sm font-medium">{item.details.proposedTime}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {item.details.suggestedAttendees && (
                <div>
                  <h3 className="text-sm font-semibold mb-3">Suggested Attendees</h3>
                  <div className="space-y-2">
                    {item.details.suggestedAttendees.map((attendee: any, i: number) => (
                      <div key={i} className="glass-card p-3 rounded-lg border border-white/10 flex items-center gap-3">
                        {attendee.type === 'ai' ? (
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                            <Bot className="w-4 h-4 text-white" />
                          </div>
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                            {attendee.name.split(' ').map((n: string) => n[0]).join('')}
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-medium">{attendee.name}</p>
                          <p className="text-xs text-muted-foreground">{attendee.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {item.details.impact && (
                <div className="glass-card p-4 rounded-xl border border-purple-500/30 bg-purple-500/10">
                  <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-purple-400" />
                    Impact
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.details.impact}</p>
                </div>
              )}

              {item.details.nextSteps && (
                <div className="glass-card p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10">
                  <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    Next Steps
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.details.nextSteps}</p>
                </div>
              )}

              {item.details.attachments && item.details.attachments.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-emerald-400" />
                    Attachments ({item.details.attachments.length})
                  </h3>
                  <div className="space-y-2">
                    {item.details.attachments.map((attachment: any, i: number) => (
                      <div key={i} className="glass-card rounded-xl p-3 border border-white/10 hover:border-cyan-500/30 transition-all cursor-pointer">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-500/10 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
                            <FileText className="w-5 h-5 text-emerald-400" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{attachment.name}</p>
                            <p className="text-xs text-muted-foreground">{attachment.size}</p>
                          </div>
                          <ExternalLink className="w-4 h-4 text-muted-foreground" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {item.details.relatedTasks && item.details.relatedTasks.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold mb-3">Related Tasks</h3>
                  <div className="space-y-2">
                    {item.details.relatedTasks.map((task: string, i: number) => (
                      <div key={i} className="glass-card p-3 rounded-lg border border-white/10 hover:border-cyan-500/30 transition-all cursor-pointer">
                        <p className="text-sm">{task}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          <div className="flex gap-3 pt-4 border-t border-white/10">
            {item.type === 'approval' && (
              <>
                <button className="flex-1 px-4 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl font-medium hover:shadow-lg hover:shadow-emerald-500/25 transition-all">
                  Approve
                </button>
                <button className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl font-medium hover:bg-white/10 transition-all">
                  Request Changes
                </button>
              </>
            )}
            {item.type === 'action' && (
              <button className="flex-1 px-4 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
                {item.action}
              </button>
            )}
            {item.type === 'update' && (
              <button className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all">
                View Details
              </button>
            )}
            <button className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl font-medium hover:bg-white/10 transition-all">
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
