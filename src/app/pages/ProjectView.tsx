import { useState } from 'react';
import { Bot, Plus, LayoutGrid, List, Calendar, Users, X, Clock, CheckCircle, MessageSquare, FileText, AlertCircle, Crown } from 'lucide-react';

const mockTasks = [
  {
    id: 1,
    title: 'Design MES integration architecture',
    assignee: 'Technical Designer',
    type: 'ai',
    status: 'todo',
    progress: 0,
    dueDate: '2026-04-18',
    priority: 'high',
    description: 'Design the complete architecture for integrating Siemens Opcenter MES with our existing plant systems, including data flow, API endpoints, and error handling.',
    activity: [],
    attachments: [],
    comments: []
  },
  {
    id: 2,
    title: 'Setup Opcenter API credentials',
    assignee: 'David Kim',
    type: 'human',
    status: 'todo',
    progress: 0,
    dueDate: '2026-04-16',
    priority: 'medium',
    description: 'Configure secure API credentials and access tokens for Opcenter integration in the production environment.',
    activity: [],
    attachments: [],
    comments: []
  },
  {
    id: 3,
    title: 'Analyze current drawing sync workflow',
    assignee: 'Business Architect',
    type: 'ai',
    status: 'in-progress',
    progress: 65,
    dueDate: '2026-04-17',
    priority: 'high',
    description: 'Document and analyze the existing manual process for syncing engineering drawings between teams, identify pain points and automation opportunities.',
    activity: [
      { time: '2026-04-14 09:15', actor: 'Business Architect', actorType: 'ai', action: 'started', detail: 'Task assigned and work begun' },
      { time: '2026-04-14 09:22', actor: 'Business Architect', actorType: 'ai', action: 'progress', detail: 'Analyzed 15 historical drawing sync cases from past 3 months' },
      { time: '2026-04-14 10:45', actor: 'Business Architect', actorType: 'ai', action: 'progress', detail: 'Identified 4 major pain points: manual email routing (avg 2.5 days delay), version control issues (12% of cases), missing stakeholder approvals (8%), format inconsistencies' },
      { time: '2026-04-14 11:30', actor: 'Business Architect', actorType: 'ai', action: 'comment', detail: 'Created workflow diagram - requesting Sarah Chen to review accuracy of current state mapping' },
      { time: '2026-04-14 13:20', actor: 'Sarah Chen', actorType: 'human', action: 'comment', detail: 'Workflow looks accurate. One addition: Quality team also needs to sign off on Class A drawings before release.' },
      { time: '2026-04-14 13:45', actor: 'Business Architect', actorType: 'ai', action: 'progress', detail: 'Updated workflow to include Quality team approval step. Now documenting automation opportunities.' },
      { time: '2026-04-14 14:10', actor: 'Business Architect', actorType: 'ai', action: 'attachment', detail: 'Added: Current_State_Workflow.pdf (65% complete)' },
    ],
    attachments: [
      { name: 'Current_State_Workflow.pdf', addedBy: 'Business Architect', type: 'ai', time: '2026-04-14 14:10' },
      { name: 'Pain_Points_Analysis.xlsx', addedBy: 'Business Architect', type: 'ai', time: '2026-04-14 10:50' },
    ],
    comments: [
      { time: '2026-04-14 11:30', author: 'Business Architect', type: 'ai', text: 'Created workflow diagram - requesting Sarah Chen to review accuracy of current state mapping' },
      { time: '2026-04-14 13:20', author: 'Sarah Chen', type: 'human', text: 'Workflow looks accurate. One addition: Quality team also needs to sign off on Class A drawings before release.' },
    ]
  },
  {
    id: 4,
    title: 'Review vendor documentation',
    assignee: 'Sarah Chen',
    type: 'human',
    status: 'in-progress',
    progress: 40,
    dueDate: '2026-04-15',
    priority: 'medium',
    description: 'Review Siemens Opcenter API documentation and identify key integration points for our use case.',
    activity: [
      { time: '2026-04-13 14:00', actor: 'Sarah Chen', actorType: 'human', action: 'started', detail: 'Task assigned and work begun' },
      { time: '2026-04-13 16:30', actor: 'Sarah Chen', actorType: 'human', action: 'progress', detail: 'Reviewed API authentication section - OAuth 2.0 supported' },
      { time: '2026-04-14 09:00', actor: 'Technical Designer', actorType: 'ai', action: 'comment', detail: 'I can help extract the relevant API endpoints once you identify the sections we need. Just let me know!' },
      { time: '2026-04-14 10:15', actor: 'Sarah Chen', actorType: 'human', action: 'comment', detail: '@Technical Designer Yes please! Focus on the Work Order Management and Real-time Status APIs - chapters 4 and 7 in the docs.' },
      { time: '2026-04-14 10:45', actor: 'Technical Designer', actorType: 'ai', action: 'progress', detail: 'Extracted 12 relevant API endpoints from chapters 4 & 7. Created summary document with request/response schemas.' },
      { time: '2026-04-14 11:00', actor: 'Technical Designer', actorType: 'ai', action: 'attachment', detail: 'Added: API_Endpoints_Summary.md' },
    ],
    attachments: [
      { name: 'API_Endpoints_Summary.md', addedBy: 'Technical Designer', type: 'ai', time: '2026-04-14 11:00' },
    ],
    comments: [
      { time: '2026-04-14 09:00', author: 'Technical Designer', type: 'ai', text: 'I can help extract the relevant API endpoints once you identify the sections we need. Just let me know!' },
      { time: '2026-04-14 10:15', author: 'Sarah Chen', type: 'human', text: '@Technical Designer Yes please! Focus on the Work Order Management and Real-time Status APIs - chapters 4 and 7 in the docs.' },
    ]
  },
  {
    id: 5,
    title: 'Draft API integration code samples',
    assignee: 'Technical Designer',
    type: 'ai',
    status: 'in-progress',
    progress: 80,
    dueDate: '2026-04-16',
    priority: 'high',
    description: 'Create working code samples demonstrating authentication, data retrieval, and error handling for Opcenter API integration.',
    activity: [
      { time: '2026-04-13 10:00', actor: 'Technical Designer', actorType: 'ai', action: 'started', detail: 'Task assigned and work begun' },
      { time: '2026-04-13 10:30', actor: 'Technical Designer', actorType: 'ai', action: 'progress', detail: 'Created OAuth 2.0 authentication module with token refresh logic' },
      { time: '2026-04-13 11:15', actor: 'Technical Designer', actorType: 'ai', action: 'progress', detail: 'Implemented Work Order status retrieval with retry logic and exponential backoff' },
      { time: '2026-04-13 14:20', actor: 'Technical Designer', actorType: 'ai', action: 'progress', detail: 'Added error handling for common API failures (401, 403, 429, 500). Created logging framework.' },
      { time: '2026-04-13 15:00', actor: 'Technical Designer', actorType: 'ai', action: 'attachment', detail: 'Added: opcenter_client.py (authentication + basic operations)' },
      { time: '2026-04-14 09:30', actor: 'Technical Designer', actorType: 'ai', action: 'comment', detail: 'Code samples are 80% complete. Need David Kim to verify API credentials before I can test the actual connection.' },
      { time: '2026-04-14 11:45', actor: 'David Kim', actorType: 'human', action: 'comment', detail: 'I\'ll have credentials ready by tomorrow morning. Code structure looks solid from what I can see.' },
      { time: '2026-04-14 13:00', actor: 'Technical Designer', actorType: 'ai', action: 'progress', detail: 'Added unit tests with mocked API responses (35 test cases, 100% coverage)' },
    ],
    attachments: [
      { name: 'opcenter_client.py', addedBy: 'Technical Designer', type: 'ai', time: '2026-04-13 15:00' },
      { name: 'test_opcenter_client.py', addedBy: 'Technical Designer', type: 'ai', time: '2026-04-14 13:00' },
      { name: 'API_Error_Handling_Guide.md', addedBy: 'Technical Designer', type: 'ai', time: '2026-04-13 14:30' },
    ],
    comments: [
      { time: '2026-04-14 09:30', author: 'Technical Designer', type: 'ai', text: 'Code samples are 80% complete. Need David Kim to verify API credentials before I can test the actual connection.' },
      { time: '2026-04-14 11:45', author: 'David Kim', type: 'human', text: 'I\'ll have credentials ready by tomorrow morning. Code structure looks solid from what I can see.' },
    ]
  },
  {
    id: 6,
    title: 'Validate budget allocation',
    assignee: 'Tom Anderson',
    type: 'human',
    status: 'review',
    progress: 100,
    dueDate: '2026-04-14',
    priority: 'medium',
    description: 'Review and validate the budget allocation across all project phases.',
    activity: [
      { time: '2026-04-12 09:00', actor: 'Business Architect', actorType: 'ai', action: 'progress', detail: 'Generated initial budget breakdown: Phase 1 ($150K), Phase 2 ($220K), Phase 3 ($180K)' },
      { time: '2026-04-12 14:30', actor: 'Tom Anderson', actorType: 'human', action: 'started', detail: 'Began budget review' },
      { time: '2026-04-13 10:00', actor: 'Tom Anderson', actorType: 'human', action: 'comment', detail: 'Phase 1 looks high. Can we break down the $150K into line items?' },
      { time: '2026-04-13 10:20', actor: 'Business Architect', actorType: 'ai', action: 'attachment', detail: 'Added: Phase1_Budget_Breakdown.xlsx with detailed line items' },
      { time: '2026-04-13 15:45', actor: 'Tom Anderson', actorType: 'human', action: 'progress', detail: 'Validated all line items. Approved with minor adjustment: reduced contingency from 15% to 12%' },
    ],
    attachments: [
      { name: 'Phase1_Budget_Breakdown.xlsx', addedBy: 'Business Architect', type: 'ai', time: '2026-04-13 10:20' },
      { name: 'Final_Budget_Approval.pdf', addedBy: 'Tom Anderson', type: 'human', time: '2026-04-13 15:50' },
    ],
    comments: [
      { time: '2026-04-13 10:00', author: 'Tom Anderson', type: 'human', text: 'Phase 1 looks high. Can we break down the $150K into line items?' },
    ]
  },
  {
    id: 7,
    title: 'Create ROI projections',
    assignee: 'Business Architect',
    type: 'ai',
    status: 'review',
    progress: 100,
    dueDate: '2026-04-14',
    priority: 'high',
    description: 'Calculate expected return on investment based on time savings, quality improvements, and efficiency gains.',
    activity: [
      { time: '2026-04-11 10:00', actor: 'Business Architect', actorType: 'ai', action: 'started', detail: 'Task assigned and work begun' },
      { time: '2026-04-11 11:30', actor: 'Business Architect', actorType: 'ai', action: 'progress', detail: 'Analyzed historical data: current drawing sync delays cost ~$45K/month in lost productivity' },
      { time: '2026-04-11 14:00', actor: 'Business Architect', actorType: 'ai', action: 'progress', detail: 'Projected 70% reduction in sync delays, 40% reduction in quality issues. Estimated savings: $380K annually' },
      { time: '2026-04-11 15:30', actor: 'Business Architect', actorType: 'ai', action: 'attachment', detail: 'Added: ROI_Projections_v1.xlsx' },
      { time: '2026-04-12 09:00', actor: 'Business Architect', actorType: 'ai', action: 'comment', detail: 'ROI analysis complete. Payback period: 17 months. Requesting Tom Anderson to review financial assumptions.' },
      { time: '2026-04-12 14:00', actor: 'Tom Anderson', actorType: 'human', action: 'comment', detail: 'Assumptions look reasonable. Can you add sensitivity analysis for the 70% delay reduction? What if it\'s only 50%?' },
      { time: '2026-04-12 14:30', actor: 'Business Architect', actorType: 'ai', action: 'progress', detail: 'Added sensitivity analysis: at 50% reduction, payback is 24 months. At 60%, it\'s 20 months. Updated spreadsheet.' },
      { time: '2026-04-12 16:00', actor: 'Tom Anderson', actorType: 'human', action: 'comment', detail: 'Perfect. Approved for presentation to stakeholders.' },
    ],
    attachments: [
      { name: 'ROI_Projections_v1.xlsx', addedBy: 'Business Architect', type: 'ai', time: '2026-04-11 15:30' },
      { name: 'ROI_Projections_Final.xlsx', addedBy: 'Business Architect', type: 'ai', time: '2026-04-12 14:35' },
      { name: 'Sensitivity_Analysis.pdf', addedBy: 'Business Architect', type: 'ai', time: '2026-04-12 14:40' },
    ],
    comments: [
      { time: '2026-04-12 09:00', author: 'Business Architect', type: 'ai', text: 'ROI analysis complete. Payback period: 17 months. Requesting Tom Anderson to review financial assumptions.' },
      { time: '2026-04-12 14:00', author: 'Tom Anderson', type: 'human', text: 'Assumptions look reasonable. Can you add sensitivity analysis for the 70% delay reduction? What if it\'s only 50%?' },
      { time: '2026-04-12 16:00', author: 'Tom Anderson', type: 'human', text: 'Perfect. Approved for presentation to stakeholders.' },
    ]
  },
  {
    id: 8,
    title: 'Stakeholder approval collection',
    assignee: 'Reviewer',
    type: 'ai',
    status: 'done',
    progress: 100,
    dueDate: '2026-04-12',
    priority: 'high',
    description: 'Collect formal approvals from all required stakeholders before moving to implementation.',
    activity: [
      { time: '2026-04-10 09:00', actor: 'Reviewer', actorType: 'ai', action: 'started', detail: 'Identified 6 required approvers based on project scope' },
      { time: '2026-04-10 10:00', actor: 'Reviewer', actorType: 'ai', action: 'progress', detail: 'Sent approval requests with project summary to all stakeholders' },
      { time: '2026-04-11 08:30', actor: 'Reviewer', actorType: 'ai', action: 'progress', detail: 'Received approvals from Sarah Chen, David Kim, Tom Anderson (3/6)' },
      { time: '2026-04-12 11:00', actor: 'Reviewer', actorType: 'ai', action: 'progress', detail: 'Received final approvals from Lisa Wang, Mark Johnson, and Jessica Lee (6/6). All stakeholders approved.' },
      { time: '2026-04-12 11:15', actor: 'Reviewer', actorType: 'ai', action: 'completed', detail: 'Task completed successfully. All required approvals collected.' },
    ],
    attachments: [
      { name: 'Stakeholder_Approvals.pdf', addedBy: 'Reviewer', type: 'ai', time: '2026-04-12 11:20' },
    ],
    comments: []
  },
  {
    id: 9,
    title: 'Initial requirements extraction',
    assignee: 'Intake Analyst',
    type: 'ai',
    status: 'done',
    progress: 100,
    dueDate: '2026-04-10',
    priority: 'high',
    description: 'Extract and document all requirements from initial project inputs (transcripts, notes, chat history).',
    activity: [
      { time: '2026-04-08 10:00', actor: 'Intake Analyst', actorType: 'ai', action: 'started', detail: 'Processing uploaded materials: meeting transcript (45 min), 3 email threads, 12 chat messages' },
      { time: '2026-04-08 10:30', actor: 'Intake Analyst', actorType: 'ai', action: 'progress', detail: 'Extracted 24 functional requirements, 8 non-functional requirements' },
      { time: '2026-04-08 11:15', actor: 'Intake Analyst', actorType: 'ai', action: 'progress', detail: 'Identified 6 areas needing clarification. Drafted questions for discovery meeting.' },
      { time: '2026-04-08 14:00', actor: 'Intake Analyst', actorType: 'ai', action: 'attachment', detail: 'Added: Requirements_Document_v1.pdf' },
      { time: '2026-04-09 09:00', actor: 'Sarah Chen', actorType: 'human', action: 'comment', detail: 'Great work! One correction: real-time monitoring should be every 30 seconds, not 1 minute.' },
      { time: '2026-04-09 09:15', actor: 'Intake Analyst', actorType: 'ai', action: 'progress', detail: 'Updated requirement REQ-007: Monitoring interval changed to 30 seconds' },
      { time: '2026-04-09 10:00', actor: 'Intake Analyst', actorType: 'ai', action: 'completed', detail: 'Requirements extraction complete. 32 total requirements documented.' },
    ],
    attachments: [
      { name: 'Requirements_Document_v1.pdf', addedBy: 'Intake Analyst', type: 'ai', time: '2026-04-08 14:00' },
      { name: 'Requirements_Document_Final.pdf', addedBy: 'Intake Analyst', type: 'ai', time: '2026-04-09 09:20' },
      { name: 'Clarification_Questions.md', addedBy: 'Intake Analyst', type: 'ai', time: '2026-04-08 11:20' },
    ],
    comments: [
      { time: '2026-04-09 09:00', author: 'Sarah Chen', type: 'human', text: 'Great work! One correction: real-time monitoring should be every 30 seconds, not 1 minute.' },
    ]
  },
];

export function ProjectView() {
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');
  const [selectedTask, setSelectedTask] = useState<any>(null);

  return (
    <div className="max-w-[1600px] mx-auto space-y-6 relative">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">Plant 4 Assembly Improvement</h1>
          <div className="flex items-center gap-4">
            <p className="text-muted-foreground">Active Project • 9 tasks • 6 team members</p>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-500/10 to-amber-500/5 border border-amber-500/30">
              <Crown className="w-4 h-4 text-amber-400" />
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                  SC
                </div>
                <span className="text-sm font-medium">Sarah Chen</span>
                <span className="text-xs text-muted-foreground">• Project Manager</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-white/5 rounded-lg border border-white/10">
            <button
              onClick={() => setViewMode('kanban')}
              className={`px-3 py-1.5 rounded text-sm transition-all ${
                viewMode === 'kanban'
                  ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <LayoutGrid className="w-4 h-4 inline mr-1" />
              Kanban
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded text-sm transition-all ${
                viewMode === 'list'
                  ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <List className="w-4 h-4 inline mr-1" />
              List
            </button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Total Tasks" value="9" color="cyan" />
        <StatCard label="In Progress" value="3" color="purple" />
        <StatCard label="Completed" value="2" color="emerald" />
        <StatCard label="Team Members" value="6" color="amber" />
      </div>

      {viewMode === 'kanban' ? (
        <KanbanView tasks={mockTasks} onTaskClick={setSelectedTask} />
      ) : (
        <ListView tasks={mockTasks} onTaskClick={setSelectedTask} />
      )}

      {selectedTask && <TaskDetailPanel task={selectedTask} onClose={() => setSelectedTask(null)} />}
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

function KanbanView({ tasks, onTaskClick }: any) {
  const columns = [
    { id: 'todo', title: 'To Do', color: 'cyan' },
    { id: 'in-progress', title: 'In Progress', color: 'purple' },
    { id: 'review', title: 'Review', color: 'amber' },
    { id: 'done', title: 'Done', color: 'emerald' },
  ];

  return (
    <div className="grid grid-cols-4 gap-4">
      {columns.map((column) => (
        <div key={column.id} className="space-y-4">
          <div className="glass-card rounded-xl p-3 border border-white/10">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">{column.title}</h3>
              <span className="px-2 py-0.5 rounded-full bg-white/10 text-xs text-muted-foreground">
                {tasks.filter((t: any) => t.status === column.id).length}
              </span>
            </div>
          </div>
          <div className="space-y-3">
            {tasks
              .filter((task: any) => task.status === column.id)
              .map((task: any) => (
                <TaskCard key={task.id} task={task} onClick={() => onTaskClick(task)} />
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ListView({ tasks, onTaskClick }: any) {
  return (
    <div className="space-y-2">
      <div className="glass-card rounded-xl p-4 border border-white/10">
        <div className="grid grid-cols-12 gap-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
          <div className="col-span-4">Task</div>
          <div className="col-span-2">Assignee</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-2">Progress</div>
          <div className="col-span-2">Due Date</div>
        </div>
      </div>
      {tasks.map((task: any) => (
        <TaskRow key={task.id} task={task} onClick={() => onTaskClick(task)} />
      ))}
    </div>
  );
}

function TaskCard({ task, onClick }: any) {
  const priorityColors = {
    high: 'border-red-500/50 bg-red-500/10',
    medium: 'border-amber-500/50 bg-amber-500/10',
    low: 'border-blue-500/50 bg-blue-500/10',
  };

  return (
    <div onClick={onClick} className="glass-card rounded-xl p-4 border border-white/10 hover:border-cyan-500/30 transition-all cursor-pointer">
      <div className="flex items-start justify-between mb-3">
        <h4 className="text-sm font-medium leading-tight flex-1">{task.title}</h4>
        <span className={`px-2 py-0.5 rounded text-xs border ${priorityColors[task.priority as keyof typeof priorityColors]}`}>
          {task.priority}
        </span>
      </div>

      <div className="flex items-center gap-2 mb-3">
        {task.type === 'ai' ? (
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
            <Bot className="w-3 h-3 text-white" />
          </div>
        ) : (
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
            {task.assignee.split(' ').map((n: string) => n[0]).join('')}
          </div>
        )}
        <span className="text-xs text-muted-foreground">{task.assignee}</span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Progress</span>
          <span className="font-medium text-cyan-400">{task.progress}%</span>
        </div>
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all"
            style={{ width: `${task.progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center gap-1 mt-3 text-xs text-muted-foreground">
        <Calendar className="w-3 h-3" />
        <span>{task.dueDate}</span>
      </div>
    </div>
  );
}

function TaskRow({ task, onClick }: any) {
  const statusColors = {
    'todo': 'bg-cyan-500/20 border-cyan-500/30 text-cyan-400',
    'in-progress': 'bg-purple-500/20 border-purple-500/30 text-purple-400',
    'review': 'bg-amber-500/20 border-amber-500/30 text-amber-400',
    'done': 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400',
  };

  return (
    <div onClick={onClick} className="glass-card rounded-xl p-4 border border-white/10 hover:border-cyan-500/30 transition-all cursor-pointer">
      <div className="grid grid-cols-12 gap-4 items-center">
        <div className="col-span-4">
          <p className="text-sm font-medium">{task.title}</p>
        </div>
        <div className="col-span-2">
          <div className="flex items-center gap-2">
            {task.type === 'ai' ? (
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                <Bot className="w-3 h-3 text-white" />
              </div>
            ) : (
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                {task.assignee.split(' ').map((n: string) => n[0]).join('')}
              </div>
            )}
            <span className="text-xs text-muted-foreground">{task.assignee}</span>
          </div>
        </div>
        <div className="col-span-2">
          <span className={`px-2 py-1 rounded-full border text-xs ${statusColors[task.status as keyof typeof statusColors]}`}>
            {task.status.replace('-', ' ')}
          </span>
        </div>
        <div className="col-span-2">
          <div className="space-y-1">
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
                style={{ width: `${task.progress}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground">{task.progress}%</p>
          </div>
        </div>
        <div className="col-span-2">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="w-3 h-3" />
            <span>{task.dueDate}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function TaskDetailPanel({ task, onClose }: any) {
  const [activeTab, setActiveTab] = useState<'activity' | 'details'>('activity');

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-end">
      <div className="w-full max-w-3xl h-full glass-panel border-l border-white/10 overflow-y-auto animate-slide-in">
        <div className="sticky top-0 glass-panel border-b border-white/10 p-6 z-10">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">{task.title}</h2>
              <div className="flex items-center gap-3">
                <StatusBadge status={task.status} />
                <PriorityBadge priority={task.priority} />
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {task.type === 'ai' ? (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              ) : (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                  {task.assignee.split(' ').map((n: string) => n[0]).join('')}
                </div>
              )}
              <div>
                <p className="text-xs text-muted-foreground">Assigned to</p>
                <p className="text-sm font-medium">{task.assignee}</p>
              </div>
            </div>

            <div className="border-l border-white/10 pl-4">
              <p className="text-xs text-muted-foreground">Due Date</p>
              <p className="text-sm font-medium">{task.dueDate}</p>
            </div>

            <div className="border-l border-white/10 pl-4">
              <p className="text-xs text-muted-foreground">Progress</p>
              <p className="text-sm font-medium text-cyan-400">{task.progress}%</p>
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <button
              onClick={() => setActiveTab('activity')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'activity'
                  ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 text-cyan-400'
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
              }`}
            >
              <Clock className="w-4 h-4 inline mr-1" />
              Activity Timeline
            </button>
            <button
              onClick={() => setActiveTab('details')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'details'
                  ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 text-cyan-400'
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
              }`}
            >
              <FileText className="w-4 h-4 inline mr-1" />
              Details
            </button>
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'activity' ? (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  Activity Timeline
                </h3>
                {task.activity.length > 0 ? (
                  <div className="space-y-4">
                    {task.activity.map((item: any, i: number) => (
                      <ActivityItem key={i} item={item} />
                    ))}
                  </div>
                ) : (
                  <div className="glass-card rounded-xl p-6 border border-white/10 text-center">
                    <p className="text-muted-foreground">No activity yet. Task has not been started.</p>
                  </div>
                )}
              </div>

              {task.comments.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-purple-400" />
                    Comments ({task.comments.length})
                  </h3>
                  <div className="space-y-3">
                    {task.comments.map((comment: any, i: number) => (
                      <CommentItem key={i} comment={comment} />
                    ))}
                  </div>
                </div>
              )}

              {task.attachments.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-emerald-400" />
                    Attachments ({task.attachments.length})
                  </h3>
                  <div className="space-y-2">
                    {task.attachments.map((attachment: any, i: number) => (
                      <AttachmentItem key={i} attachment={attachment} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold mb-2">Description</h3>
                <p className="text-muted-foreground leading-relaxed">{task.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card rounded-xl p-4 border border-white/10">
                  <p className="text-xs text-muted-foreground mb-1">Status</p>
                  <StatusBadge status={task.status} />
                </div>
                <div className="glass-card rounded-xl p-4 border border-white/10">
                  <p className="text-xs text-muted-foreground mb-1">Priority</p>
                  <PriorityBadge priority={task.priority} />
                </div>
                <div className="glass-card rounded-xl p-4 border border-white/10">
                  <p className="text-xs text-muted-foreground mb-1">Created</p>
                  <p className="text-sm font-medium">2026-04-08</p>
                </div>
                <div className="glass-card rounded-xl p-4 border border-white/10">
                  <p className="text-xs text-muted-foreground mb-1">Due Date</p>
                  <p className="text-sm font-medium">{task.dueDate}</p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-3">Progress Breakdown</h3>
                <div className="space-y-2">
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all"
                      style={{ width: `${task.progress}%` }}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground">{task.progress}% Complete</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ActivityItem({ item }: any) {
  const actionIcons = {
    started: Clock,
    progress: CheckCircle,
    comment: MessageSquare,
    attachment: FileText,
    completed: CheckCircle,
  };

  const actionColors = {
    started: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
    progress: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
    comment: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
    attachment: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    completed: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  };

  const Icon = actionIcons[item.action as keyof typeof actionIcons] || AlertCircle;
  const colorClass = actionColors[item.action as keyof typeof actionColors] || 'text-gray-400 bg-gray-500/10 border-gray-500/30';

  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className={`w-8 h-8 rounded-full border ${colorClass} flex items-center justify-center flex-shrink-0`}>
          <Icon className="w-4 h-4" />
        </div>
        <div className="w-0.5 h-full bg-white/10 mt-2" />
      </div>
      <div className="flex-1 pb-4">
        <div className="flex items-center gap-2 mb-1">
          {item.actorType === 'ai' ? (
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
              <Bot className="w-3 h-3 text-white" />
            </div>
          ) : (
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
              {item.actor.split(' ').map((n: string) => n[0]).join('')}
            </div>
          )}
          <span className="text-sm font-medium">{item.actor}</span>
          <span className="text-xs text-muted-foreground">{item.time}</span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed ml-7">{item.detail}</p>
      </div>
    </div>
  );
}

function CommentItem({ comment }: any) {
  return (
    <div className="glass-card rounded-xl p-4 border border-white/10">
      <div className="flex items-center gap-2 mb-2">
        {comment.type === 'ai' ? (
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
            <Bot className="w-3 h-3 text-white" />
          </div>
        ) : (
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
            {comment.author.split(' ').map((n: string) => n[0]).join('')}
          </div>
        )}
        <span className="text-sm font-medium">{comment.author}</span>
        <span className="text-xs text-muted-foreground">{comment.time}</span>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed ml-8">{comment.text}</p>
    </div>
  );
}

function AttachmentItem({ attachment }: any) {
  return (
    <div className="glass-card rounded-xl p-3 border border-white/10 hover:border-cyan-500/30 transition-all cursor-pointer">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-500/10 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
          <FileText className="w-4 h-4 text-emerald-400" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{attachment.name}</p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>Added by {attachment.addedBy}</span>
            <span>•</span>
            <span>{attachment.time}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: any) {
  const statusConfig = {
    'todo': { label: 'To Do', color: 'bg-cyan-500/20 border-cyan-500/30 text-cyan-400' },
    'in-progress': { label: 'In Progress', color: 'bg-purple-500/20 border-purple-500/30 text-purple-400' },
    'review': { label: 'Review', color: 'bg-amber-500/20 border-amber-500/30 text-amber-400' },
    'done': { label: 'Done', color: 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];

  return (
    <span className={`px-3 py-1 rounded-full border text-xs font-medium ${config.color}`}>
      {config.label}
    </span>
  );
}

function PriorityBadge({ priority }: any) {
  const priorityConfig = {
    high: { label: 'High Priority', color: 'bg-red-500/20 border-red-500/30 text-red-400' },
    medium: { label: 'Medium Priority', color: 'bg-amber-500/20 border-amber-500/30 text-amber-400' },
    low: { label: 'Low Priority', color: 'bg-blue-500/20 border-blue-500/30 text-blue-400' },
  };

  const config = priorityConfig[priority as keyof typeof priorityConfig];

  return (
    <span className={`px-3 py-1 rounded-full border text-xs font-medium ${config.color}`}>
      {config.label}
    </span>
  );
}
