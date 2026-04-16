import { useState } from 'react';
import { Bot, ChevronLeft, ChevronRight, Users, Video, MapPin, X, Calendar as CalendarIcon, Clock, FileText, ExternalLink } from 'lucide-react';

const mockMeetings = [
  {
    id: 1,
    title: 'Plant 4 Requirements Clarification',
    type: 'standup',
    date: '2026-04-15',
    time: '10:00 AM',
    duration: '30 min',
    organizer: 'Business Architect',
    organizerType: 'ai',
    attendees: [
      { name: 'Sarah Chen', type: 'human' },
      { name: 'David Kim', type: 'human' },
      { name: 'Business Architect', type: 'ai' },
      { name: 'Technical Designer', type: 'ai' },
    ],
    location: 'Google Meet',
    project: 'Plant 4 Assembly',
    description: 'Discuss 6 gaps identified in requirements and align on next steps.',
    status: 'upcoming',
  },
  {
    id: 2,
    title: 'Phase 1 Retrospective',
    type: 'retrospective',
    date: '2026-04-15',
    time: '02:00 PM',
    duration: '1 hour',
    organizer: 'Meeting Coordinator',
    organizerType: 'ai',
    attendees: [
      { name: 'Sarah Chen', type: 'human' },
      { name: 'Tom Anderson', type: 'human' },
      { name: 'David Kim', type: 'human' },
      { name: 'Business Architect', type: 'ai' },
      { name: 'Technical Designer', type: 'ai' },
      { name: 'Reviewer', type: 'ai' },
    ],
    location: 'Teams',
    project: 'Plant 4 Assembly',
    description: 'Review Phase 1 outcomes, discuss what went well, what could improve, and plan Phase 2.',
    status: 'upcoming',
  },
  {
    id: 3,
    title: 'Weekly Sync - Supplier Integration',
    type: 'sync',
    date: '2026-04-16',
    time: '11:00 AM',
    duration: '45 min',
    organizer: 'Meeting Coordinator',
    organizerType: 'ai',
    attendees: [
      { name: 'Lisa Wang', type: 'human' },
      { name: 'Mark Johnson', type: 'human' },
      { name: 'Business Architect', type: 'ai' },
      { name: 'Intake Analyst', type: 'ai' },
    ],
    location: 'Zoom',
    project: 'Supplier Integration',
    description: 'Weekly project status update and blockers discussion.',
    status: 'upcoming',
  },
  {
    id: 4,
    title: 'Architecture Review',
    type: 'review',
    date: '2026-04-16',
    time: '03:30 PM',
    duration: '1 hour',
    organizer: 'Technical Designer',
    organizerType: 'ai',
    attendees: [
      { name: 'David Kim', type: 'human' },
      { name: 'Sarah Chen', type: 'human' },
      { name: 'Technical Designer', type: 'ai' },
      { name: 'Reviewer', type: 'ai' },
    ],
    location: 'Google Meet',
    project: 'Plant 4 Assembly',
    description: 'Deep dive into MES integration architecture - review API design, data flows, and error handling.',
    status: 'upcoming',
  },
  {
    id: 5,
    title: 'Discovery Meeting - Plant 4 Assembly',
    type: 'discovery',
    date: '2026-04-10',
    time: '09:00 AM',
    duration: '1 hour',
    organizer: 'Meeting Coordinator',
    organizerType: 'ai',
    attendees: [
      { name: 'Sarah Chen', type: 'human' },
      { name: 'David Kim', type: 'human' },
      { name: 'Tom Anderson', type: 'human' },
      { name: 'Business Architect', type: 'ai' },
      { name: 'Technical Designer', type: 'ai' },
    ],
    location: 'Teams',
    project: 'Plant 4 Assembly',
    description: 'Initial discovery to align on requirements and project scope.',
    status: 'completed',
  },
];

export function Calendar() {
  const [selectedDate, setSelectedDate] = useState('2026-04-15');
  const [view, setView] = useState<'day' | 'week'>('day');
  const [selectedMeeting, setSelectedMeeting] = useState<any>(null);

  const upcomingMeetings = mockMeetings.filter((m) => m.status === 'upcoming');
  const todayMeetings = mockMeetings.filter((m) => m.date === selectedDate && m.status === 'upcoming');

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Calendar</h1>
          <p className="text-muted-foreground">Scheduled meetings with AI agents and team members</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all text-sm">
            Schedule Meeting
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <StatCard label="Upcoming Today" value={todayMeetings.length.toString()} color="cyan" />
        <StatCard label="This Week" value={upcomingMeetings.length.toString()} color="purple" />
        <StatCard label="AI Organized" value={mockMeetings.filter((m) => m.organizerType === 'ai').length.toString()} color="emerald" />
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-1">
          <div className="glass-card rounded-2xl p-4 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold">April 2026</h3>
              <div className="flex gap-1">
                <button className="p-1 hover:bg-white/10 rounded transition-colors">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button className="p-1 hover:bg-white/10 rounded transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <MiniCalendar selectedDate={selectedDate} onSelectDate={setSelectedDate} meetings={mockMeetings} />
          </div>

          <div className="glass-card rounded-2xl p-4 border border-white/10 mt-4">
            <h3 className="text-sm font-semibold mb-3">Meeting Types</h3>
            <div className="space-y-2">
              <MeetingTypeTag type="standup" count={1} />
              <MeetingTypeTag type="retrospective" count={1} />
              <MeetingTypeTag type="review" count={1} />
              <MeetingTypeTag type="sync" count={1} />
              <MeetingTypeTag type="discovery" count={1} />
            </div>
          </div>
        </div>

        <div className="col-span-2 space-y-4">
          <div className="glass-card rounded-2xl p-4 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">
              {selectedDate === '2026-04-15' ? 'Today' : selectedDate} - {todayMeetings.length} meetings
            </h3>
            {todayMeetings.length > 0 ? (
              <div className="space-y-3">
                {todayMeetings.map((meeting) => (
                  <MeetingCard key={meeting.id} meeting={meeting} onClick={() => setSelectedMeeting(meeting)} />
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <p>No meetings scheduled for this day</p>
              </div>
            )}
          </div>

          <div className="glass-card rounded-2xl p-4 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">All Upcoming Meetings</h3>
            <div className="space-y-3">
              {upcomingMeetings.map((meeting) => (
                <MeetingCard key={meeting.id} meeting={meeting} compact onClick={() => setSelectedMeeting(meeting)} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Meeting Detail Panel */}
      {selectedMeeting && (
        <MeetingDetailPanel meeting={selectedMeeting} onClose={() => setSelectedMeeting(null)} />
      )}
    </div>
  );
}

function StatCard({ label, value, color }: any) {
  const colors = {
    cyan: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/30 text-cyan-400',
    purple: 'from-purple-500/20 to-purple-500/5 border-purple-500/30 text-purple-400',
    emerald: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-400',
  };

  return (
    <div className={`glass-card rounded-xl p-4 border bg-gradient-to-br ${colors[color as keyof typeof colors]}`}>
      <p className="text-sm text-muted-foreground mb-1">{label}</p>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}

function MiniCalendar({ selectedDate, onSelectDate, meetings }: any) {
  const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  const datesWithMeetings = meetings.map((m: any) => m.date);

  // Simple calendar for April 2026
  const calendarDays = [
    null, null, null, null, 1, 2, 3,
    4, 5, 6, 7, 8, 9, 10,
    11, 12, 13, 14, 15, 16, 17,
    18, 19, 20, 21, 22, 23, 24,
    25, 26, 27, 28, 29, 30, null,
  ];

  return (
    <div>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {days.map((day) => (
          <div key={day} className="text-xs text-muted-foreground text-center font-medium">
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((day, i) => {
          if (day === null) {
            return <div key={i} className="aspect-square" />;
          }

          const dateStr = `2026-04-${day.toString().padStart(2, '0')}`;
          const isSelected = dateStr === selectedDate;
          const hasMeetings = datesWithMeetings.includes(dateStr);

          return (
            <button
              key={i}
              onClick={() => onSelectDate(dateStr)}
              className={`aspect-square rounded-lg text-sm transition-all relative ${
                isSelected
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold'
                  : 'hover:bg-white/10 text-muted-foreground'
              }`}
            >
              {day}
              {hasMeetings && !isSelected && (
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-400" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MeetingTypeTag({ type, count }: any) {
  const typeConfig: any = {
    standup: { label: 'Standup', color: 'bg-cyan-500/20 border-cyan-500/30 text-cyan-400' },
    retrospective: { label: 'Retrospective', color: 'bg-purple-500/20 border-purple-500/30 text-purple-400' },
    review: { label: 'Review', color: 'bg-amber-500/20 border-amber-500/30 text-amber-400' },
    sync: { label: 'Sync', color: 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400' },
    discovery: { label: 'Discovery', color: 'bg-blue-500/20 border-blue-500/30 text-blue-400' },
  };

  const config = typeConfig[type];

  return (
    <div className="flex items-center justify-between p-2 rounded-lg bg-white/5 border border-white/10">
      <span className={`px-2 py-0.5 rounded text-xs border ${config.color}`}>{config.label}</span>
      <span className="text-xs text-muted-foreground">{count}</span>
    </div>
  );
}

function MeetingCard({ meeting, compact = false, onClick }: any) {
  const typeConfig: any = {
    standup: { color: 'border-l-cyan-500', bgColor: 'bg-cyan-500/10' },
    retrospective: { color: 'border-l-purple-500', bgColor: 'bg-purple-500/10' },
    review: { color: 'border-l-amber-500', bgColor: 'bg-amber-500/10' },
    sync: { color: 'border-l-emerald-500', bgColor: 'bg-emerald-500/10' },
    discovery: { color: 'border-l-blue-500', bgColor: 'bg-blue-500/10' },
  };

  const config = typeConfig[meeting.type];

  return (
    <div
      onClick={onClick}
      className={`glass-card rounded-xl p-4 border border-white/10 hover:border-cyan-500/30 transition-all cursor-pointer border-l-4 ${config.color}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h4 className="text-sm font-semibold mb-1">{meeting.title}</h4>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{meeting.date}</span>
            <span>•</span>
            <span>{meeting.time}</span>
            <span>•</span>
            <span>{meeting.duration}</span>
          </div>
        </div>
        <span className={`px-2 py-1 rounded text-xs font-medium ${config.bgColor} border border-white/10`}>
          {meeting.type}
        </span>
      </div>

      {!compact && <p className="text-sm text-muted-foreground mb-3">{meeting.description}</p>}

      <div className="flex items-center gap-4 mb-3">
        <div className="flex items-center gap-2">
          {meeting.organizerType === 'ai' ? (
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
              <Bot className="w-3 h-3 text-white" />
            </div>
          ) : (
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
              {meeting.organizer.split(' ').map((n: string) => n[0]).join('')}
            </div>
          )}
          <span className="text-xs text-muted-foreground">Organized by {meeting.organizer}</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Users className="w-3 h-3" />
            <span>{meeting.attendees.length} attendees</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Video className="w-3 h-3" />
            <span>{meeting.location}</span>
          </div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="px-3 py-1 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 text-xs font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
        >
          Join
        </button>
      </div>
    </div>
  );
}

function MeetingDetailPanel({ meeting, onClose }: any) {
  const typeConfig: any = {
    standup: { label: 'Standup', color: 'bg-cyan-500/20 border-cyan-500/30 text-cyan-400' },
    retrospective: { label: 'Retrospective', color: 'bg-purple-500/20 border-purple-500/30 text-purple-400' },
    review: { label: 'Review', color: 'bg-amber-500/20 border-amber-500/30 text-amber-400' },
    sync: { label: 'Sync', color: 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400' },
    discovery: { label: 'Discovery', color: 'bg-blue-500/20 border-blue-500/30 text-blue-400' },
  };

  const config = typeConfig[meeting.type];

  // Mock agenda items based on meeting type
  const agendaItems = meeting.type === 'standup'
    ? [
        'Review current sprint progress',
        'Discuss 6 identified requirement gaps',
        'Align on priority for next steps',
        'Q&A and blockers discussion'
      ]
    : meeting.type === 'retrospective'
    ? [
        'What went well in Phase 1?',
        'What could be improved?',
        'Action items for Phase 2',
        'Team feedback and discussion'
      ]
    : meeting.type === 'review'
    ? [
        'MES integration architecture overview',
        'API design walkthrough',
        'Data flow review',
        'Error handling strategy',
        'Security considerations',
        'Open discussion and Q&A'
      ]
    : meeting.type === 'sync'
    ? [
        'Project status update',
        'Current blockers and risks',
        'Upcoming milestones',
        'Action items for next week'
      ]
    : [
        'Project objectives and scope',
        'Initial requirements gathering',
        'Stakeholder alignment',
        'Next steps and timeline'
      ];

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-6" onClick={onClose}>
      <div className="glass-card rounded-2xl border border-white/10 w-full max-w-3xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="sticky top-0 glass-panel border-b border-white/10 p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <h2 className="text-2xl font-bold">{meeting.title}</h2>
                <span className={`px-3 py-1 rounded-lg text-xs font-medium border ${config.color}`}>
                  {config.label}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{meeting.project}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Meeting Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card rounded-xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-2">
                <CalendarIcon className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-medium text-muted-foreground">Date & Time</span>
              </div>
              <p className="text-sm font-semibold">{meeting.date}</p>
              <p className="text-sm text-muted-foreground">{meeting.time} • {meeting.duration}</p>
            </div>

            <div className="glass-card rounded-xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-2">
                <Video className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-medium text-muted-foreground">Location</span>
              </div>
              <p className="text-sm font-semibold">{meeting.location}</p>
              <button className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 transition-colors mt-1">
                Join meeting
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              Description
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {meeting.description}
            </p>
          </div>

          {/* Agenda */}
          <div>
            <h3 className="font-semibold mb-3">Agenda</h3>
            <div className="space-y-2">
              {agendaItems.map((item: string, idx: number) => (
                <div key={idx} className="flex items-start gap-3 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-xs font-bold text-cyan-400 mt-0.5">{idx + 1}.</span>
                  <span className="text-sm flex-1">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Organizer */}
          <div>
            <h3 className="font-semibold mb-3">Organizer</h3>
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white/5 border border-white/10">
              {meeting.organizerType === 'ai' ? (
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white">
                  {meeting.organizer.split(' ').map((n: string) => n[0]).join('')}
                </div>
              )}
              <div>
                <p className="text-sm font-semibold">{meeting.organizer}</p>
                <p className="text-xs text-muted-foreground">
                  {meeting.organizerType === 'ai' ? 'AI Agent' : 'Team Member'}
                </p>
              </div>
            </div>
          </div>

          {/* Attendees */}
          <div>
            <h3 className="font-semibold mb-3">Attendees ({meeting.attendees.length})</h3>
            <div className="grid grid-cols-2 gap-3">
              {meeting.attendees.map((attendee: any, idx: number) => (
                <div key={idx} className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                  {attendee.type === 'ai' ? (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                      {attendee.name.split(' ').map((n: string) => n[0]).join('')}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{attendee.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {attendee.type === 'ai' ? 'AI Agent' : 'Team Member'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-white/10">
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
              <Video className="w-4 h-4" />
              Join Meeting
            </button>
            <button className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
              <CalendarIcon className="w-4 h-4" />
              Add to Calendar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
