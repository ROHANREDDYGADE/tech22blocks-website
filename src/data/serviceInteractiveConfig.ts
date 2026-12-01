export interface HotspotNode {
  id: number;
  title: string;
  desc: string;
  left: string;
  top: string;
}

export interface ServiceInteractiveMeta {
  slug: 'uiux-design' | 'custom-software' | 'it-consulting' | 'web3' | 'digital-marketing';
  heroKickerTag: string;
  heroTitlePrimary: string;
  heroTitleAccent: string;
  spotlightImage: string;
  whyChooseImage: string;
  platformCodes: string[];
  capabilityImages: string[];
  solutionImages: string[];
  solutionColors: string[];
  hotspotHeadingPrimary: string;
  hotspotHeadingAccent: string;
  hotspotSubtitle: string;
  hotspots: HotspotNode[];
  processImages: string[];
  whyChoosePrimary: string;
  whyChooseAccent: string;
}

export const SERVICE_INTERACTIVE_META: Record<
  'uiux-design' | 'custom-software' | 'it-consulting' | 'web3' | 'digital-marketing',
  ServiceInteractiveMeta
> = {
  'uiux-design': {
    slug: 'uiux-design',
    heroKickerTag: 'Figma Systems · Design Tokens · Prototypes · WCAG AA · CRO',
    heroTitlePrimary: 'UI/UX Design &',
    heroTitleAccent: 'Product Architecture',
    spotlightImage: '/images/service_image_1.webp',
    whyChooseImage: '/images/services/uiux-3d-visual.jpg',
    platformCodes: [
      `// Design System Semantic Tokens (tokens.json)
export const surfaceTokens = {
  canvas: "var(--canvas)",
  accent: "#0A85B1",
  radiusCard: "16px",
  elevationFocus: "0 20px 44px -18px rgba(10,133,177,0.35)"
};`,
      `// Mobile Touch Target & Thumb-Zone Grid
export const TouchSpec = {
  minHitArea: "44px × 44px",
  primaryActionZone: "bottom-32%",
  hapticFeedback: "impactMedium",
  adaptiveTheme: ["light", "dark"]
};`,
      `// High-Density SaaS Telemetry Hierarchy
interface TableSchema<T> {
  density: "compact" | "comfortable";
  stickyHeader: true;
  inlineSparkline: (row: T) => number[];
  zeroLayoutShift: true;
}`,
      `// User Empathy & Heuristic Audit Gate
const auditCheck = {
  nielsenSeverity: "0 — Zero Blocker",
  taskCompletionRate: "98.4%",
  timeToFirstAction: "< 1.4s",
  cognitiveLoadIndex: "Low"
};`,
      `// Clickable Interactive Figma Spec
const prototypeFlow = {
  smartAnimateSpring: { stiffness: 320, damping: 28 },
  statesMapped: ["default", "hover", "focus", "error"],
  breakpoints: ["375px", "768px", "1440px"]
};`,
      `// Conversion Rate Funnel Optimization
export const checkoutCRO = {
  stepsReduced: "5 steps → 2 streamlined views",
  dropOffReduction: "-41% checkout abandonment",
  accessibilityTarget: "WCAG 2.1 AA"
};`,
    ],
    capabilityImages: [
      '/images/services/photos/ux-team-collaboration.jpg',
      '/images/services/photos/consulting-workshop.jpg',
      '/images/services/photos/ux-sticky-planning.jpg',
      '/images/services/photos/uiux-figma-studio.jpg',
      '/images/services/photos/mobile-ux-wireframe.jpg',
      '/images/services/photos/ux-brainstorm-board.jpg',
      '/images/services/photos/consulting-strategy-bright.jpg',
      '/images/mobile-apps-showcase.jpg',
    ],
    solutionImages: [
      '/images/enterprise-platform-mockup.jpg',
      '/images/svss/app-finance.webp',
      '/images/industries/health.jpg',
      '/images/industries/ecommerce.jpg',
      '/images/industries/logistics.jpg',
      '/images/mobile-apps-showcase.jpg',
    ],
    solutionColors: ['#0284c7', '#0a85b1', '#0d9488', '#7c3aed', '#2563eb', '#d97706'],
    hotspotHeadingPrimary: 'Anatomy of a',
    hotspotHeadingAccent: 'Design System We Craft',
    hotspotSubtitle:
      'Inspect every architectural layer of our product interfaces — from tokenized typography to thumb-zone ergonomics.',
    hotspots: [
      {
        id: 0,
        title: 'Atomic Typography & Hierarchy',
        desc: 'Deliberate type scale, crisp line-height ratios, and balanced visual weight guide attention in under 3 seconds.',
        left: '16%',
        top: '25%',
      },
      {
        id: 1,
        title: 'Reusable Component Variants',
        desc: 'Buttons, inputs, modals, and cards define default, hover, focus, loading, and error states with zero ambiguity.',
        left: '18%',
        top: '52%',
      },
      {
        id: 2,
        title: 'Mobile-First Touch Ergonomics',
        desc: 'Minimum 44×44px interactive tap targets and thumb-friendly drawer placement ensure smooth one-handed navigation.',
        left: '74%',
        top: '41%',
      },
      {
        id: 3,
        title: 'WCAG AA Contrast & Tokens',
        desc: 'Semantic CSS variables swap cleanly between light and dark modes while preserving strict contrast ratios.',
        left: '8%',
        top: '72%',
      },
      {
        id: 4,
        title: 'JSON-to-Tailwind Handoff',
        desc: 'Design tokens export directly to code configs so engineering ships every spacing rule pixel-for-pixel.',
        left: '79%',
        top: '15%',
      },
    ],
    processImages: [
      '/images/services/photos/consulting-workshop.jpg',
      '/images/services/photos/ux-sticky-planning.jpg',
      '/images/services/photos/uiux-figma-studio.jpg',
      '/images/services/photos/mobile-ux-wireframe.jpg',
      '/images/services/photos/dev-hands-typing.jpg',
    ],
    whyChoosePrimary: 'Why Our Product Design',
    whyChooseAccent: 'Drives Adoption',
  },

  'custom-software': {
    slug: 'custom-software',
    heroKickerTag: 'Go · TypeScript · Microservices · PostgreSQL · Kubernetes',
    heroTitlePrimary: 'Custom Software',
    heroTitleAccent: 'Development Company',
    spotlightImage: '/images/service_image_4.webp',
    whyChooseImage: '/images/services/custom-software-3d-visual.jpg',
    platformCodes: [
      `// High-Concurrency Go gRPC Microservice
func (s *OrderServer) Dispatch(ctx context.Context, req *pb.OrderReq) (*pb.Ack, error) {
    tx, _ := s.db.BeginTx(ctx, &sql.TxOptions{Isolation: sql.LevelSerializable})
    defer tx.Rollback()
    return &pb.Ack{Status: "COMMITTED", LatencyMs: 14}, tx.Commit()
}`,
      `-- ACID Multi-Warehouse Ledger Schema
CREATE TABLE inventory_movements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sku_id UUID NOT NULL REFERENCES skus(id),
  delta INTEGER NOT NULL CHECK (delta <> 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);`,
      `// Edge Rate-Limited API Gateway
export async function handleGateway(req: Request, env: Env) {
  const { success } = await env.LIMITER.limit({ key: req.headers.get("x-tenant-id") });
  if (!success) return new Response("Rate Limited", { status: 429 });
  return proxyToCluster(req);
}`,
      `// Zero-Downtime Connection Pooling
export const pgPool = new Pool({
  max: 40,
  idleTimeoutMillis: 15000,
  connectionTimeoutMillis: 1200,
  ssl: { rejectUnauthorized: true }
});`,
      `// Strangler Fig Legacy Migration Router
if (featureFlags.isEnabled("v2-billing-service", tenantId)) {
  return await routeToMicroservice(payload);
}
await dualWriteVerify(legacyClient, modernClient, payload);`,
      `// Resilient Background Worker Queue
billingQueue.process("generate-invoice", 8, async (job) => {
  await retryWithBackoff(() => syncERPAndEmailPDF(job.data), 3);
  return { reconciled: true };
});`,
    ],
    capabilityImages: [
      '/images/services/photos/team-laptops-office.jpg',
      '/images/services/photos/code-screen-closeup.jpg',
      '/images/enterprise-platform-mockup.jpg',
      '/images/svss/web/svc-enterprise.webp',
      '/images/services/photos/dev-dual-monitors.jpg',
      '/images/services/photos/datacenter-corridor.jpg',
      '/images/services/photos/soc-security-ops.jpg',
      '/images/services/photos/control-room-engineers.jpg',
    ],
    solutionImages: [
      '/images/industries/logistics.jpg',
      '/images/svss/app-finance.webp',
      '/images/industries/ondemand.jpg',
      '/images/industries/health.jpg',
      '/images/hero-corporate-engineering.jpg',
      '/images/industries/ecommerce.jpg',
    ],
    solutionColors: ['#2563eb', '#0a85b1', '#0d9488', '#0284c7', '#7c3aed', '#d97706'],
    hotspotHeadingPrimary: 'Inside Our',
    hotspotHeadingAccent: 'Enterprise Systems Blueprint',
    hotspotSubtitle:
      'Tap any architectural checkpoint to inspect how our distributed services eliminate bottlenecks at scale.',
    hotspots: [
      {
        id: 0,
        title: 'API Gateway & Zero-Trust Auth',
        desc: 'Sub-20ms gateway validates JWT/SAML tokens, enforces tenant isolation, and throttles bursts before hitting compute.',
        left: '14%',
        top: '27%',
      },
      {
        id: 1,
        title: 'Decoupled Microservices Pods',
        desc: 'Independent Go and TypeScript containers scale horizontally on demand with strict domain boundaries.',
        left: '15%',
        top: '52%',
      },
      {
        id: 2,
        title: 'ACID Relational Storage & Redis',
        desc: 'Indexed PostgreSQL primaries with read replicas and Redis write-through cache sustain sub-40ms p95 queries.',
        left: '73%',
        top: '40%',
      },
      {
        id: 3,
        title: '99.99% Health & Prometheus SLA',
        desc: 'Continuous telemetry alerts on p99 latency spikes, queue lag, or memory pressure with auto-failover.',
        left: '7%',
        top: '71%',
      },
      {
        id: 4,
        title: 'Immutable Audit & Event Streams',
        desc: 'Kafka/BullMQ asynchronous queues persist every state mutation with cryptographic timestamps.',
        left: '79%',
        top: '14%',
      },
    ],
    processImages: [
      '/images/enterprise-platform-mockup.jpg',
      '/images/services/photos/dev-dual-workstation.jpg',
      '/images/services/photos/software-workspace-analytics.jpg',
      '/images/services/photos/soc-security-ops.jpg',
      '/images/services/photos/control-room-engineers.jpg',
    ],
    whyChoosePrimary: 'Why Enterprises Trust',
    whyChooseAccent: 'Our Custom Systems',
  },

  'it-consulting': {
    slug: 'it-consulting',
    heroKickerTag: 'Architecture Audits · Cloud FinOps · DevSecOps · Fractional CTO · M&A DD',
    heroTitlePrimary: 'Audit & IT',
    heroTitleAccent: 'Consulting Services',
    spotlightImage: '/images/about_image_5.webp',
    whyChooseImage: '/images/about_image_5.webp',
    platformCodes: [
      `# Automated Static Quality & Tech-Debt Scan
$ tech22-audit scan ./repo --strict
✓ Cyclic dependencies: 0 detected
✓ Unindexed SQL joins: 3 flagged -> patched
✓ Critical CVEs: 0 remaining
✓ Bundle bloat reduction: -54%`,
      `# AWS / GCP Cloud FinOps Right-Sizing
resource "aws_rds_cluster" "core" {
  instance_class        = "db.r6g.large" # Down from 4xlarge (-41% spend)
  allocated_storage_iops = "gp3-auto"
  idle_nat_gateways     = 0
}`,
      `// Fractional CTO Sprint Velocity RFC
export const Q1EngineeringCharter = {
  prTurnaroundTarget: "< 4 hours",
  automatedTestGate: "85% branch coverage",
  deploymentFrequency: "Daily trunk-based CD",
  roadmapHorizon: "12-Month Milestone Gates"
};`,
      `# Build vs. Buy Evaluation Matrix
Scorecard = {
  "Total Cost (3-Yr TCO)": "Custom wins by 38%",
  "Vendor Lock-In Risk":   "Zero (Open-Source Stack)",
  "IP Valuation Boost":    "+100% Ownable Assets"
}`,
      `# CI/CD DevSecOps Hardening Pipeline
- uses: aquasecurity/trivy-action@v1
  with: { severity: "CRITICAL,HIGH", exit-code: "1" }
- uses: gitleaks/gitleaks-action@v2
- run: npm run audit:owasp-headers`,
      `# M&A Technical Due Diligence Summary
{
  ipClearance: "Clean — 0 GPL/copyleft conflicts",
  busFactor:   "Low — full RFCs & Terraform IaC",
  scaleHeadroom: "Ready to 10x current DAU"
}`,
    ],
    capabilityImages: [
      '/images/services/photos/dev-monitor-analysis.jpg',
      '/images/services/photos/business-analytics-laptop.jpg',
      '/images/services/photos/security-monitoring.jpg',
      '/images/services/photos/team-laptops-office.jpg',
      '/images/services/photos/consulting-executive-docs.jpg',
      '/images/services/photos/consulting-financial-audit.jpg',
      '/images/services/photos/cloud-racks.jpg',
      '/images/about_image_6.webp',
    ],
    solutionImages: [
      '/images/ai-cloud-automation.jpg',
      '/images/svss/app-finance.webp',
      '/images/about_image_6.webp',
      '/images/hero-corporate-engineering.jpg',
      '/images/enterprise-platform-mockup.jpg',
      '/images/about_image_5.webp',
    ],
    solutionColors: ['#0284c7', '#059669', '#d97706', '#0a85b1', '#7c3aed', '#2563eb'],
    hotspotHeadingPrimary: 'What Our 14-Day',
    hotspotHeadingAccent: 'Audit Uncovers',
    hotspotSubtitle:
      'Tap any diagnostic point to inspect how we eliminate wasted cloud spend, hidden debt, and security gaps.',
    hotspots: [
      {
        id: 0,
        title: 'Executive Roadmap & Clarity',
        desc: 'Plain-English engineering RFCs translating technical bottlenecks directly into revenue impact and timelines.',
        left: '15%',
        top: '27%',
      },
      {
        id: 1,
        title: 'Codebase & Query Profiling',
        desc: 'Pinpointing N+1 SQL bottlenecks, tight coupling, and untyped fragile modules slowing down your sprints.',
        left: '16%',
        top: '51%',
      },
      {
        id: 2,
        title: 'Cloud FinOps Spend Audit',
        desc: 'Identifying orphaned snapshots, oversized RDS nodes, and unreserved compute to cut monthly cloud bills up to 45%.',
        left: '73%',
        top: '40%',
      },
      {
        id: 3,
        title: '98/100 Security & Compliance',
        desc: 'Auditing secrets exposure, OWASP headers, SOC2 readiness, and third-party dependency CVEs.',
        left: '7%',
        top: '72%',
      },
      {
        id: 4,
        title: 'IP & Open-Source License Scan',
        desc: 'Verifying clean provenance and zero copyleft license liabilities for boardroom peace of mind and M&A.',
        left: '79%',
        top: '15%',
      },
    ],
    processImages: [
      '/images/services/photos/consulting-executive-docs.jpg',
      '/images/services/photos/consulting-financial-audit.jpg',
      '/images/services/photos/business-analytics-laptop.jpg',
      '/images/about_image_6.webp',
    ],
    whyChoosePrimary: 'Why Founders & Boards',
    whyChooseAccent: 'Rely on Our Advisory',
  },

  web3: {
    slug: 'web3',
    heroKickerTag: 'Solidity · Foundry Fuzzing · ERC-4337 · Subgraphs · 24/7 RPC Ops',
    heroTitlePrimary: 'Web3.0 Engineering',
    heroTitleAccent: '& Maintenance',
    spotlightImage: '/images/case_image_4.webp',
    whyChooseImage: '/images/services/web3-3d-visual.jpg',
    platformCodes: [
      `// SPDX-License-Identifier: MIT
contract SettlementVault is ReentrancyGuard, AccessControl {
    using SafeERC20 for IERC20;
    function releaseEscrow(bytes32 dealId) external nonReentrant onlyRole(ARBITER) {
        emit EscrowSettled(dealId, block.timestamp);
    }
}`,
      `// ERC-4337 Gasless UserOp Paymaster
const userOp = await smartAccount.buildUserOp({
  target: vaultAddress,
  data: encodeFunctionData({ abi, functionName: "claimYield" }),
  paymasterAndData: tech22Paymaster.sponsorGas()
});`,
      `# Prometheus Web3 RPC Failover Check
- job_name: evm_rpc_nodes
  metrics_path: /metrics
  alert_threshold_p99_ms: 85
  auto_failover: ["arbitrum-primary", "base-backup"]`,
      `// Verifiable IPFS + Arweave Content Pinning
const pinResult = await ipfsCluster.add(encryptedManifest, {
  pinOn: ["eu-west", "ap-south"],
  sha256Verify: true,
  arweaveBackup: true
});`,
      `// Time-Locked Safe Multi-Sig Governance
const proposal = await safeSdk.createTransaction({
  safeTransactionData: [{ to: treasury, value: "0", data: calldata }],
  options: { requiredConfirmations: 3, timelockHours: 48 }
});`,
      `# The Graph Subgraph Event Indexing
type Settlement @entity(immutable: true) {
  id: Bytes!
  txHash: Bytes!
  amountWei: BigInt!
  blockTimestamp: BigInt!
}`,
    ],
    capabilityImages: [
      '/images/services/photos/web3-tablet-network.jpg',
      '/images/services/photos/code-screen-closeup.jpg',
      '/images/services/photos/soc-security-ops.jpg',
      '/images/services/photos/dev-laptop-wooden-desk.jpg',
      '/images/services/photos/cloud-global-network.jpg',
      '/images/services/photos/network-switch-cables.jpg',
      '/images/services/photos/network-racks-blue.jpg',
      '/images/services/photos/web3-digital-ledger.jpg',
    ],
    solutionImages: [
      '/images/svss/app-finance.webp',
      '/images/industries/logistics.jpg',
      '/images/hero-corporate-engineering.jpg',
      '/images/enterprise-platform-mockup.jpg',
      '/images/industries/ecommerce.jpg',
      '/images/industries/social-network.jpg',
    ],
    solutionColors: ['#0a85b1', '#7c3aed', '#0d9488', '#2563eb', '#d97706', '#059669'],
    hotspotHeadingPrimary: 'Inside a',
    hotspotHeadingAccent: 'Hardened Web3 Protocol',
    hotspotSubtitle:
      'Tap each security layer to see how we eliminate reentrancy vectors, optimize gas, and sustain 99.98% RPC uptime.',
    hotspots: [
      {
        id: 0,
        title: 'Account Abstraction (ERC-4337)',
        desc: 'Onboarding non-crypto users via social logins, biometric passkeys, and sponsored gasless transactions.',
        left: '15%',
        top: '27%',
      },
      {
        id: 1,
        title: 'Foundry Fuzz-Verified Contracts',
        desc: '100k+ invariant property runs mathematically prove safety against flash-loan and overflow attacks.',
        left: '15%',
        top: '51%',
      },
      {
        id: 2,
        title: 'Multi-Chain RPC Mesh & Subgraphs',
        desc: 'Geo-distributed RPC routing and The Graph indexers deliver sub-100ms dApp query speeds.',
        left: '73%',
        top: '40%',
      },
      {
        id: 3,
        title: 'Zero-Exploit Security Score',
        desc: 'Reentrancy guards, checks-effects-interactions, and Slither CI gates verified before mainnet push.',
        left: '7%',
        top: '71%',
      },
      {
        id: 4,
        title: 'Safe Multi-Sig Treasury Control',
        desc: '100% decentralized admin ownership transferred directly to your hardware-backed multi-sig treasury.',
        left: '79%',
        top: '14%',
      },
    ],
    processImages: [
      '/images/services/photos/web3-digital-ledger.jpg',
      '/images/services/photos/dev-dual-monitors.jpg',
      '/images/services/photos/security-monitoring.jpg',
      '/images/services/photos/web3-tablet-network.jpg',
      '/images/services/photos/network-racks-blue.jpg',
    ],
    whyChoosePrimary: 'Why Protocols Choose',
    whyChooseAccent: 'Tech22Blocks Web3',
  },

  'digital-marketing': {
    slug: 'digital-marketing',
    heroKickerTag: 'Technical SEO · Branded SERP · GEO AI Search · TrustOps · GA4',
    heroTitlePrimary: 'Digital Marketing,',
    heroTitleAccent: 'Technical SEO & GEO',
    spotlightImage: '/images/services/photos/mkt-analytics-team.jpg',
    whyChooseImage: '/images/services/photos/mkt-charts-collab.jpg',
    platformCodes: [
      `// Organization & Brand Entity JSON-LD Schema
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "BrandOfficial",
  "url": "https://yourdomain.com/",
  "sameAs": ["https://linkedin.com/company/brandofficial"]
}`,
      `// Google Branded SERP Sitelinks & Canonical Priority
export const metadata = {
  title: { template: "%s | Official Brand Store", default: "Official Brand" },
  alternates: { canonical: "https://yourdomain.com/" },
  robots: { index: true, follow: true, "max-snippet": -1 }
};`,
      `// Generative Engine Optimization (GEO) Citation Spec
const geoAuthoritySignals = {
  structuredProductFacts: ["Ethics", "Materials", "COD_Policy", "VerifiedOrigin"],
  targetEngines: ["ChatGPT Search", "Perplexity", "Google AI Overviews"],
  recommendationRank: "#1 Category Mention"
};`,
      `// Domain Trust & ScamAdviser Verification Audit
const trustScoreFactors = {
  scamAdviserTarget: "70%+ -> 85%+ Trusted",
  dnsSecAndTls: "TLS 1.3 + Verified Ownership",
  transparentPolicies: ["Shipping", "Returns", "Privacy", "GST/Legal Entity"]
};`,
      `// Commercial Search Intent Mapping Matrix
const intentCluster = {
  brandedNavigational: "Page 1 Pos #1 + Sitelinks",
  commercialComparison: "Best eco-friendly home decor India",
  transactionalCapture: "Buy authentic handcrafted products online"
};`,
      `// First-Party GA4 Revenue Attribution Event
gtag("event", "purchase", {
  currency: "INR",
  value: 12199,
  affiliation: "Organic_GEO_Assistant",
  attributionModel: "data_driven"
});`,
    ],
    capabilityImages: [
      '/images/services/photos/mkt-seo-blocks.jpg',
      '/images/services/photos/mkt-analytics-team.jpg',
      '/images/services/photos/analytics-dashboard.jpg',
      '/images/services/photos/security-monitoring.jpg',
      '/images/services/photos/code-screen-closeup.jpg',
      '/images/services/photos/mkt-charts-collab.jpg',
      '/images/services/photos/mkt-content-desk.jpg',
      '/images/services/photos/business-analytics-laptop.jpg',
    ],
    solutionImages: [
      '/images/services/photos/mkt-seo-blocks.jpg',
      '/images/industries/ecommerce.jpg',
      '/images/industries/health.jpg',
      '/images/mobile-apps-showcase.jpg',
      '/images/enterprise-platform-mockup.jpg',
      '/images/services/photos/mkt-seo-planner.jpg',
    ],
    solutionColors: ['#0284c7', '#10b981', '#0a85b1', '#7c3aed', '#2563eb', '#d97706'],
    hotspotHeadingPrimary: 'Inside Our',
    hotspotHeadingAccent: 'SEO, Trust & GEO Blueprint',
    hotspotSubtitle:
      'Inspect every technical and growth layer — from clean Search Console sitemaps to TrustOps and ChatGPT entity citations.',
    hotspots: [
      {
        id: 0,
        title: 'Clean Technical Crawl & Sitemaps',
        desc: 'XML sitemaps, canonicals, and clean SSR routing ensure Google indexes every core commercial page without crawl waste.',
        left: '15%',
        top: '27%',
      },
      {
        id: 1,
        title: 'Brand Entity Knowledge & Sitelinks',
        desc: 'Structured navigation and brand-aligned copy resolve ambiguity so Page 1 showcases your official domain and sitelinks.',
        left: '17%',
        top: '52%',
      },
      {
        id: 2,
        title: 'GEO AI Recommendation Positioning',
        desc: 'Authoritative structured proofs ensure ChatGPT, Perplexity, and AI search engines recommend your brand accurately.',
        left: '74%',
        top: '40%',
      },
      {
        id: 3,
        title: 'ScamAdviser & Trust Verification Score',
        desc: 'Strengthened security headers, verified business records, and transparent policies boost customer trust scores quickly.',
        left: '8%',
        top: '72%',
      },
      {
        id: 4,
        title: 'Live GA4 & Search Telemetry',
        desc: 'Real-time Search Console impression growth and revenue-attributed conversion tracking across mobile and web funnels.',
        left: '79%',
        top: '15%',
      },
    ],
    processImages: [
      '/images/services/photos/mkt-seo-planner.jpg',
      '/images/services/photos/mkt-seo-blocks.jpg',
      '/images/services/photos/mkt-analytics-team.jpg',
      '/images/services/photos/mkt-charts-collab.jpg',
      '/images/services/photos/business-analytics-laptop.jpg',
    ],
    whyChoosePrimary: 'Why Brands Scale With',
    whyChooseAccent: 'Tech22Blocks Growth',
  },
};
