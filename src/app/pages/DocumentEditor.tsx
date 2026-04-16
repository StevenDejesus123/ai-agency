import { useState } from 'react';
import { Bot, Users, MessageSquare, Sparkles, MoreVertical, Clock } from 'lucide-react';

export function DocumentEditor() {
  const [showSuggestions, setShowSuggestions] = useState(true);

  return (
    <div className="h-[calc(100vh-4rem)] flex">
      {/* Editor */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Document Header */}
        <div className="p-6 border-b border-white/10 glass-panel">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <input
                type="text"
                defaultValue="Plant 4 Assembly - Technical Specification"
                className="text-2xl font-bold bg-transparent border-none outline-none w-full mb-2"
              />
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>Last edited 2 minutes ago by Technical Designer</span>
                <span>•</span>
                <span>Auto-saved</span>
              </div>
            </div>
            <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>

          {/* Collaborators */}
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              <CollaboratorAvatar name="Sarah Chen" type="human" active />
              <CollaboratorAvatar name="Technical Designer" type="ai" active />
              <CollaboratorAvatar name="David Kim" type="human" />
              <CollaboratorAvatar name="Business Architect" type="ai" />
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                <span className="text-muted-foreground">2 editing now</span>
              </div>
            </div>
          </div>
        </div>

        {/* Editor Content */}
        <div className="flex-1 overflow-auto p-8">
          <div className="max-w-4xl mx-auto space-y-6">
            <DocumentSection
              title="System Architecture Overview"
              content="The quality monitoring system will integrate with existing Siemens Opcenter MES v2021.2 and SAP S/4HANA ERP systems via REST APIs and OPC UA protocols. The architecture follows a microservices pattern with independent services for quality monitoring, drawing synchronization, and analytics."
              suggestions={showSuggestions ? [
                {
                  agent: 'Technical Designer',
                  type: 'suggestion',
                  text: 'Consider adding WebSocket support for real-time data streaming to reduce latency below 1 second.'
                }
              ] : []}
            />

            <DocumentSection
              title="Component Specifications"
              content="Quality Monitoring Service: Node.js + Express framework with WebSocket connections for real-time updates. Connects to MES via REST API polling (5-second interval) and publishes alerts via message queue."
              suggestions={showSuggestions ? [
                {
                  agent: 'Technical Designer',
                  type: 'edit',
                  text: 'Changed polling from 5-second to 3-second interval based on performance requirements.',
                  timestamp: '2 min ago'
                }
              ] : []}
            />

            <div className="p-6 rounded-xl bg-white/5 border border-white/10">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium mb-1">Technical Designer is typing...</p>
                  <p className="text-sm text-muted-foreground">Adding data model specifications</p>
                </div>
              </div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-[60%] bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full animate-pulse"></div>
              </div>
            </div>

            <DocumentSection
              title="Integration Details"
              content="API endpoints will follow RESTful conventions with JWT authentication. Rate limiting set to 100 requests/minute per client. Response format: JSON with standardized error codes."
              suggestions={[]}
            />
          </div>
        </div>
      </div>

      {/* Right Sidebar - AI Suggestions & Comments */}
      <div className="w-96 border-l border-white/10 glass-panel flex flex-col">
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center gap-2 mb-4">
            <button
              onClick={() => setShowSuggestions(true)}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                showSuggestions
                  ? 'bg-cyan-500/20 border border-cyan-500/30 text-cyan-400'
                  : 'text-muted-foreground hover:bg-white/5'
              }`}
            >
              <Sparkles className="w-4 h-4 inline mr-2" />
              AI Suggestions
            </button>
            <button
              onClick={() => setShowSuggestions(false)}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                !showSuggestions
                  ? 'bg-purple-500/20 border border-purple-500/30 text-purple-400'
                  : 'text-muted-foreground hover:bg-white/5'
              }`}
            >
              <MessageSquare className="w-4 h-4 inline mr-2" />
              Comments
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4 space-y-4">
          {showSuggestions ? (
            <>
              <AISuggestion
                agent="Technical Designer"
                type="improvement"
                title="Architecture Enhancement"
                description="The current polling approach may introduce latency. Consider implementing WebSocket connections for sub-second real-time updates."
                confidence={92}
              />
              <AISuggestion
                agent="Reviewer"
                type="question"
                title="Security Clarification"
                description="Should we add mTLS for MES communication? The spec mentions JWT but not transport-level security."
                confidence={88}
              />
              <AISuggestion
                agent="Business Architect"
                type="reference"
                title="Related Requirement"
                description="This implementation addresses REQ-003 from the business design. Make sure to link it in traceability matrix."
                confidence={95}
              />
            </>
          ) : (
            <>
              <Comment
                author="Sarah Chen"
                type="human"
                time="5 min ago"
                text="Looks good! Can we add more details on error handling?"
                replies={[
                  {
                    author: 'Technical Designer',
                    type: 'ai',
                    time: '3 min ago',
                    text: "I'll add a comprehensive error handling section with retry logic and fallback strategies."
                  }
                ]}
              />
              <Comment
                author="David Kim"
                type="human"
                time="15 min ago"
                text="Approved the REST API design. Make sure to document rate limits."
              />
            </>
          )}
        </div>

        <div className="p-4 border-t border-white/10">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Add a comment or ask AI..."
              className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            />
            <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CollaboratorAvatar({ name, type, active }: any) {
  return (
    <div className="relative group">
      {type === 'ai' ? (
        <div className={`w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 border-2 ${active ? 'border-emerald-400' : 'border-background'} flex items-center justify-center cursor-pointer`}>
          <Bot className="w-4 h-4 text-white" />
        </div>
      ) : (
        <div className={`w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 border-2 ${active ? 'border-emerald-400' : 'border-background'} flex items-center justify-center text-xs font-bold text-white cursor-pointer`}>
          {name.split(' ').map((n: string) => n[0]).join('')}
        </div>
      )}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-background/90 backdrop-blur-sm border border-white/10 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        {name} {active && '(editing)'}
      </div>
    </div>
  );
}

function DocumentSection({ title, content, suggestions }: any) {
  return (
    <div className="space-y-3">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="text-muted-foreground leading-relaxed">{content}</p>

      {suggestions.length > 0 && (
        <div className="space-y-2">
          {suggestions.map((suggestion: any, i: number) => (
            <div key={i} className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
              <div className="flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-cyan-400 mb-1">{suggestion.agent}</p>
                  <p className="text-sm text-muted-foreground">{suggestion.text}</p>
                  {suggestion.timestamp && (
                    <p className="text-xs text-muted-foreground/60 mt-1">{suggestion.timestamp}</p>
                  )}
                  <div className="flex gap-2 mt-2">
                    <button className="text-xs px-2 py-1 rounded bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/30 transition-colors">
                      Accept
                    </button>
                    <button className="text-xs px-2 py-1 rounded bg-white/5 border border-white/10 text-muted-foreground hover:bg-white/10 transition-colors">
                      Discuss
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AISuggestion({ agent, type, title, description, confidence }: any) {
  const typeConfig = {
    improvement: { icon: Sparkles, color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/30' },
    question: { icon: MessageSquare, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
    reference: { icon: Clock, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/30' },
  };

  const config = typeConfig[type as keyof typeof typeConfig];
  const Icon = config.icon;

  return (
    <div className={`p-4 rounded-xl ${config.bg} border ${config.border}`}>
      <div className="flex items-start gap-3 mb-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
          <Bot className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium mb-1">{agent}</p>
          <p className="text-xs text-muted-foreground">AI Suggestion • {confidence}% confidence</p>
        </div>
      </div>
      <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
        <Icon className={`w-4 h-4 ${config.color}`} />
        {title}
      </h4>
      <p className="text-sm text-muted-foreground mb-3">{description}</p>
      <div className="flex gap-2">
        <button className="flex-1 text-xs px-3 py-2 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/30 transition-colors font-medium">
          Apply
        </button>
        <button className="flex-1 text-xs px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-muted-foreground hover:bg-white/10 transition-colors font-medium">
          Dismiss
        </button>
      </div>
    </div>
  );
}

function Comment({ author, type, time, text, replies }: any) {
  return (
    <div className="space-y-3">
      <div className="p-4 rounded-xl bg-white/5 border border-white/10">
        <div className="flex items-start gap-3 mb-3">
          {type === 'ai' ? (
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4 text-white" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
              {author.split(' ').map((n: string) => n[0]).join('')}
            </div>
          )}
          <div className="flex-1">
            <p className="text-sm font-medium mb-1">{author}</p>
            <p className="text-xs text-muted-foreground">{time}</p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{text}</p>
      </div>

      {replies && replies.length > 0 && (
        <div className="ml-8 space-y-3">
          {replies.map((reply: any, i: number) => (
            <div key={i} className="p-3 rounded-lg bg-white/5 border border-white/10">
              <div className="flex items-start gap-2 mb-2">
                {reply.type === 'ai' ? (
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-3 h-3 text-white" />
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                    {reply.author.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                )}
                <div className="flex-1">
                  <p className="text-xs font-medium mb-0.5">{reply.author}</p>
                  <p className="text-xs text-muted-foreground/60">{reply.time}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{reply.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
