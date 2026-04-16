import { Link } from 'react-router';
import { DollarSign, TrendingUp, TrendingDown, BarChart3, PieChart, ArrowRight } from 'lucide-react';

export function FinancialReview() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Financial & Operational Review</h1>
          <p className="text-muted-foreground">Cost-Benefit Analysis & Investment Justification</p>
        </div>
        <Link
          to="/consistency-check/1"
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
        >
          Continue to Review
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <MetricCard
          icon={DollarSign}
          label="Total Investment"
          value="$204K"
          trend="+0%"
          subtitle="Year 1 (all phases)"
          color="cyan"
        />
        <MetricCard
          icon={TrendingUp}
          label="Annual Benefit"
          value="$955K"
          trend="+78%"
          subtitle="Projected savings"
          color="emerald"
        />
        <MetricCard
          icon={BarChart3}
          label="Net ROI"
          value="320%"
          trend="+320%"
          subtitle="Year 1 return"
          color="purple"
        />
        <MetricCard
          icon={TrendingDown}
          label="Payback Period"
          value="3.2 mo"
          trend="-65%"
          subtitle="Breakeven timeline"
          color="amber"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Investment Breakdown</h2>
            <div className="space-y-4">
              <InvestmentItem
                category="Phase 1: Core Platform"
                amount="$80,000"
                breakdown={[
                  { label: 'Software licenses & infrastructure', value: '$35,000' },
                  { label: 'MES integration development', value: '$25,000' },
                  { label: 'Quality monitoring hardware/sensors', value: '$12,000' },
                  { label: 'Implementation & testing', value: '$8,000' },
                ]}
              />
              <InvestmentItem
                category="Phase 2: Drawing Automation"
                amount="$60,000"
                breakdown={[
                  { label: 'Drawing sync system development', value: '$28,000' },
                  { label: 'Mobile app development', value: '$18,000' },
                  { label: 'Analytics module', value: '$10,000' },
                  { label: 'Training & change management', value: '$4,000' },
                ]}
              />
              <InvestmentItem
                category="Phase 3: Advanced Features"
                amount="$40,000"
                breakdown={[
                  { label: 'AI/ML predictive analytics', value: '$20,000' },
                  { label: 'Supplier portal integration', value: '$12,000' },
                  { label: 'Executive reporting dashboards', value: '$8,000' },
                ]}
              />
              <InvestmentItem
                category="Annual Support & Licensing"
                amount="$24,000"
                breakdown={[
                  { label: 'Cloud infrastructure (AWS)', value: '$12,000' },
                  { label: 'Software licenses & support', value: '$8,000' },
                  { label: 'Ongoing maintenance', value: '$4,000' },
                ]}
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Annual Benefits & Savings</h2>
            <div className="space-y-4">
              <BenefitItem
                category="Reduced Scrap Waste"
                amount="$420,000"
                calculation="(4.8% - 2.0%) × 480 units/shift × 3 shifts × 250 days × $125/unit"
                impact="58% reduction in material waste"
              />
              <BenefitItem
                category="Increased Throughput"
                amount="$280,000"
                calculation="60 additional units/shift × 3 shifts × 250 days × $62/unit contribution margin"
                impact="13% increase in production capacity"
              />
              <BenefitItem
                category="Reduced Downtime"
                amount="$180,000"
                calculation="2 hours/shift recovered × 3 shifts × 250 days × $240/hour opportunity cost"
                impact="85% reduction in unplanned stops"
              />
              <BenefitItem
                category="Labor Efficiency Gains"
                amount="$75,000"
                calculation="1.5 FTE equivalent in manual tracking/coordination × $50K/year"
                impact="Automation of manual processes"
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Scenario Comparison</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left p-3 text-muted-foreground font-medium">Metric</th>
                    <th className="text-left p-3 text-muted-foreground font-medium">Current State</th>
                    <th className="text-left p-3 text-muted-foreground font-medium">Conservative</th>
                    <th className="text-left p-3 text-muted-foreground font-medium">Expected</th>
                    <th className="text-left p-3 text-muted-foreground font-medium">Optimistic</th>
                  </tr>
                </thead>
                <tbody>
                  <ScenarioRow metric="Scrap Rate" current="4.8%" conservative="3.5%" expected="2.0%" optimistic="1.5%" />
                  <ScenarioRow metric="Downtime (hrs/shift)" current="2.5" conservative="1.2" expected="0.5" optimistic="0.3" />
                  <ScenarioRow metric="Throughput (units/shift)" current="440" conservative="460" expected="480" optimistic="495" />
                  <ScenarioRow metric="Annual Savings" current="$0" conservative="$540K" expected="$955K" optimistic="$1.2M" />
                  <ScenarioRow metric="ROI Year 1" current="—" conservative="165%" expected="320%" optimistic="488%" />
                  <ScenarioRow metric="Payback (months)" current="—" conservative="5.4" expected="3.2" optimistic="2.4" />
                </tbody>
              </table>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Financial Risks & Sensitivities</h2>
            <div className="space-y-3">
              <RiskItem
                risk="Implementation Delays"
                probability="Medium"
                impact="$45K"
                mitigation="Phased rollout with early wins in Phase 1"
              />
              <RiskItem
                risk="Lower Than Expected Adoption"
                probability="Low"
                impact="$120K"
                mitigation="Comprehensive training program and change management"
              />
              <RiskItem
                risk="Integration Complexity"
                probability="Medium"
                impact="$30K"
                mitigation="Pre-qualified vendors and technical proof-of-concept"
              />
              <RiskItem
                risk="Vendor Licensing Increases"
                probability="Low"
                impact="$12K/year"
                mitigation="Multi-year contracts and contingency budget"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Approval Threshold</h3>
            <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 mb-4">
              <p className="text-sm text-muted-foreground mb-2">Total CAPEX</p>
              <p className="text-3xl font-bold text-cyan-400 mb-1">$180K</p>
              <p className="text-xs text-muted-foreground">Within $500K executive limit</p>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Approval Required</span>
                <span className="font-medium text-purple-400">VP Level</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Authorized By</span>
                <span className="font-medium">Tom Anderson</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                <span className="font-medium text-emerald-400">Pre-Approved</span>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Cost Distribution</h3>
            <div className="aspect-square mb-4 rounded-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 flex items-center justify-center">
              <PieChart className="w-16 h-16 text-muted-foreground/30" />
            </div>
            <div className="space-y-2">
              <CostDistItem label="Software & Licenses" percentage={42} color="cyan" />
              <CostDistItem label="Development & Integration" percentage={35} color="purple" />
              <CostDistItem label="Hardware & Infrastructure" percentage={15} color="emerald" />
              <CostDistItem label="Training & Support" percentage={8} color="amber" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Budget Tracking</h3>
            <div className="space-y-3">
              <BudgetItem phase="Phase 1" allocated="$80K" spent="$0" status="planned" />
              <BudgetItem phase="Phase 2" allocated="$60K" spent="$0" status="planned" />
              <BudgetItem phase="Phase 3" allocated="$40K" spent="$0" status="planned" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Key Assumptions</h3>
            <div className="space-y-2 text-xs text-muted-foreground">
              <AssumptionItem text="Production volume remains at 480 units/shift target" />
              <AssumptionItem text="Material costs stable at $125/unit" />
              <AssumptionItem text="All 3 shifts operational 250 days/year" />
              <AssumptionItem text="Implementation timeline per plan" />
              <AssumptionItem text="No major process changes during rollout" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Business Case Summary</h3>
            <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Recommendation</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
                  Approved
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Strong financial justification with 320% ROI and 3.2-month payback. Conservative scenarios still exceed hurdle rate.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, trend, subtitle, color }: any) {
  const colors = {
    cyan: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/30',
    emerald: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30',
    purple: 'from-purple-500/20 to-purple-500/5 border-purple-500/30',
    amber: 'from-amber-500/20 to-amber-500/5 border-amber-500/30',
  };

  const textColors = {
    cyan: 'text-cyan-400',
    emerald: 'text-emerald-400',
    purple: 'text-purple-400',
    amber: 'text-amber-400',
  };

  return (
    <div className={`glass-card rounded-2xl p-6 border bg-gradient-to-br ${colors[color as keyof typeof colors]}`}>
      <Icon className={`w-8 h-8 mb-4 ${textColors[color as keyof typeof textColors]}`} />
      <p className="text-2xl font-bold mb-1">{value}</p>
      <p className="text-sm mb-2">{label}</p>
      <p className="text-xs text-muted-foreground">{subtitle}</p>
    </div>
  );
}

function InvestmentItem({ category, amount, breakdown }: any) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-semibold">{category}</h4>
        <span className="text-lg font-bold text-red-400">{amount}</span>
      </div>
      <div className="space-y-1 ml-4">
        {breakdown.map((item: any, i: number) => (
          <div key={i} className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">{item.label}</span>
            <span className="text-muted-foreground">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BenefitItem({ category, amount, calculation, impact }: any) {
  return (
    <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-semibold">{category}</h4>
        <span className="text-lg font-bold text-emerald-400">{amount}</span>
      </div>
      <p className="text-xs text-muted-foreground mb-2 italic">{calculation}</p>
      <p className="text-xs text-cyan-400">Impact: {impact}</p>
    </div>
  );
}

function ScenarioRow({ metric, current, conservative, expected, optimistic }: any) {
  return (
    <tr className="border-b border-white/10">
      <td className="p-3 font-medium">{metric}</td>
      <td className="p-3 text-red-400">{current}</td>
      <td className="p-3 text-amber-400">{conservative}</td>
      <td className="p-3 text-cyan-400 font-semibold">{expected}</td>
      <td className="p-3 text-emerald-400">{optimistic}</td>
    </tr>
  );
}

function RiskItem({ risk, probability, impact, mitigation }: any) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-semibold">{risk}</h4>
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs">
            {probability}
          </span>
          <span className="text-xs text-red-400 font-semibold">{impact}</span>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">Mitigation: {mitigation}</p>
    </div>
  );
}

function CostDistItem({ label, percentage, color }: any) {
  const colors = {
    cyan: 'from-cyan-500 to-cyan-600',
    purple: 'from-purple-500 to-purple-600',
    emerald: 'from-emerald-500 to-emerald-600',
    amber: 'from-amber-500 to-amber-600',
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-xs font-medium">{percentage}%</span>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${colors[color as keyof typeof colors]}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}

function BudgetItem({ phase, allocated, spent, status }: any) {
  return (
    <div className="p-3 rounded-lg bg-white/5 border border-white/10">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">{phase}</span>
        <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs">
          {status}
        </span>
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Allocated: {allocated}</span>
        <span>Spent: {spent}</span>
      </div>
    </div>
  );
}

function AssumptionItem({ text }: any) {
  return (
    <div className="flex items-start gap-2">
      <div className="w-1 h-1 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></div>
      <p>{text}</p>
    </div>
  );
}
