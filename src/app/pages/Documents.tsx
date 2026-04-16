import { useState } from 'react';
import { Bot, Folder, FileText, Search, Plus, MoreVertical, Share2, Download, Eye, Edit, Trash2, ChevronRight, Grid, List as ListIcon, Upload, Users, Clock, Star } from 'lucide-react';
import { useNavigate } from 'react-router';

const mockFolders = [
  {
    id: 1,
    name: 'Plant 4 Assembly',
    type: 'folder',
    owner: 'Sarah Chen',
    ownerType: 'human',
    modified: '2026-04-14',
    shared: ['David Kim', 'Technical Designer', 'Business Architect'],
    itemCount: 12,
    path: '/Plant 4 Assembly'
  },
  {
    id: 2,
    name: 'Supplier Integration',
    type: 'folder',
    owner: 'Intake Analyst',
    ownerType: 'ai',
    modified: '2026-04-13',
    shared: ['Lisa Wang', 'Mark Johnson'],
    itemCount: 8,
    path: '/Supplier Integration'
  },
  {
    id: 3,
    name: 'Q2 Financial Review',
    type: 'folder',
    owner: 'Tom Anderson',
    ownerType: 'human',
    modified: '2026-04-10',
    shared: ['Business Architect', 'Reviewer'],
    itemCount: 15,
    path: '/Q2 Financial Review'
  }
];

const mockDocuments = [
  {
    id: 1,
    name: 'Technical Specification.pdf',
    type: 'document',
    fileType: 'pdf',
    size: '2.4 MB',
    owner: 'Technical Designer',
    ownerType: 'ai',
    modified: '2026-04-14 14:30',
    shared: ['Sarah Chen', 'David Kim', 'Reviewer'],
    version: 'v3',
    starred: true,
    path: '/Plant 4 Assembly/Technical Specification.pdf'
  },
  {
    id: 2,
    name: 'Business Requirements.docx',
    type: 'document',
    fileType: 'docx',
    size: '856 KB',
    owner: 'Business Architect',
    ownerType: 'ai',
    modified: '2026-04-14 11:20',
    shared: ['Sarah Chen', 'Tom Anderson', 'Technical Designer'],
    version: 'v2',
    starred: false,
    path: '/Plant 4 Assembly/Business Requirements.docx'
  },
  {
    id: 3,
    name: 'ROI Analysis.xlsx',
    type: 'document',
    fileType: 'xlsx',
    size: '124 KB',
    owner: 'Business Architect',
    ownerType: 'ai',
    modified: '2026-04-13 16:45',
    shared: ['Tom Anderson', 'Sarah Chen'],
    version: 'v4',
    starred: true,
    path: '/Plant 4 Assembly/ROI Analysis.xlsx'
  },
  {
    id: 4,
    name: 'API Integration Code.zip',
    type: 'document',
    fileType: 'zip',
    size: '1.8 MB',
    owner: 'Technical Designer',
    ownerType: 'ai',
    modified: '2026-04-14 10:00',
    shared: ['David Kim', 'Sarah Chen'],
    version: 'v1',
    starred: false,
    path: '/Plant 4 Assembly/API Integration Code.zip'
  },
  {
    id: 5,
    name: 'Meeting Notes - Discovery.md',
    type: 'document',
    fileType: 'md',
    size: '28 KB',
    owner: 'Meeting Coordinator',
    ownerType: 'ai',
    modified: '2026-04-10 09:30',
    shared: ['Sarah Chen', 'David Kim', 'Tom Anderson'],
    version: 'v1',
    starred: false,
    path: '/Plant 4 Assembly/Meeting Notes - Discovery.md'
  }
];

export function Documents() {
  const navigate = useNavigate();
  const [view, setView] = useState<'grid' | 'list'>('list');
  const [currentPath, setCurrentPath] = useState('/');
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [showSharePanel, setShowSharePanel] = useState(false);
  const [shareItem, setShareItem] = useState<any>(null);

  const breadcrumbs = currentPath.split('/').filter(Boolean);

  const handleOpenFolder = (folder: any) => {
    setCurrentPath(folder.path);
  };

  const handleBreadcrumbClick = (index: number) => {
    const newPath = '/' + breadcrumbs.slice(0, index + 1).join('/');
    setCurrentPath(newPath);
  };

  const handleShare = (item: any) => {
    setShareItem(item);
    setShowSharePanel(true);
  };

  const currentItems = currentPath === '/' ? mockFolders : mockDocuments;

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Documents</h1>
          <p className="text-muted-foreground">Shared workspace for all project files and documents</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm hover:bg-white/10 transition-all">
            <Upload className="w-4 h-4" />
            Upload
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all text-sm">
            <Plus className="w-4 h-4" />
            New Folder
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Total Files" value="47" color="cyan" />
        <StatCard label="Shared with AI" value="32" color="purple" />
        <StatCard label="Modified Today" value="8" color="emerald" />
        <StatCard label="Storage Used" value="12.4 GB" color="amber" />
      </div>

      <div className="glass-card rounded-2xl border border-white/10">
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              {breadcrumbs.length === 0 ? (
                <span className="text-sm font-medium">All Documents</span>
              ) : (
                <div className="flex items-center gap-1 text-sm">
                  <button
                    onClick={() => setCurrentPath('/')}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Home
                  </button>
                  {breadcrumbs.map((crumb, index) => (
                    <div key={index} className="flex items-center gap-1">
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      <button
                        onClick={() => handleBreadcrumbClick(index)}
                        className={`${
                          index === breadcrumbs.length - 1
                            ? 'text-foreground font-medium'
                            : 'text-muted-foreground hover:text-foreground'
                        } transition-colors`}
                      >
                        {crumb}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search documents..."
                  className="pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 w-64"
                />
              </div>

              <div className="flex items-center gap-1 p-1 bg-white/5 rounded-lg border border-white/10">
                <button
                  onClick={() => setView('list')}
                  className={`p-2 rounded transition-all ${
                    view === 'list'
                      ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400 border border-cyan-500/30'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <ListIcon className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setView('grid')}
                  className={`p-2 rounded transition-all ${
                    view === 'grid'
                      ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400 border border-cyan-500/30'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4">
          {view === 'list' ? (
            <ListView items={currentItems} onOpenFolder={handleOpenFolder} onShare={handleShare} navigate={navigate} />
          ) : (
            <GridView items={currentItems} onOpenFolder={handleOpenFolder} onShare={handleShare} navigate={navigate} />
          )}
        </div>
      </div>

      {showSharePanel && shareItem && (
        <SharePanel item={shareItem} onClose={() => setShowSharePanel(false)} />
      )}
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

function ListView({ items, onOpenFolder, onShare, navigate }: any) {
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-12 gap-4 px-4 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
        <div className="col-span-5">Name</div>
        <div className="col-span-2">Owner</div>
        <div className="col-span-2">Modified</div>
        <div className="col-span-2">Shared With</div>
        <div className="col-span-1"></div>
      </div>

      {items.map((item: any) => (
        <div
          key={item.id}
          className="grid grid-cols-12 gap-4 items-center px-4 py-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-cyan-500/30 transition-all cursor-pointer"
          onClick={() => {
            if (item.type === 'folder') {
              onOpenFolder(item);
            } else {
              navigate(`/document/${item.id}`);
            }
          }}
        >
          <div className="col-span-5 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
              item.type === 'folder'
                ? 'bg-gradient-to-br from-amber-500/20 to-amber-500/10 border border-amber-500/30'
                : 'bg-gradient-to-br from-cyan-500/20 to-cyan-500/10 border border-cyan-500/30'
            }`}>
              {item.type === 'folder' ? (
                <Folder className="w-5 h-5 text-amber-400" />
              ) : (
                <FileText className="w-5 h-5 text-cyan-400" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                {item.starred && <Star className="w-3 h-3 text-amber-400 fill-amber-400" />}
                <p className="text-sm font-medium truncate">{item.name}</p>
              </div>
              {item.type === 'folder' ? (
                <p className="text-xs text-muted-foreground">{item.itemCount} items</p>
              ) : (
                <p className="text-xs text-muted-foreground">{item.size} • {item.version}</p>
              )}
            </div>
          </div>

          <div className="col-span-2">
            <div className="flex items-center gap-2">
              {item.ownerType === 'ai' ? (
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-3 h-3 text-white" />
                </div>
              ) : (
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                  {item.owner.split(' ').map((n: string) => n[0]).join('')}
                </div>
              )}
              <span className="text-xs text-muted-foreground truncate">{item.owner}</span>
            </div>
          </div>

          <div className="col-span-2">
            <p className="text-xs text-muted-foreground">{item.modified}</p>
          </div>

          <div className="col-span-2">
            <div className="flex -space-x-2">
              {item.shared.slice(0, 3).map((person: string, i: number) => (
                <div
                  key={i}
                  className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 border-2 border-background flex items-center justify-center text-xs font-bold text-white"
                  title={person}
                >
                  {person.split(' ').map((n: string) => n[0]).join('')}
                </div>
              ))}
              {item.shared.length > 3 && (
                <div className="w-6 h-6 rounded-full bg-white/10 border-2 border-background flex items-center justify-center text-xs text-muted-foreground">
                  +{item.shared.length - 3}
                </div>
              )}
            </div>
          </div>

          <div className="col-span-1 flex justify-end">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onShare(item);
              }}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <Share2 className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function GridView({ items, onOpenFolder, onShare, navigate }: any) {
  return (
    <div className="grid grid-cols-4 gap-4">
      {items.map((item: any) => (
        <div
          key={item.id}
          className="glass-card rounded-xl p-4 border border-white/10 hover:border-cyan-500/30 transition-all cursor-pointer"
          onClick={() => {
            if (item.type === 'folder') {
              onOpenFolder(item);
            } else {
              navigate(`/document/${item.id}`);
            }
          }}
        >
          <div className="flex items-start justify-between mb-3">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
              item.type === 'folder'
                ? 'bg-gradient-to-br from-amber-500/20 to-amber-500/10 border border-amber-500/30'
                : 'bg-gradient-to-br from-cyan-500/20 to-cyan-500/10 border border-cyan-500/30'
            }`}>
              {item.type === 'folder' ? (
                <Folder className="w-6 h-6 text-amber-400" />
              ) : (
                <FileText className="w-6 h-6 text-cyan-400" />
              )}
            </div>
            {item.starred && <Star className="w-4 h-4 text-amber-400 fill-amber-400" />}
          </div>

          <h4 className="text-sm font-medium mb-1 truncate">{item.name}</h4>
          {item.type === 'folder' ? (
            <p className="text-xs text-muted-foreground mb-3">{item.itemCount} items</p>
          ) : (
            <p className="text-xs text-muted-foreground mb-3">{item.size} • {item.version}</p>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {item.ownerType === 'ai' ? (
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-3 h-3 text-white" />
                </div>
              ) : (
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                  {item.owner.split(' ').map((n: string) => n[0]).join('')}
                </div>
              )}
              <span className="text-xs text-muted-foreground">{item.owner.split(' ')[0]}</span>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onShare(item);
              }}
              className="p-1 hover:bg-white/10 rounded transition-colors"
            >
              <Share2 className="w-3 h-3 text-muted-foreground" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function SharePanel({ item, onClose }: any) {
  const [shareWith, setShareWith] = useState('');

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="w-full max-w-2xl glass-panel rounded-2xl border border-white/10 p-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold mb-1">Share "{item.name}"</h2>
            <p className="text-sm text-muted-foreground">Manage access and permissions</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            ×
          </button>
        </div>

        <div className="space-y-4 mb-6">
          <div>
            <label className="text-sm font-medium mb-2 block">Add people or AI agents</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={shareWith}
                onChange={(e) => setShareWith(e.target.value)}
                placeholder="Enter name or email..."
                className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              />
              <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all text-sm">
                Share
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-3">People with access</h3>
            <div className="space-y-2">
              <ShareMember
                name={item.owner}
                type={item.ownerType}
                role="Owner"
                canEdit={false}
              />
              {item.shared.map((person: string, i: number) => (
                <ShareMember
                  key={i}
                  name={person}
                  type={person.includes('Designer') || person.includes('Architect') || person.includes('Coordinator') ? 'ai' : 'human'}
                  role="Can edit"
                  canEdit={true}
                />
              ))}
            </div>
          </div>

          <div className="glass-card p-4 rounded-xl border border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-cyan-400" />
                <div>
                  <p className="text-sm font-medium">Anyone with the link</p>
                  <p className="text-xs text-muted-foreground">Can view and comment</p>
                </div>
              </div>
              <button className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium hover:bg-white/10 transition-colors">
                Copy Link
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t border-white/10">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg font-medium hover:bg-white/10 transition-all text-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function ShareMember({ name, type, role, canEdit }: any) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
      <div className="flex items-center gap-3">
        {type === 'ai' ? (
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
            <Bot className="w-4 h-4 text-white" />
          </div>
        ) : (
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
            {name.split(' ').map((n: string) => n[0]).join('')}
          </div>
        )}
        <div>
          <p className="text-sm font-medium">{name}</p>
          <p className="text-xs text-muted-foreground">{type === 'ai' ? 'AI Agent' : 'Team Member'}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <select
          disabled={!canEdit}
          className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500/50 disabled:opacity-50"
        >
          <option>{role}</option>
          {canEdit && (
            <>
              <option>Can view</option>
              <option>Can comment</option>
              <option>Can edit</option>
            </>
          )}
        </select>
        {canEdit && (
          <button className="p-1 hover:bg-white/10 rounded transition-colors">
            <Trash2 className="w-4 h-4 text-red-400" />
          </button>
        )}
      </div>
    </div>
  );
}
