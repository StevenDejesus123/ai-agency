import { useState } from 'react';
import { Bot, Send, Paperclip, Smile, AtSign, Hash } from 'lucide-react';

export function ChatSpace() {
  const [message, setMessage] = useState('');

  return (
    <div className="h-[calc(100vh-4rem)] flex">
      {/* Channels Sidebar */}
      <div className="w-64 border-r border-white/10 glass-panel flex flex-col">
        <div className="p-4 border-b border-white/10">
          <h2 className="text-lg font-bold mb-4">Channels</h2>
          <div className="space-y-1">
            <ChannelItem name="general" icon={Hash} active unread={0} />
            <ChannelItem name="plant-4-assembly" icon={Hash} unread={3} />
            <ChannelItem name="technical-design" icon={Hash} unread={0} />
          </div>
        </div>

        <div className="p-4">
          <h3 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider">Team Members</h3>
          <div className="space-y-1">
            <MemberItem name="Sarah Chen" type="human" status="active" />
            <MemberItem name="David Kim" type="human" status="active" />
            <MemberItem name="Lisa Wang" type="human" status="away" />
          </div>
        </div>

        <div className="p-4 border-t border-white/10">
          <h3 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider">AI Team</h3>
          <div className="space-y-1">
            <MemberItem name="Business Architect" type="ai" status="active" />
            <MemberItem name="Technical Designer" type="ai" status="active" />
            <MemberItem name="Finance Analyst" type="ai" status="active" />
            <MemberItem name="Reviewer" type="ai" status="idle" />
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-white/10 glass-panel">
          <div className="flex items-center gap-3">
            <Hash className="w-5 h-5 text-cyan-400" />
            <div className="flex-1">
              <h2 className="text-lg font-bold">general</h2>
              <p className="text-sm text-muted-foreground">Team-wide conversations with AI collaborators</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 border-2 border-background"></div>
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 border-2 border-background flex items-center justify-center">
                  <Bot className="w-3 h-3 text-white" />
                </div>
              </div>
              <span className="text-xs text-muted-foreground">+5 online</span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-auto p-6 space-y-6">
          <ChatMessage
            author="Sarah Chen"
            type="human"
            time="10:30 AM"
            message="Hey team, I just finished reviewing the Plant 4 assembly requirements. We need to discuss the MES integration approach."
          />

          <ChatMessage
            author="Technical Designer"
            type="ai"
            time="10:32 AM"
            message="I can help with that! I've analyzed the current MES setup. Based on the Siemens Opcenter v2021.2 specs, I recommend using their REST API with WebSocket fallback for real-time data. I've drafted some integration patterns in the technical doc."
          />

          <ChatMessage
            author="David Kim"
            type="human"
            time="10:35 AM"
            message="@Technical Designer can you check if the API supports batch operations? We'll need to sync thousands of records daily."
          />

          <ChatMessage
            author="Technical Designer"
            type="ai"
            time="10:36 AM"
            message="@David Kim Yes! The Opcenter API supports batch operations with up to 1000 records per request. I'd recommend implementing pagination with 500 records per batch for optimal performance. Here's the proposed approach:\n\n1. Daily batch sync at 2 AM for historical data\n2. Real-time WebSocket for live updates\n3. Retry logic with exponential backoff\n\nWould you like me to add this to the technical specification?"
          />

          <ChatMessage
            author="Business Architect"
            type="ai"
            time="10:38 AM"
            message="I've been listening to this discussion. From a business perspective, we should also consider the ROI of real-time vs batch processing. Real-time gives us faster issue detection but increases infrastructure costs by ~$2K/month. Want me to model both scenarios?"
          />

          <ChatMessage
            author="Sarah Chen"
            type="human"
            time="10:40 AM"
            message="Yes please! That would be super helpful. Also, can someone brief Lisa Wang when she's back? She'll want to know about the quality monitoring integration."
          />

          <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-cyan-400 mb-2">Reviewer</p>
                <p className="text-sm text-muted-foreground mb-3">
                  I've created a summary of this discussion and shared it with Lisa Wang. I also found a potential issue: the proposed batch size might conflict with our current network timeout settings (30 seconds). Should I create a task to review network configuration?
                </p>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-sm font-medium hover:bg-emerald-500/30 transition-colors">
                    Yes, create task
                  </button>
                  <button className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-muted-foreground text-sm font-medium hover:bg-white/10 transition-colors">
                    Not now
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
            <div className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse"></div>
            <span className="text-sm text-muted-foreground">Business Architect is typing...</span>
          </div>
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-white/10 glass-panel">
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <button className="p-1.5 hover:bg-white/5 rounded transition-colors">
                  <Paperclip className="w-4 h-4 text-muted-foreground" />
                </button>
                <button className="p-1.5 hover:bg-white/5 rounded transition-colors">
                  <AtSign className="w-4 h-4 text-muted-foreground" />
                </button>
                <button className="p-1.5 hover:bg-white/5 rounded transition-colors">
                  <Smile className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Message #general or @mention someone..."
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 resize-none"
                rows={3}
              />
            </div>
            <button className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all self-end">
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            AI agents can see and respond to messages. Use @mention to get specific AI help.
          </p>
        </div>
      </div>
    </div>
  );
}

function ChannelItem({ name, icon: Icon, active, unread }: any) {
  return (
    <button className={`
      w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all
      ${active
        ? 'bg-cyan-500/20 border border-cyan-500/30 text-cyan-400'
        : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
      }
    `}>
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4" />
        <span className="text-sm font-medium">{name}</span>
      </div>
      {unread > 0 && (
        <span className="px-1.5 py-0.5 rounded-full bg-red-500 text-white text-xs font-bold min-w-[20px] text-center">
          {unread}
        </span>
      )}
    </button>
  );
}

function MemberItem({ name, type, status }: any) {
  const statusColors = {
    active: 'bg-emerald-400',
    away: 'bg-amber-400',
    idle: 'bg-muted-foreground',
  };

  return (
    <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors text-left">
      <div className="relative">
        {type === 'ai' ? (
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center">
            <Bot className="w-3 h-3 text-white" />
          </div>
        ) : (
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
            {name.split(' ').map(n => n[0]).join('')}
          </div>
        )}
        <div className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-background ${statusColors[status as keyof typeof statusColors]}`}></div>
      </div>
      <span className="text-sm">{name}</span>
    </button>
  );
}

function ChatMessage({ author, type, time, message }: any) {
  return (
    <div className="flex items-start gap-3 hover:bg-white/5 -mx-2 px-2 py-1 rounded-lg transition-colors">
      {type === 'ai' ? (
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
          <Bot className="w-5 h-5 text-white" />
        </div>
      ) : (
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
          {author.split(' ').map((n: string) => n[0]).join('')}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-sm font-semibold">{author}</span>
          {type === 'ai' && (
            <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs font-medium">
              AI
            </span>
          )}
          <span className="text-xs text-muted-foreground">{time}</span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">{message}</p>
      </div>
    </div>
  );
}
