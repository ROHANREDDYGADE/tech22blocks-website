'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  CheckCircle2,
  ChevronDown,
  Cpu,
  ExternalLink,
  Globe,
  Lock,
  Phone,
  PhoneCall,
  Play,
  Server,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { COMPANY } from '@/data/company';
import { getAssetUrl } from '@/utils/assets';
import { StarWatermark } from '@/components/StarEmblem';
import { StaggeredText } from '@/components/design-system/KineticTypography';
import FinalCTA from '@/components/FinalCTA';

const VOISAGE_URL = 'https://voisage.in/';

const WAVE_HEIGHTS = [
  10, 40, 24, 30, 32, 15, 24, 11, 10, 13, 16, 26, 10, 36, 24, 34, 39, 19, 42, 17, 33, 25, 19, 21,
  10, 11, 13, 20, 27, 17, 38, 17, 40, 33, 28, 41, 11,
];

interface ScenarioTranscript {
  id: string;
  label: string;
  title: string;
  caller: string;
  reason: string;
  nextStep: string;
  duration: string;
  dialogues: { speaker: 'Assistant' | 'Caller'; name: string; line: string }[];
}

const DEMO_SCENARIOS: ScenarioTranscript[] = [
  {
    id: 'delivery',
    label: 'Delivery call',
    title: 'Arun called about a delivery.',
    caller: 'Arun',
    reason: 'A delivery for Aarav',
    nextStep: 'Asked whether Aarav can join',
    duration: '0:13',
    dialogues: [
      {
        speaker: 'Assistant',
        name: 'Assistant',
        line: "Hi, I'm Aarav's assistant. May I know your name and why you're calling?",
      },
      {
        speaker: 'Caller',
        name: 'Arun',
        line: "I'm Arun. I have a delivery for Aarav. Where should I leave it?",
      },
      {
        speaker: 'Assistant',
        name: 'Assistant',
        line: 'Thanks, Arun. Let me check if Aarav can join.',
      },
    ],
  },
  {
    id: 'message',
    label: 'Take a message',
    title: 'Priya left an urgent client update.',
    caller: 'Priya · Meridian FinServ',
    reason: 'Confirming Friday deployment sign-off window',
    nextStep: 'Message & structured brief ready for callback',
    duration: '0:19',
    dialogues: [
      {
        speaker: 'Assistant',
        name: 'Assistant',
        line: 'Hello! The executive line is currently unavailable. Could I take your name and reason for calling?',
      },
      {
        speaker: 'Caller',
        name: 'Priya',
        line: 'Hi, this is Priya from Meridian. We want to lock in the Friday release window before 4 PM.',
      },
      {
        speaker: 'Assistant',
        name: 'Assistant',
        line: 'Got it, Priya. I have noted Friday release approval before 4 PM and sent this summary right away.',
      },
    ],
  },
  {
    id: 'handover',
    label: 'Join a call',
    title: 'Neha needs approval before a meeting.',
    caller: 'Neha',
    reason: 'Urgent sign-off needed before 3 PM partner call',
    nextStep: 'Live handover ready — choose Join to step in',
    duration: '0:22',
    dialogues: [
      {
        speaker: 'Assistant',
        name: 'Assistant',
        line: 'Hi, may I know who is calling and how I can assist?',
      },
      {
        speaker: 'Caller',
        name: 'Neha',
        line: 'Hi, this is Neha. I urgently need quick approval on the partner deck before the client call.',
      },
      {
        speaker: 'Assistant',
        name: 'Assistant',
        line: 'Understood, Neha. Sending an instant handover alert so you can be bridged live.',
      },
    ],
  },
];

const LANGUAGES = [
  { id: 'en', label: 'English', greeting: "Hi, I'm Aarav's assistant. May I know your name and why you're calling?" },
  { id: 'hi', label: 'हिन्दी', greeting: 'नमस्ते, मैं आरव का असिस्टेंट हूँ। क्या मैं आपका नाम और कॉल करने का कारण जान सकता हूँ?' },
  { id: 'te', label: 'తెలుగు', greeting: 'నమస్తే, నేను ఆరవ్ అసిస్టెంట్‌ని. దయచేసి మీ పేరు మరియు కాల్ చేసిన కారణం చెప్పగలరా?' },
  { id: 'kn', label: 'ಕನ್ನಡ', greeting: 'ನಮಸ್ಕಾರ, ನಾನು ಆರವ್ ಅವರ ಅಸಿಸ್ಟೆಂಟ್. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ಕರೆ ಮಾಡಿದ ಕಾರಣ ತಿಳಿಸಬಹುದೇ?' },
  { id: 'ml', label: 'മലയാളം', greeting: 'നമസ്കാരം, ഞാൻ ആരവിന്റെ അസിസ്റ്റന്റാണ്. നിങ്ങളുടെ പേരും വിളിച്ച കാര്യവും പറയാമോ?' },
  { id: 'ta', label: 'தமிழ்', greeting: 'வணக்கம், நான் ஆரவ் உதவியாளர். உங்கள் பெயர் மற்றும் அழைப்பின் காரணத்தை கூற முடியுமா?' },
];

const FEATURE_CONTROLS = [
  {
    num: '01',
    title: 'Choose your callers.',
    badge: 'Your calls. Your rules.',
    subtitle: 'Selective Call Screening Policies',
    description:
      'Unknown callers, selected numbers, saved contacts, or everyone. Combine choices freely so trusted contacts ring normally while unrecognised callers are screened first.',
    features: ['Unknown callers filter', 'VIP contact allowlist', 'Carrier & SIM forwarding'],
    code: `{
  "rule_mode": "unknown_and_selected",
  "vip_contacts": "ring_normally",
  "sim_protection": "active",
  "policy_owner": "user_controlled"
}`,
  },
  {
    num: '02',
    title: 'Know who called and why.',
    badge: 'Context, without the catch-up.',
    subtitle: 'Automatic Name & Purpose Extraction',
    description:
      'Your assistant politely asks for the caller’s name and purpose, ensuring critical context never vanishes into vague missed-call logs.',
    features: ['Verified caller name', 'Clear reason for calling', 'Zero guesswork callbacks'],
    code: `{
  "caller_name": "Arun",
  "reason": "Delivery for Aarav",
  "next_step": "Asked if Aarav can join",
  "urgency": "normal"
}`,
  },
  {
    num: '03',
    title: 'Join when it matters.',
    badge: 'A handover, on your terms.',
    subtitle: 'Live In-App Call Takeover',
    description:
      'When your presence is needed, VoiSage alerts you immediately. Step into the active call directly through the app without restarting the conversation.',
    features: ['Instant attention alerts', 'Seamless live call join', 'Full context preserved'],
    code: `{
  "handover_alert": true,
  "caller": "Neha",
  "prompt": "Needs approval before a meeting",
  "actions": ["join_live_call", "let_assistant_finish"]
}`,
  },
  {
    num: '04',
    title: 'Get the useful version.',
    badge: 'Less listening. More knowing.',
    subtitle: 'Real-Time Transcript & Concise Summary',
    description:
      'Follow the live transcript as it happens, or review a crisp, structured summary card as soon as the call finishes.',
    features: ['Live dialogue feed', 'Short post-call digest', 'Actionable next steps'],
    code: `{
  "summary_ready": true,
  "duration": "00:28",
  "highlights": ["Delivery at gate", "Requested drop location"],
  "transcript_indexed": true
}`,
  },
  {
    num: '05',
    title: 'Make it your assistant.',
    badge: 'Personal, from the first hello.',
    subtitle: 'Voice, Language & Handling Tone',
    description:
      'Customize the name your assistant uses, select your preferred speaking voice, choose supported languages, and define how conversations are handled.',
    features: ['Custom assistant name', 'Multi-language dialogue', 'Natural human cadence'],
    code: `{
  "assistant_name": "Aarav's Assistant",
  "voice_profile": "calm_professional",
  "languages": ["English", "Hindi", "Telugu"],
  "tone": "warm_and_concise"
}`,
  },
  {
    num: '06',
    title: 'Listen back, if you want.',
    badge: 'Optional recording. Clear controls.',
    subtitle: 'Transparent Recording Toggle',
    description:
      'Enable optional call recordings to replay or download important conversations anytime, or switch recording off cleanly whenever you prefer.',
    features: ['In-call recording toggle', 'Replay & download clips', 'Encrypted user storage'],
    code: `{
  "call_recording": "optional_user_toggle",
  "can_toggle_live": true,
  "storage_encryption": "AES-256",
  "user_export": "enabled"
}`,
  },
];

function VoiSageFeatureEmblem({ idx }: { idx: number }) {
  const emblems = [
    <svg key="f0" className="w-16 h-16" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="22" fill="#E0F2FE" stroke="#0F172A" strokeWidth="2.4" />
      <rect x="23" y="16" width="18" height="32" rx="4" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.2" />
      <path d="M13 28V36M18 24V40M46 24V40M51 28V36" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" />
    </svg>,
    <svg key="f1" className="w-16 h-16" viewBox="0 0 64 64" fill="none">
      <rect x="12" y="12" width="40" height="40" rx="10" fill="#FEF3C7" stroke="#0F172A" strokeWidth="2.4" />
      <path d="M22 26H42M22 34H36M22 42H30" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="44" cy="40" r="8" fill="#34D399" stroke="#0F172A" strokeWidth="2.2" />
    </svg>,
    <svg key="f2" className="w-16 h-16" viewBox="0 0 64 64" fill="none">
      <circle cx="22" cy="32" r="10" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.4" />
      <circle cx="42" cy="32" r="10" fill="#34D399" stroke="#0F172A" strokeWidth="2.4" />
      <path d="M27 32H37" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
    </svg>,
    <svg key="f3" className="w-16 h-16" viewBox="0 0 64 64" fill="none">
      <rect x="12" y="14" width="40" height="36" rx="8" fill="#EDE9FE" stroke="#0F172A" strokeWidth="2.4" />
      <rect x="18" y="21" width="24" height="8" rx="4" fill="#A78BFA" stroke="#0F172A" strokeWidth="2" />
      <rect x="22" y="34" width="20" height="8" rx="4" fill="#38BDF8" stroke="#0F172A" strokeWidth="2" />
    </svg>,
    <svg key="f4" className="w-16 h-16" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="24" r="10" fill="#FDE68A" stroke="#0F172A" strokeWidth="2.4" />
      <path d="M16 50C16 41.1634 23.1634 34 32 34C40.8366 34 48 41.1634 48 50" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
    </svg>,
    <svg key="f5" className="w-16 h-16" viewBox="0 0 64 64" fill="none">
      <path d="M32 10L50 18V32C50 43 42 51 32 54C22 51 14 43 14 32V18L32 10Z" fill="#CCFBF1" stroke="#0F172A" strokeWidth="2.4" />
      <circle cx="32" cy="31" r="7" fill="#34D399" stroke="#0F172A" strokeWidth="2.2" />
    </svg>,
  ];
  return emblems[idx % emblems.length];
}

const WORKFLOW_USE_CASES = [
  {
    title: 'Founders & Executives',
    color: '#0A85B1',
    description:
      'Protect multi-hour engineering sprints and board meetings from unscheduled interruptions while ensuring high-value partnerships and investor inquiries receive immediate courtesy.',
    features: [
      'Zero interruption during deep focus blocks',
      'Instant WhatsApp brief with caller intent',
      'VIP contact bypass for immediate family & partners',
    ],
  },
  {
    title: 'Sales & Client Intake',
    color: '#0D9488',
    description:
      'Ensure no inbound prospect reaches a dead voicemail box during busy hours. VoiSage captures project intent and dispatches structured lead metadata directly to your pipeline.',
    features: [
      '24/7 polite human-cadence prospect reception',
      'Automatic spam vs. buyer qualification',
      'Signed webhook sync into internal CRMs',
    ],
  },
  {
    title: 'Operations & Logistics',
    color: '#2563EB',
    description:
      'Triage time-sensitive vendor, fleet, and site delivery calls cleanly without pulling senior managers away from critical floor coordination.',
    features: [
      'High-urgency keyword alerting & routing',
      'Multi-accent recognition across regions',
      'Auditable timestamped dispatch logs',
    ],
  },
  {
    title: 'Consultants & Advisory Clinics',
    color: '#7C3AED',
    description:
      'Eliminate missed consultation requests while in back-to-back client reviews. Every unknown number gets courteous reception and a clean callback summary.',
    features: [
      'Custom after-hours greeting policies',
      'Encrypted transcript & summary archiving',
      'Clear urgency prioritization for callbacks',
    ],
  },
];

const VOISAGE_TECH_TABS = [
  {
    label: 'Voice & Real-Time Layer',
    items: [
      { name: 'Node.js / WebRTC', icon: '/images/tech-logos/nodedotjs.svg' },
      { name: 'TypeScript', icon: '/images/tech-logos/typescript.svg' },
      { name: 'Go (Telemetry)', icon: '/images/tech-logos/go.svg' },
      { name: 'Apache Kafka', icon: '/images/tech-logos/apachekafka.svg' },
    ],
  },
  {
    label: 'AI, STT & Memory',
    items: [
      { name: 'Python AI Core', icon: '/images/tech-logos/python.svg' },
      { name: 'Redis Low-Latency', icon: '/images/tech-logos/redis.svg' },
      { name: 'PostgreSQL', icon: '/images/tech-logos/postgresql.svg' },
      { name: 'TimescaleDB', icon: '/images/tech-logos/timescale.svg' },
    ],
  },
  {
    label: 'Cloud & Data Security',
    items: [
      { name: 'Google Cloud', icon: '/images/tech-logos/googlecloud.svg' },
      { name: 'Docker', icon: '/images/tech-logos/docker.svg' },
      { name: 'Kubernetes', icon: '/images/tech-logos/kubernetes.svg' },
      { name: 'HashiCorp Vault', icon: '/images/tech-logos/vault.svg' },
      { name: 'Prometheus', icon: '/images/tech-logos/prometheus.svg' },
      { name: 'Grafana', icon: '/images/tech-logos/grafana.svg' },
    ],
  },
];

const VOISAGE_REAL_FAQS = [
  {
    question: 'Can I choose which callers my assistant answers?',
    answer:
      'Yes. Choose unknown callers, saved contacts, specific numbers, or everyone. You can combine these choices inside the app, and trusted callers outside those rules ring your phone normally.',
  },
  {
    question: 'Can I speak to the caller myself?',
    answer:
      'Yes. You can step into and join an active AI call directly from the app using your internet connection whenever you choose. Your assistant can also send a handover alert whenever your input is needed.',
  },
  {
    question: 'Can I turn call recording off?',
    answer:
      'Yes. Recording is always optional. You can toggle call recording in Settings or manage it right during an active call. Saved clips can be replayed or downloaded anytime.',
  },
  {
    question: 'Will it work with my phone and SIM?',
    answer:
      'Call protection uses Android call screening and carrier forwarding on compatible devices and SIM carriers. The native iOS application is under development (coming soon).',
  },
  {
    question: 'Which languages does VoiSage AI support?',
    answer:
      'VoiSage AI demonstrates multilingual natural conversations across English, Hindi (हिन्दी), Telugu (తెలుగు), Kannada (ಕನ್ನಡ), Malayalam (മലയാളം), and Tamil (தமிழ்), controlled by your assistant settings.',
  },
];

export default function VoiSageProductPage() {
  const { product } = COMPANY;
  const [scenarioIdx, setScenarioIdx] = useState<number>(0);
  const [langIdx, setLangIdx] = useState<number>(0);
  const [activeFeatureIdx, setActiveFeatureIdx] = useState<number>(0);
  const [handoverJoined, setHandoverJoined] = useState<boolean>(false);
  const [activeStackCard, setActiveStackCard] = useState<number>(0);
  const [activeTechTab, setActiveTechTab] = useState<number>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const stackCardRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-voisage-stack'));
            if (!isNaN(idx)) setActiveStackCard(idx);
          }
        });
      },
      { root: null, rootMargin: '-40% 0px -45% 0px' }
    );
    stackCardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (idx: number) => {
    setActiveStackCard(idx);
    stackCardRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const activeScenario = DEMO_SCENARIOS[scenarioIdx] || DEMO_SCENARIOS[0];
  const activeLang = LANGUAGES[langIdx] || LANGUAGES[0];
  const activeFeature = FEATURE_CONTROLS[activeFeatureIdx] || FEATURE_CONTROLS[0];

  const archCards = [
    { icon: Zap, badge: 'Streaming Audio', title: 'Audio Streaming Pipeline', description: product.technicalArchitecture.audioStreaming },
    { icon: Cpu, badge: 'Multi-Accent STT', title: 'Streaming Speech-to-Text', description: product.technicalArchitecture.speechToText },
    { icon: Server, badge: 'Dialogue Policy', title: 'Conversational LLM Logic', description: product.technicalArchitecture.languageModel },
    { icon: Activity, badge: 'Human Prosody', title: 'Neural Text-to-Speech', description: product.technicalArchitecture.textToSpeech },
    { icon: Lock, badge: 'Encrypted Vault', title: 'Data Sovereignty & Security', description: product.technicalArchitecture.infrastructure },
    {
      icon: CheckCircle2,
      badge: '< 600ms SLA',
      title: 'Low-Latency Turnaround Engine',
      description: 'End-to-end voice turnaround engineered for near-instant responsiveness, delivering natural human-like conversation flow.',
    },
  ];

  return (
    <div className="bg-[var(--canvas)] text-[var(--text-primary)] transition-colors duration-200">
      {/* ========================================================================= */}
      {/* 1. HERO SECTION ALIGNED WITH https://voisage.in/ + EXACT MOBILE HERO UI   */}
      {/* ========================================================================= */}
      <section className="relative bg-[var(--surface)] text-[var(--text-primary)] pt-24 pb-8 sm:pt-32 sm:pb-24 lg:pt-36 border-b border-[var(--border)] overflow-hidden transition-colors duration-200">
        <StarWatermark size={650} position="top-right" variant="blue" opacity={0.03} rotate={15} />
        <div className="hidden sm:block absolute top-1/4 left-1/4 w-[520px] h-[420px] bg-[var(--accent)]/[0.06] rounded-full blur-[140px] pointer-events-none transform-gpu" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-12 lg:gap-10 items-center">
            {/* Left Copy (Matched to voisage.in Hero Copy & Store Status) */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              <div>
                <span className="ms-lh-kicker">
                  <i aria-hidden="true" />
                  YOUR PERSONAL CALL ASSISTANT
                </span>
              </div>

              <h1 className="text-[2rem] leading-[1.1] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-extrabold tracking-tight sm:leading-[1.08] text-[var(--text-primary)] font-display">
                <span className="block">
                  <StaggeredText text="Your calls, handled." />
                </span>
                <span className="block">
                  <StaggeredText text="Your day, uninterrupted." isShimmer />
                </span>
              </h1>

              <p className="text-xs sm:text-base lg:text-lg text-[var(--text-muted)] font-normal leading-relaxed max-w-xl">
                For the calls you choose. Your assistant takes the message, gets the details, and brings you in when it matters.
              </p>

              {/* Action Buttons */}
              <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3.5">
                <a
                  href={VOISAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-offset px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] shadow-lg shadow-[var(--accent)]/20 transition-all inline-flex items-center justify-center gap-2"
                >
                  <Globe className="w-4 h-4" />
                  <span>Visit voisage.in</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <a
                  href="#hear-it-in-action"
                  className="px-5 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-[var(--text-primary)] bg-[var(--surface-elevated)] hover:bg-[var(--canvas)] border border-[var(--border)] hover:border-[var(--accent)] transition-all inline-flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4 text-[var(--accent)] fill-current" />
                  <span>Hear a conversation</span>
                </a>
              </div>

              {/* Google Play & App Store Coming Soon Badges (From voisage.in) */}
              <div className="pt-1 sm:pt-2 flex flex-wrap gap-2.5 sm:gap-3" aria-label="Mobile apps coming soon">
                <div className="flex-1 sm:flex-initial inline-flex items-center gap-2.5 sm:gap-3 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-[var(--canvas)] border border-[var(--border)] shadow-sm min-w-[140px] sm:min-w-[155px]">
                  <svg viewBox="0 0 24 26" width="22" height="24" aria-hidden="true">
                    <path fill="#36D08D" d="M2 1 15 13 2 25Z" />
                    <path fill="#3DAAFF" d="M2 1 19 10 15 13Z" />
                    <path fill="#FFCE45" d="m19 10 4 3-4 3-4-3Z" />
                    <path fill="#FF5571" d="M2 25 15 13l4 3Z" />
                  </svg>
                  <span className="leading-tight">
                    <strong className="block text-xs font-bold text-[var(--text-primary)]">Google Play</strong>
                    <small className="block text-[10px] text-[var(--text-muted)]">Coming soon</small>
                  </span>
                </div>

                <div className="flex-1 sm:flex-initial inline-flex items-center gap-2.5 sm:gap-3 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-[var(--canvas)] border border-[var(--border)] shadow-sm min-w-[140px] sm:min-w-[155px]">
                  <svg viewBox="0 0 24 28" width="21" height="24" className="fill-current text-[var(--text-primary)]" aria-hidden="true">
                    <path d="M17 5c1-1 2-3 2-5-2 0-4 1-5 2-1 1-2 3-2 5 2 0 4-1 5-2ZM21 21c-1 3-3 6-5 6-2 0-3-1-5-1s-3 1-5 1c-2 0-5-4-6-8C-2 12 1 7 6 7c2 0 4 1 5 1s3-1 5-1c2 0 4 1 5 3-4 2-4 8 0 11Z" />
                  </svg>
                  <span className="leading-tight">
                    <strong className="block text-xs font-bold text-[var(--text-primary)]">App Store</strong>
                    <small className="block text-[10px] text-[var(--text-muted)]">Coming soon</small>
                  </span>
                </div>
              </div>

              {/* Control Footnote */}
              <div className="pt-1 inline-flex items-center gap-2 text-xs text-[var(--text-muted)] font-medium">
                <ShieldCheck className="w-4 h-4 text-[var(--accent)]" />
                <span>You choose who AI answers. You stay in control.</span>
              </div>
            </div>

            {/* Right Column: Authentic Mobile Device Visual from https://voisage.in/ Hero */}
            <div className="lg:col-span-6 relative flex flex-col items-center justify-center py-1 sm:py-6">
              {/* Soft Ambient Aura behind Phone */}
              <div
                aria-hidden="true"
                className="absolute w-[260px] sm:w-[320px] h-[340px] sm:h-[420px] bg-[#087bff]/15 rounded-full blur-[90px] pointer-events-none"
              />

              <div className="relative flex items-center justify-center">
                {/* Metallic Smartphone Shell matching voisage.in .phone-device */}
                <div className="relative w-[265px] sm:w-[304px] rounded-[36px] sm:rounded-[42px] p-[7px] bg-gradient-to-br from-[#16181c] via-[#3a3f47] to-[#111317] border border-slate-500/70 shadow-[0_0_0_3px_#0d0f13,0_28px_65px_rgba(2,6,23,0.65)] transform lg:rotate-[4deg] hover:rotate-0 transition-transform duration-500 text-white">
                  {/* Top Notch Bar */}
                  <div className="bg-[#090909] rounded-t-[30px] sm:rounded-t-[35px] px-5 h-10 sm:h-11 flex items-center justify-between text-[10px] font-semibold">
                    <span>9:41</span>
                    <div className="w-20 h-5 rounded-full bg-black border border-slate-800" />
                    <span className="text-[9px] tracking-wider text-slate-300">5G •••</span>
                  </div>

                  {/* Screen Body */}
                  <div className="bg-[#090909] rounded-b-[30px] sm:rounded-b-[35px] px-4 pt-2 sm:pt-3 pb-4 min-h-[410px] sm:min-h-[470px] flex flex-col justify-between">
                    <div>
                      <span className="block text-center text-[9px] font-mono tracking-[0.18em] text-slate-400 uppercase">
                        YOUR ASSISTANT IS ON IT
                      </span>

                      {/* Glowing Caller Orb with Official VoiSage Logo (/brand/logo.png) */}
                      <div className="w-20 h-20 rounded-full mx-auto mt-4 mb-3 bg-white border border-slate-700 flex items-center justify-center shadow-[0_0_0_9px_#101216,0_0_0_10px_#1e232a] overflow-hidden p-2.5">
                        <div className="relative w-full h-full">
                          <Image
                            src={getAssetUrl('/images/products/voisage-brand-logo.png')}
                            alt="VoiSage AI Orb Emblem"
                            fill
                            sizes="80px"
                            className="object-contain"
                            priority
                          />
                        </div>
                      </div>

                      <h2 className="text-center text-base font-bold tracking-tight text-white">
                        One less interruption.
                      </h2>
                      <p className="text-center text-[11px] text-slate-400 mt-0.5 mb-2">
                        Delivery call &bull; Arun
                      </p>

                      {/* Animated Equalizer Soundwave Bars */}
                      <div className="flex items-center justify-center gap-[3px] h-12 my-1" aria-hidden="true">
                        {WAVE_HEIGHTS.slice(0, 30).map((h, wIdx) => (
                          <span
                            key={wIdx}
                            className="w-[3px] rounded-full bg-[#087bff] origin-center"
                            style={{
                              height: `${h}px`,
                              animation: `voisage-wave 1.3s ${wIdx * 45}ms ease-in-out infinite alternate`,
                            }}
                          />
                        ))}
                      </div>

                      {/* Real Call Screen Chat Dialogue */}
                      <div className="space-y-2.5 mt-2">
                        <div>
                          <span className="block text-[8px] font-mono uppercase tracking-wider text-slate-400 mb-0.5">
                            ASSISTANT
                          </span>
                          <p className="bg-[#18191c] border border-slate-800 rounded-xl rounded-bl-sm px-3 py-2 text-[10.5px] text-slate-100 leading-snug">
                            Hi, I&apos;m Aarav&apos;s assistant. May I know your name and why you&apos;re calling?
                          </p>
                        </div>

                        <div className="pl-6">
                          <span className="block text-[8px] font-mono uppercase tracking-wider text-slate-400 mb-0.5">
                            ARUN
                          </span>
                          <p className="bg-[#23262c] border border-slate-700/80 rounded-xl rounded-br-sm px-3 py-2 text-[10.5px] text-slate-100 leading-snug">
                            I have a delivery for Aarav.
                          </p>
                        </div>

                        <div>
                          <span className="block text-[8px] font-mono uppercase tracking-wider text-slate-400 mb-0.5">
                            ASSISTANT
                          </span>
                          <p className="bg-[#18191c] border border-slate-800 rounded-xl rounded-bl-sm px-3 py-2 text-[10.5px] text-slate-100 leading-snug">
                            Thanks, Arun. Let me check if Aarav can join.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Screen Bottom Footer */}
                    <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center gap-2 text-[10px] text-slate-400 font-mono">
                      <span className="w-2 h-2 rounded-full bg-[#087bff] animate-pulse" />
                      <span>Sample call</span>
                      <span className="ml-auto tabular-nums">00:28</span>
                    </div>
                  </div>
                </div>

                {/* Overlapping Floating Note Card (Matched to voisage.in .floating-note) */}
                <a
                  href={VOISAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-slate-950/95 hover:bg-slate-900 border border-slate-700 shadow-2xl text-white absolute -bottom-2 -right-4 sm:-right-8 transform -rotate-3 hover:rotate-0 transition-all duration-300 z-20"
                >
                  <span className="w-9 h-9 rounded-full bg-[#087bff] text-white flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div className="text-left">
                    <strong className="block text-xs font-bold leading-tight">
                      Step in when it matters.
                    </strong>
                    <span className="block text-[10px] text-slate-300 mt-0.5">
                      Join the call from your app.
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-sky-400 ml-1" />
                </a>
              </div>

              <div className="mt-6 flex items-center gap-2 text-[11px] font-mono text-[var(--text-muted)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span>A preview of your everyday assistant &bull;</span>
                <a
                  href={VOISAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent)] font-semibold hover:underline inline-flex items-center gap-0.5"
                >
                  <span>voisage.in</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. HEAR YOUR ASSISTANT IN ACTION (MULTILINGUAL + DETAILS THAT MATTER)     */}
      {/* ========================================================================= */}
      <section
        id="hear-it-in-action"
        className="py-8 sm:py-12 lg:py-14 border-b border-[var(--border)] bg-[var(--canvas)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-12">
            <div className="mb-2.5">
              <span className="heading-focus-underline text-xs font-extrabold uppercase tracking-widest text-[var(--accent)] font-mono">
                The Sound of a Little More Freedom
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight font-display mb-3">
              <StaggeredText text="Hear your assistant" />{' '}
              <StaggeredText text="in action." isShimmer />
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-[var(--text-muted)] leading-relaxed">
              Everyday calls. Natural conversations. Switch call scenarios and languages to preview how VoiSage keeps you in control.
            </p>
          </div>

          {/* Interactive Demo Shell (Scenario + Language Switcher + Details Summary) */}
          <div className="max-w-6xl mx-auto rounded-2xl sm:rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-xl overflow-hidden">
            {/* Toolbar */}
            <div className="p-3.5 sm:p-6 border-b border-[var(--border)] bg-[var(--surface-elevated)]/60 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
              {/* Scenario Buttons */}
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Demo Call Scenarios">
                {DEMO_SCENARIOS.map((sc, sIdx) => {
                  const active = scenarioIdx === sIdx;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setScenarioIdx(sIdx)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? 'bg-[var(--accent)] text-white shadow-sm'
                          : 'bg-[var(--canvas)] text-[var(--text-muted)] border border-[var(--border)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {sc.label}
                    </button>
                  );
                })}
              </div>

              {/* Language Chips */}
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Supported Languages">
                {LANGUAGES.map((lang, lIdx) => {
                  const active = langIdx === lIdx;
                  return (
                    <button
                      key={lang.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setLangIdx(lIdx)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#087bff] text-white shadow-sm'
                          : 'bg-[var(--canvas)] text-[var(--text-muted)] border border-[var(--border)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {lang.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Split Demo Columns: Left Conversation, Right Details That Matter */}
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)]">
              {/* Left Conversation Feed */}
              <div className="lg:col-span-7 p-4 sm:p-8 space-y-3.5 sm:space-y-5">
                <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                  <span className="uppercase tracking-wider font-semibold text-[var(--accent)]">
                    Sample conversation &bull; {activeLang.label}
                  </span>
                  <span>Duration {activeScenario.duration}</span>
                </div>

                {/* Language Greeting Highlight */}
                {langIdx !== 0 && (
                  <div className="p-3.5 rounded-2xl bg-[var(--accent)]/10 border border-[var(--accent)]/25 text-xs text-[var(--text-primary)] leading-relaxed">
                    <span className="block font-mono text-[10px] font-bold uppercase text-[var(--accent)] mb-1">
                      Localized Opening Prompt ({activeLang.label})
                    </span>
                    &ldquo;{activeLang.greeting}&rdquo;
                  </div>
                )}

                <div className="space-y-3.5">
                  {activeScenario.dialogues.map((turn, tIdx) => (
                    <div
                      key={tIdx}
                      className={`p-4 rounded-2xl border ${
                        turn.speaker === 'Assistant'
                          ? 'bg-[var(--canvas)] border-[var(--border)]'
                          : 'bg-[var(--surface-elevated)] border-[var(--accent)]/30 ml-4 sm:ml-8'
                      }`}
                    >
                      <span
                        className={`block text-[10px] font-mono font-bold uppercase tracking-wider mb-1 ${
                          turn.speaker === 'Assistant' ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {turn.name}
                      </span>
                      <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                        {turn.line}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Details That Matter Summary Card */}
              <div className="lg:col-span-5 p-6 sm:p-8 bg-[var(--canvas)]/60 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[var(--accent)]">
                    The Details That Matter
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] font-display">
                    {activeScenario.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                    A useful executive brief — without a whole call to catch up on.
                  </p>

                  <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] divide-y divide-[var(--border)]">
                    <div className="p-3.5 flex items-center justify-between gap-2 text-xs">
                      <span className="text-[var(--text-muted)] font-mono">Caller</span>
                      <span className="font-bold text-[var(--text-primary)]">{activeScenario.caller}</span>
                    </div>
                    <div className="p-3.5 flex items-center justify-between gap-2 text-xs">
                      <span className="text-[var(--text-muted)] font-mono">Reason for calling</span>
                      <span className="font-semibold text-[var(--text-primary)] text-right">
                        {activeScenario.reason}
                      </span>
                    </div>
                    <div className="p-3.5 flex items-center justify-between gap-2 text-xs">
                      <span className="text-[var(--text-muted)] font-mono">Next step</span>
                      <span className="font-semibold text-[var(--accent)] text-right">
                        {activeScenario.nextStep}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Live Handover Preview Box */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800 text-white space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold font-display">
                      {handoverJoined ? 'Live Bridge Connected' : 'Your assistant needs you'}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    {handoverJoined
                      ? 'You stepped directly into the call. Caller context remained seamless without restarting.'
                      : 'Choose to join the active call yourself, or let your assistant finish politely.'}
                  </p>
                  <div className="flex items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => setHandoverJoined((j) => !j)}
                      className="px-4 py-2 rounded-xl bg-[#087bff] hover:bg-sky-500 text-white text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>{handoverJoined ? 'Reset Handover Preview' : 'Join Call Preview'}</span>
                    </button>
                    <a
                      href={VOISAGE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-sky-400 hover:underline inline-flex items-center gap-1"
                    >
                      <span>Try on voisage.in</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. LESS INTERRUPTION. MORE INTENTION. (01..06 INTERACTIVE MEDALLION)       */}
      {/* ========================================================================= */}
      <section className="relative py-8 sm:py-12 lg:py-14 border-b border-[var(--border)] bg-[var(--surface)] overflow-hidden">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-14">
            <div className="mb-2.5">
              <span className="heading-focus-underline text-xs font-extrabold uppercase tracking-widest text-[var(--accent)] font-mono">
                Less Interruption. More Intention.
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight font-display mb-3">
              <StaggeredText text="Only the calls you choose." />{' '}
              <StaggeredText text="All the details you need." isShimmer />
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-[var(--text-muted)] leading-relaxed">
              Let your assistant handle unknown incoming conversations while keeping your day moving uninterrupted.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 p-1 sm:p-1.5 rounded-xl sm:rounded-2xl bg-[var(--canvas)] border border-[var(--border)] mb-5 sm:mb-8">
              {FEATURE_CONTROLS.map((fc, idx) => {
                const isActive = activeFeatureIdx === idx;
                return (
                  <button
                    key={fc.num}
                    type="button"
                    onClick={() => setActiveFeatureIdx(idx)}
                    className={`px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-[11px] sm:text-sm font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[var(--accent)] text-white shadow-md'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                    }`}
                  >
                    <span className="font-mono opacity-75 mr-1.5">{fc.num}</span>
                    {fc.title.replace(/\.$/, '')}
                  </button>
                );
              })}
            </div>

            <div className="p-4 sm:p-10 rounded-2xl sm:rounded-3xl bg-[var(--canvas)] border border-[var(--border)] shadow-xl grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-8 items-center transition-all duration-300">
              <div className="md:col-span-4 flex flex-col items-center gap-3.5">
                <div className="ms-coin-box">
                  <VoiSageFeatureEmblem idx={activeFeatureIdx} />
                </div>
                <span className="px-3.5 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--accent)] bg-[var(--accent)]/10 border border-[var(--accent)]/25 text-center leading-snug max-w-[220px]">
                  {activeFeature.badge}
                </span>
              </div>

              <div className="md:col-span-8 space-y-4">
                <div>
                  <span className="text-xs font-mono text-[var(--accent)] font-semibold block mb-1">
                    {activeFeature.num} &bull; {activeFeature.subtitle}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] font-display">
                    {activeFeature.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {activeFeature.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {activeFeature.features.map((chip) => (
                    <span
                      key={chip}
                      className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--surface)] text-[var(--text-primary)] border border-[var(--border)]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <div className="ms-term-box">
                    <pre className="text-xs leading-relaxed overflow-x-auto">
                      <code>{activeFeature.code}</code>
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. OPERATIONAL IMPACT (STICKY NAV + BUILT FOR HIGH-FOCUS DECISION MAKERS) */}
      {/* ========================================================================= */}
      <section className="py-8 sm:py-12 lg:py-14 border-b border-[var(--border)] bg-[var(--canvas)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-16">
            <div className="mb-2.5">
              <span className="heading-focus-underline text-xs font-extrabold uppercase tracking-widest text-[var(--accent)] font-mono">
                Operational Impact
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight font-display mb-3">
              <StaggeredText text="Built For High-Focus" />{' '}
              <StaggeredText text="Decision Makers" isShimmer />
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-[var(--text-muted)] leading-relaxed">
              From executive founders to high-velocity sales and operations teams, VoiSage turns unknown caller interruptions into calm, qualified workflows.
            </p>
          </div>

          <div className="hp-scwrap">
            <nav className="hp-sc-nav" aria-label="VoiSage Use Case Navigation">
              <ol>
                {WORKFLOW_USE_CASES.map((uc, idx) => {
                  const isCurrent = activeStackCard === idx;
                  return (
                    <li key={uc.title}>
                      <button
                        type="button"
                        onClick={() => handleNavClick(idx)}
                        aria-current={isCurrent ? 'true' : undefined}
                        style={{ '--ac': uc.color } as React.CSSProperties}
                      >
                        <i aria-hidden="true" />
                        <span>{uc.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>

            <ol className="hp-stack-cards">
              {WORKFLOW_USE_CASES.map((uc, idx) => (
                <li
                  key={uc.title}
                  ref={(el) => {
                    stackCardRefs.current[idx] = el;
                  }}
                  data-voisage-stack={idx}
                  className="hp-sc"
                  style={{ '--k': idx, '--ac': uc.color } as React.CSSProperties}
                >
                  <article className="hp-sc-card">
                    <div className="hp-sc-copy">
                      <div className="flex items-center gap-2">
                        <span className="hp-sc-num">
                          {String(idx + 1).padStart(2, '0')} <i>/ 0{WORKFLOW_USE_CASES.length}</i>
                        </span>
                      </div>
                      <h3>{uc.title}</h3>
                      <p className="hp-sc-desc">{uc.description}</p>
                    </div>

                    <div className="hp-sc-vis">
                      <div className="hp-sc-panel">
                        <div className="hp-sc-vis-head">
                          <div className="hp-sc-thumb relative overflow-hidden">
                            <Image
                              src={getAssetUrl('/images/products/voisage-ai-card.jpg')}
                              alt={uc.title}
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <b>{uc.title}</b>
                            <span className="text-[11px] text-white/80 block">
                              VoiSage AI Workflow
                            </span>
                          </div>
                        </div>

                        <ul className="hp-sc-tiles">
                          {uc.features.map((feat, fIdx) => (
                            <li key={fIdx}>
                              <span className="hp-sc-ic">
                                <CheckCircle2 className="w-4 h-4 text-[var(--accent)]" />
                              </span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. DEEP TECHNICAL ARCHITECTURE (TECH22BLOCKS ENGINEERING RIGOR)         */}
      {/* ========================================================================= */}
      <section className="py-8 sm:py-12 lg:py-14 border-b border-[var(--border)] bg-[var(--surface)] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-14">
            <div className="mb-2.5">
              <span className="heading-focus-underline text-xs font-extrabold uppercase tracking-widest text-[var(--accent)] font-mono">
                Deep Technical Architecture
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight font-display mb-3">
              <StaggeredText text="Under the Hood of" />{' '}
              <StaggeredText text="VoiSage AI" isShimmer />
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-[var(--text-muted)] leading-relaxed">
              Engineered in-house by Tech22Blocks with ultra-low latency streaming telephony, multi-accent speech recognition, and encrypted storage.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
            {archCards.map((card, idx) => {
              const IconComp = card.icon;
              return (
                <div
                  key={card.title}
                  className="group relative p-4 sm:p-6 rounded-2xl bg-[var(--canvas)] border border-[var(--border)] hover:border-[var(--accent)] hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -top-8 -right-8 w-28 h-28 rounded-bl-full bg-gradient-to-bl from-[var(--accent)]/20 via-sky-500/10 to-transparent transition-transform duration-500 group-hover:scale-125 pointer-events-none"
                  />

                  <div className="flex items-center justify-between mb-4 relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/25 flex items-center justify-center">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/20">
                      0{idx + 1} • {card.badge}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] font-display tracking-tight mb-2 relative z-10 group-hover:text-[var(--accent)] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed relative z-10">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. CORE TECHNOLOGY STACK                                                  */}
      {/* ========================================================================= */}
      <section className="py-8 sm:py-12 border-b border-[var(--border)] bg-[var(--canvas)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-12">
            <div className="mb-2.5">
              <span className="heading-focus-underline text-xs font-extrabold uppercase tracking-widest text-[var(--accent)] font-mono">
                Technology Foundation
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight font-display mb-3">
              <StaggeredText text="Powering" />{' '}
              <StaggeredText text="VoiSage Stack" isShimmer />
            </h2>
          </div>

          <div
            className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10"
            role="tablist"
            aria-label="VoiSage Stack Categories"
          >
            {VOISAGE_TECH_TABS.map((tab, tIdx) => {
              const isSelected = activeTechTab === tIdx;
              return (
                <button
                  key={tab.label}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTechTab(tIdx)}
                  className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--text-primary)] text-[var(--canvas)] shadow-md'
                      : 'bg-[var(--surface)] text-[var(--text-muted)] border border-[var(--border)] hover:text-[var(--text-primary)] hover:border-[var(--accent)]/50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <ul className="flex flex-wrap justify-center gap-3 sm:gap-6 max-w-4xl mx-auto">
            {VOISAGE_TECH_TABS[activeTechTab]?.items.map((tech) => (
              <li key={tech.name} className="flex flex-col items-center gap-1.5 sm:gap-2 group" title={tech.name}>
                <span className="w-16 h-16 sm:w-24 sm:h-24 rounded-2xl bg-white border border-[var(--border)] shadow-sm group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-200 flex items-center justify-center p-2.5 sm:p-3">
                  <Image
                    src={getAssetUrl(tech.icon)}
                    alt={tech.name}
                    width={56}
                    height={56}
                    className="object-contain w-10 h-10 sm:w-14 sm:h-14"
                  />
                </span>
                <small className="text-xs font-mono text-[var(--text-muted)] font-medium text-center max-w-[120px] leading-snug">
                  {tech.name}
                </small>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. OFFICIAL PLATFORM BANNER (https://voisage.in/)                         */}
      {/* ========================================================================= */}
      <section className="py-8 sm:py-16 border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative p-5 sm:p-10 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950 border border-slate-800 text-white shadow-2xl overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 sm:gap-6">
            <div className="space-y-2 sm:space-y-2.5 max-w-2xl relative z-10">
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-widest text-sky-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>A little less ringing. A lot more room for your day.</span>
              </div>
              <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight font-display">
                Explore VoiSage AI Live at <span className="text-sky-400">voisage.in</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Visit the official VoiSage AI website to preview audio conversations, join early access, or connect with our Tech22Blocks team for custom SIP/CRM enterprise rollouts.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap w-full lg:w-auto items-stretch sm:items-center gap-2.5 sm:gap-3 relative z-10 flex-shrink-0">
              <a
                href={VOISAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-[#087bff] hover:bg-sky-500 text-white text-xs sm:text-sm font-extrabold transition-all shadow-lg inline-flex items-center justify-center gap-2"
              >
                <Globe className="w-4 h-4" />
                <span>Visit https://voisage.in/</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <Link
                href="/contact/"
                className="px-5 py-3 sm:py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-bold transition-all inline-flex items-center justify-center gap-2"
              >
                <span>Talk to Engineering</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. AUTHENTIC VOISAGE FAQS (FROM https://voisage.in/)                      */}
      {/* ========================================================================= */}
      <section className="py-8 sm:py-12 bg-[var(--surface-elevated)] border-b border-[var(--border)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-12">
            <div className="mb-2.5">
              <span className="heading-focus-underline text-xs font-extrabold uppercase tracking-widest text-[var(--accent)] font-mono">
                A Few Things You Might Ask
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight font-display">
              <StaggeredText text="Good questions." />{' '}
              <StaggeredText text="Clear answers." isShimmer />
            </h2>
          </div>

          <div className="space-y-3.5">
            {VOISAGE_REAL_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? 'bg-[var(--surface)] border-[var(--accent)] shadow-md'
                      : 'bg-[var(--surface)] border-[var(--border)] hover:border-[var(--accent)]/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left px-5 sm:px-7 py-4 sm:py-5 flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span
                      className={`text-sm sm:text-base font-bold tracking-tight transition-colors font-display ${
                        isOpen ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {faq.question}
                    </span>
                    <div
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-transform duration-300 flex-shrink-0 ${
                        isOpen
                          ? 'bg-[var(--accent)]/15 text-[var(--accent)] rotate-180'
                          : 'bg-[var(--surface-elevated)] text-[var(--text-muted)]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-7 pb-5 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed font-normal border-t border-[var(--border)] pt-3.5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. FINAL CTA                                                              */}
      {/* ========================================================================= */}
      <FinalCTA />
    </div>
  );
}
