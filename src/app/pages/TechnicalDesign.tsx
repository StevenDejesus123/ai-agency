import { Link } from 'react-router';
import { Code, Database, Cloud, Shield, Zap, ArrowRight, Server, Workflow } from 'lucide-react';

export function TechnicalDesign() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Technical Design</h1>
          <p className="text-muted-foreground">System Architecture & Implementation Specification</p>
        </div>
        <Link
          to="/drawing-review/1"
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
        >
          Continue to Reviews
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Solution Architecture
            </h2>
            <div className="p-6 rounded-xl bg-white/5 border border-white/10">
              <div className="space-y-6">
                <ArchitectureLayer
                  name="Presentation Layer"
                  components={['Web Dashboard', 'Mobile App (iOS/Android)', 'Shop Floor Display Terminals']}
                  icon={Code}
                />
                <ArchitectureLayer
                  name="Application Layer"
                  components={['Quality Monitoring Service', 'Drawing Sync Service', 'Alert Engine', 'Analytics Engine', 'Workflow Orchestrator']}
                  icon={Workflow}
                />
                <ArchitectureLayer
                  name="Integration Layer"
                  components={['MES Connector (Siemens Opcenter)', 'ERP Connector (SAP S/4HANA)', 'Email/SMS Gateway', 'Document Management API']}
                  icon={Zap}
                />
                <ArchitectureLayer
                  name="Data Layer"
                  components={['Time-Series Database (InfluxDB)', 'Relational Database (PostgreSQL)', 'Document Store (S3)', 'Cache (Redis)']}
                  icon={Database}
                />
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Component Inventory</h2>
            <div className="space-y-3">
              <ComponentCard
                name="Quality Monitoring Service"
                description="Real-time monitoring of production quality metrics with automated threshold detection"
                tech="Node.js + Express, WebSocket for real-time updates"
                dependencies={['MES Connector', 'Alert Engine', 'Time-Series DB']}
              />
              <ComponentCard
                name="Drawing Sync Service"
                description="Automated synchronization of engineering drawing revisions to shop floor systems"
                tech="Python + FastAPI, scheduled jobs + event-driven updates"
                dependencies={['Document Store', 'MES Connector', 'Notification Service']}
              />
              <ComponentCard
                name="Analytics Engine"
                description="Pattern detection, root cause analysis, and predictive analytics for quality trends"
                tech="Python + scikit-learn, Apache Spark for batch processing"
                dependencies={['Time-Series DB', 'Relational DB', 'Historical Data Warehouse']}
              />
              <ComponentCard
                name="Alert Engine"
                description="Multi-channel notification system with escalation workflows and acknowledgment tracking"
                tech="Node.js + Bull queue, Twilio (SMS), SendGrid (Email)"
                dependencies={['Workflow Orchestrator', 'User Directory', 'Audit Log']}
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">API & Integration Points</h2>
            <div className="space-y-3">
              <IntegrationCard
                system="Siemens Opcenter MES v2021.2"
                method="REST API + OPC UA"
                dataFlow="Bidirectional"
                frequency="Real-time (sub-second)"
                dataTypes={['Production counts', 'Quality measurements', 'Machine status', 'Downtime events']}
              />
              <IntegrationCard
                system="SAP S/4HANA ERP"
                method="REST API (OData v4)"
                dataFlow="Read + Write"
                frequency="Every 5 minutes"
                dataTypes={['Work orders', 'Material master', 'BOM data', 'Maintenance records']}
              />
              <IntegrationCard
                system="Document Management System"
                method="WebDAV + REST API"
                dataFlow="Read-only"
                frequency="On-demand + scheduled sync"
                dataTypes={['Engineering drawings (PDF/DWG)', 'Revision metadata', 'Approval status']}
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Data Model</h2>
            <div className="space-y-4">
              <DataEntityCard
                entity="ProductionEvent"
                fields={['event_id (UUID)', 'timestamp (DateTime)', 'line_id (String)', 'shift_id (String)', 'unit_count (Integer)', 'quality_score (Float)', 'operator_id (String)']}
              />
              <DataEntityCard
                entity="QualityAlert"
                fields={['alert_id (UUID)', 'created_at (DateTime)', 'severity (Enum)', 'metric_type (String)', 'threshold_value (Float)', 'actual_value (Float)', 'status (Enum)', 'assigned_to (String)']}
              />
              <DataEntityCard
                entity="DrawingRevision"
                fields={['drawing_id (String)', 'revision (String)', 'effective_date (DateTime)', 'component_number (String)', 'file_path (String)', 'approved_by (String)', 'distribution_status (Enum)']}
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Security & Non-Functional Requirements</h2>
            <div className="grid grid-cols-2 gap-4">
              <NFRCard
                category="Authentication"
                requirements={['SSO via Active Directory', 'Multi-factor authentication for admin', 'Session timeout: 4 hours']}
                icon={Shield}
              />
              <NFRCard
                category="Authorization"
                requirements={['Role-based access control (RBAC)', '5 roles: Admin, Manager, Engineer, Operator, Viewer', 'Attribute-based policies for sensitive data']}
                icon={Shield}
              />
              <NFRCard
                category="Performance"
                requirements={['API response time: <200ms (p95)', 'Dashboard load time: <2s', 'Real-time data lag: <5 seconds']}
                icon={Zap}
              />
              <NFRCard
                category="Availability"
                requirements={['99.5% uptime SLA', 'Scheduled maintenance: Sunday 2-4 AM', 'Automated failover for critical services']}
                icon={Server}
              />
              <NFRCard
                category="Data Retention"
                requirements={['Production data: 5 years', 'Audit logs: 7 years', 'Drawing revisions: Permanent']}
                icon={Database}
              />
              <NFRCard
                category="Compliance"
                requirements={['ISO 9001 quality traceability', 'SOC 2 Type II controls', 'GDPR data protection (EU operations)']}
                icon={Shield}
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Deployment Architecture</h2>
            <div className="space-y-3">
              <DeploymentCard
                environment="Production"
                infrastructure="AWS us-east-1"
                components={['ECS Fargate (containerized services)', 'RDS PostgreSQL (Multi-AZ)', 'ElastiCache Redis', 'S3 + CloudFront CDN', 'Application Load Balancer']}
                status="planned"
              />
              <DeploymentCard
                environment="Staging/UAT"
                infrastructure="AWS us-east-1"
                components={['ECS Fargate (reduced capacity)', 'RDS PostgreSQL (Single-AZ)', 'ElastiCache Redis (single node)']}
                status="planned"
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Implementation Phases</h2>
            <div className="space-y-3">
              <PhaseTimeline
                phase="Phase 1: Core Platform"
                weeks="1-6"
                tasks={['Deploy infrastructure', 'MES integration', 'Quality monitoring service', 'Basic alerting', 'Web dashboard v1']}
              />
              <PhaseTimeline
                phase="Phase 2: Drawing Automation"
                weeks="7-12"
                tasks={['Drawing sync service', 'Document management integration', 'Mobile app (iOS/Android)', 'Advanced analytics']}
              />
              <PhaseTimeline
                phase="Phase 3: Advanced Features"
                weeks="13-18"
                tasks={['Predictive analytics', 'AI-powered recommendations', 'Supplier portal integration', 'Executive dashboards']}
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Design Completeness</h3>
            <div className="space-y-3">
              <CompletenessItem label="Architecture" value={96} />
              <CompletenessItem label="Component Spec" value={92} />
              <CompletenessItem label="Integration Details" value={89} />
              <CompletenessItem label="Security Design" value={94} />
              <CompletenessItem label="Data Model" value={91} />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Technology Stack</h3>
            <div className="space-y-2">
              <TechStackItem category="Frontend" tech="React + TypeScript, Tailwind CSS" />
              <TechStackItem category="Backend" tech="Node.js, Python, FastAPI" />
              <TechStackItem category="Database" tech="PostgreSQL, InfluxDB, Redis" />
              <TechStackItem category="Cloud" tech="AWS (ECS, RDS, S3, CloudFront)" />
              <TechStackItem category="DevOps" tech="Docker, Terraform, GitHub Actions" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Dependencies & Risks</h3>
            <div className="space-y-2">
              <DependencyItem text="MES API access credentials" status="pending" />
              <DependencyItem text="SAP ERP integration approval" status="approved" />
              <DependencyItem text="Network firewall rules" status="in-progress" />
              <DependencyItem text="AWS account provisioning" status="completed" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Traceability</h3>
            <div className="space-y-3">
              <TraceabilityLink
                from="REQ-001"
                to="Quality Monitoring Service"
                status="mapped"
              />
              <TraceabilityLink
                from="REQ-002"
                to="Drawing Sync Service"
                status="mapped"
              />
              <TraceabilityLink
                from="REQ-003"
                to="MES/ERP Integration Layer"
                status="mapped"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArchitectureLayer({ name, components, icon: Icon }: any) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <Icon className="w-5 h-5 text-cyan-400" />
        <h3 className="text-sm font-semibold">{name}</h3>
      </div>
      <div className="flex flex-wrap gap-2 ml-8">
        {components.map((comp: string) => (
          <span key={comp} className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs">
            {comp}
          </span>
        ))}
      </div>
    </div>
  );
}

function ComponentCard({ name, description, tech, dependencies }: any) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-all">
      <h4 className="text-sm font-semibold mb-2">{name}</h4>
      <p className="text-sm text-muted-foreground mb-3">{description}</p>
      <div className="space-y-2">
        <div className="flex items-start gap-2">
          <span className="text-xs text-purple-400 font-medium">Tech:</span>
          <span className="text-xs text-muted-foreground">{tech}</span>
        </div>
        <div className="flex items-start gap-2">
          <span className="text-xs text-purple-400 font-medium">Deps:</span>
          <span className="text-xs text-muted-foreground">{dependencies.join(', ')}</span>
        </div>
      </div>
    </div>
  );
}

function IntegrationCard({ system, method, dataFlow, frequency, dataTypes }: any) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
      <h4 className="text-sm font-semibold mb-3">{system}</h4>
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Method</p>
          <p className="text-xs font-medium">{method}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Data Flow</p>
          <p className="text-xs font-medium">{dataFlow}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Frequency</p>
          <p className="text-xs font-medium">{frequency}</p>
        </div>
      </div>
      <div>
        <p className="text-xs text-muted-foreground mb-2">Data Types</p>
        <div className="flex flex-wrap gap-1">
          {dataTypes.map((type: string) => (
            <span key={type} className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs">
              {type}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function DataEntityCard({ entity, fields }: any) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
      <h4 className="text-sm font-semibold mb-3 font-mono text-cyan-400">{entity}</h4>
      <div className="space-y-1">
        {fields.map((field: string) => (
          <div key={field} className="text-xs font-mono text-muted-foreground pl-4">
            • {field}
          </div>
        ))}
      </div>
    </div>
  );
}

function NFRCard({ category, requirements, icon: Icon }: any) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-4 h-4 text-purple-400" />
        <h4 className="text-sm font-semibold">{category}</h4>
      </div>
      <div className="space-y-1">
        {requirements.map((req: string, i: number) => (
          <div key={i} className="flex items-start gap-2">
            <div className="w-1 h-1 rounded-full bg-purple-400 mt-2 flex-shrink-0"></div>
            <p className="text-xs text-muted-foreground">{req}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DeploymentCard({ environment, infrastructure, components, status }: any) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-semibold">{environment}</h4>
        <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs">
          {status}
        </span>
      </div>
      <p className="text-xs text-muted-foreground mb-3">{infrastructure}</p>
      <div className="space-y-1">
        {components.map((comp: string) => (
          <div key={comp} className="flex items-start gap-2">
            <div className="w-1 h-1 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></div>
            <p className="text-xs text-muted-foreground">{comp}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PhaseTimeline({ phase, weeks, tasks }: any) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-semibold">{phase}</h4>
        <span className="text-xs text-muted-foreground">{weeks}</span>
      </div>
      <div className="space-y-1">
        {tasks.map((task: string) => (
          <div key={task} className="flex items-start gap-2">
            <div className="w-1 h-1 rounded-full bg-purple-400 mt-2 flex-shrink-0"></div>
            <p className="text-xs text-muted-foreground">{task}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CompletenessItem({ label, value }: any) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="text-sm font-bold text-cyan-400">{value}%</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
}

function TechStackItem({ category, tech }: any) {
  return (
    <div className="p-2 rounded-lg bg-white/5">
      <p className="text-xs text-muted-foreground mb-1">{category}</p>
      <p className="text-xs font-medium">{tech}</p>
    </div>
  );
}

function DependencyItem({ text, status }: any) {
  const statusConfig = {
    completed: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400' },
    'in-progress': { bg: 'bg-cyan-500/10', border: 'border-cyan-500/30', text: 'text-cyan-400' },
    pending: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400' },
    approved: { bg: 'bg-purple-500/10', border: 'border-purple-500/30', text: 'text-purple-400' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];

  return (
    <div className={`p-2 rounded-lg ${config.bg} border ${config.border}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{text}</span>
        <span className={`text-xs ${config.text}`}>{status}</span>
      </div>
    </div>
  );
}

function TraceabilityLink({ from, to, status }: any) {
  return (
    <div className="p-2 rounded-lg bg-white/5 border border-white/10">
      <div className="flex items-center gap-2 text-xs">
        <span className="font-mono text-purple-400">{from}</span>
        <span className="text-muted-foreground">→</span>
        <span className="text-muted-foreground flex-1">{to}</span>
        <span className="text-emerald-400">✓</span>
      </div>
    </div>
  );
}
