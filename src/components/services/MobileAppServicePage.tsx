'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  ChevronRight, 
  ChevronDown, 
  Smartphone, 
  Globe, 
  Layers, 
  Lock, 
  Bell, 
  WifiOff, 
  Sparkles, 
  Activity, 
  BarChart3, 
  ExternalLink,
  ChevronLeft
} from 'lucide-react';
import { getAssetUrl } from '@/utils/assets';
import { DETAILED_SERVICES } from '@/data/serviceDetails';
import { scrollToStackCard } from '@/utils/scrollToStackCard';
import { StarWatermark } from '@/components/StarEmblem';
import { StaggeredText } from '@/components/design-system/KineticTypography';
import FinalCTA from '@/components/FinalCTA';
import { useNearViewportPreload } from '@/hooks/useNearViewportPreload';

export default function MobileAppServicePage() {
  const data = DETAILED_SERVICES['mobile-applications'];
  
  // Interactive state hooks
  const [activePlatformTab, setActivePlatformTab] = useState<number>(0);
  const [activeStackCard, setActiveStackCard] = useState<number>(0);
  const [activeFlowIndex, setActiveFlowIndex] = useState<number>(2); // Center on Logistics
  const [isFlowPaused, setIsFlowPaused] = useState<boolean>(false);
  const [activeProcessStep, setActiveProcessStep] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Refs for scroll observers
  const stackCardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const processStepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const flowContainerRef = useRef<HTMLDivElement | null>(null);
  const processStageRef = useRef<HTMLDivElement | null>(null);

  // Drag interaction state for coverflow
  const dragStartX = useRef<number | null>(null);
  const dragMoved = useRef<boolean>(false);

  // ---------------------------------------------------------------------------
  // 1. One Team For Every Platform Data
  // ---------------------------------------------------------------------------
  const platformTabs = [
    {
      name: 'iOS Development',
      logo: 'images/svss/ios-icon.png',
      desc: 'High-performance native iOS applications engineered with Swift and SwiftUI, delivering smooth, lag-free animations, Apple Silicon hardware acceleration, and full ecosystem integration with Apple Watch and iPad.',
      chips: ['SwiftUI', 'UIKit', 'Combine', 'CoreData', 'Metal', 'ARKit'],
      code: `// Swift Native Performance Engine
struct TelemetryCard: View {
    @StateObject var engine = CoreTelemetry.live()
    var body: some View {
        MetricVisualizer(fps: 120, latency: engine.ms)
            .shadow(color: .accentColor, radius: 8)
    }
}`
    },
    {
      name: 'Android Development',
      logo: 'images/svss/android-icon.png',
      desc: 'Modern, resilient Android applications built with Kotlin and Jetpack Compose. Designed for massive scalability across diverse hardware specifications and Android OS distributions.',
      chips: ['Kotlin', 'Jetpack Compose', 'Coroutines', 'Room DB', 'CameraX', 'Hilt'],
      code: `// Kotlin Multi-Threaded State Channel
@Composable
fun MetricStream(vm: TelemetryViewModel = hiltViewModel()) {
    val state by vm.flow.collectAsStateWithLifecycle()
    Canvas(modifier = Modifier.fillMaxSize()) {
        drawTelemetryWaveform(state.packets, 60.fps)
    }
}`
    },
    {
      name: 'Flutter Cross-Platform',
      logo: 'images/svss/flutter-logo.png',
      desc: 'Single-codebase cross-platform applications rendered directly by Flutter’s Impeller engine. Offers identical, native-grade UI performance across iOS and Android with rapid release cadences.',
      chips: ['Dart 3', 'Impeller Engine', 'BLoC Pattern', 'Dio', 'Hive DB', 'FastBridge'],
      code: `// Flutter High-Performance Canvas
class NativeSyncPipeline extends StatelessWidget {
  Widget build(BuildContext context) {
    return BlocBuilder<TelemetryBloc, State>(
      builder: (ctx, state) => RenderSyncBridge(state.frame),
    );
  }
}`
    },
    {
      name: 'React Native',
      logo: 'images/svss/react-native.png',
      desc: 'Enterprise applications with React Native and TypeScript, powered by the New Architecture (Fabric renderer & TurboModules) for near-instant execution and smooth JS-to-C++ bridging.',
      chips: ['React 18', 'TypeScript', 'Fabric Engine', 'TurboModules', 'Redux Toolkit', 'Reanimated 3'],
      code: `// React Native Fabric JSI Bridge
export function AudioPulse(): JSX.Element {
  const pulse = useSharedValue(0);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: withSpring(pulse.value) }]
  }));
  return <Animated.View style={animatedStyle} />;
}`
    },
    {
      name: 'Kotlin Multiplatform',
      logo: 'images/svss/android-icon.png',
      desc: 'Share 100% of your business logic, data models, network pipelines, and database caching across iOS and Android while retaining 100% native declarative UI on both ends.',
      chips: ['KMP Shared Core', 'Ktor Client', 'SQLDelight', 'Kotlinx.Serialization', 'Shared State'],
      code: `// Shared KMP Business Core
class SharedRepository(private val client: HttpClient) {
    suspend fun streamTelemetry(): Flow<LivePacket> = flow {
        client.webSocketSession("wss://api.tech22.in/telemetry")
    }
}`
    },
    {
      name: 'Progressive Web Apps',
      logo: 'images/svss/flutter-logo.png',
      desc: 'High-speed browser-delivered mobile experiences with offline caching, home screen installability, and push notification sync, ideal for lightweight enterprise workflows.',
      chips: ['Service Workers', 'Web App Manifest', 'IndexedDB', 'Web Push API', 'Cache Storage'],
      code: `// Service Worker Offline Sync
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then(res => res || fetch(event.request))
  );
});`
    }
  ];

  // ---------------------------------------------------------------------------
  // 2. Solutions: Full-Spectrum Stacking Cards (Left Vertical Scroll Nav)
  // ---------------------------------------------------------------------------
  const solutionsStackCards = [
    {
      id: 'sol-0',
      num: '01',
      ac: '#1268a8',
      kicker: 'Native Mobile Engineering',
      title: 'iOS & Android Native Applications',
      desc: 'We build native Swift/SwiftUI for iOS and Kotlin/Jetpack Compose for Android with full hardware acceleration, device sensors, and smooth responsive interfaces.',
      points: [
        'Direct hardware & sensor integration without extra overhead',
        'Smooth, lag-free performance tested across flagship devices',
        'Bespoke gesture navigation, dynamic island & haptic feedback'
      ],
      btnText: 'Explore Native Apps',
      deviceTitle: 'Native Performance Hub',
      tiles: [
        { name: 'SwiftUI & UIKit', icon: 'images/svss/ios-icon.png' },
        { name: 'Kotlin Compose', icon: 'images/svss/android-icon.png' },
        { name: 'CoreGraphics & Metal', icon: 'images/svss/swift-logo.png' },
        { name: 'CameraX & ARKit', icon: 'images/svss/ios-icon.png' }
      ]
    },
    {
      id: 'sol-1',
      num: '02',
      ac: '#0284c7',
      kicker: 'Cross-Platform Velocity',
      title: 'Flutter & React Native Cross-Platform',
      desc: 'Launch simultaneously on both Apple App Store and Google Play from a single consolidated codebase. Cut engineering costs and time-to-market by 50% without compromising on native tactile responsiveness.',
      points: [
        '95%+ shared cross-platform codebase across iOS & Android',
        'Direct AOT/JIT compilation through Flutter Impeller & RN Fabric',
        'Uniform design tokens and consistent multi-platform testing'
      ],
      btnText: 'Explore Cross-Platform',
      deviceTitle: 'Cross-Platform Engine',
      tiles: [
        { name: 'Flutter Impeller', icon: 'images/svss/flutter-logo.png' },
        { name: 'React Native Fabric', icon: 'images/svss/react-native.png' },
        { name: 'FastBridge JSI', icon: 'images/svss/flutter-logo.png' },
        { name: 'Automated CI/CD', icon: 'images/svss/google.webp' }
      ]
    },
    {
      id: 'sol-2',
      num: '03',
      ac: '#0f8a5f',
      kicker: 'Resilient Mobile Infrastructure',
      title: 'Enterprise Architecture & Offline Sync',
      desc: 'Local-first architecture designed for business continuity. Technicians, field workers, and sales agents can perform uninterrupted workflows in remote zero-network zones with automatic conflict resolution.',
      points: [
        'Embedded SQLite, Realm and Room local encrypted databases',
        'Deterministic two-way delta sync with automatic conflict arbitration',
        'Strict Clean Architecture separation with auditable state machines'
      ],
      btnText: 'Explore Architecture',
      deviceTitle: 'Offline Telemetry Sync',
      tiles: [
        { name: 'SQLite / Room Store', icon: 'images/svss/android-icon.png' },
        { name: 'Delta Synchronization', icon: 'images/svss/flutter-logo.png' },
        { name: 'Clean Architecture', icon: 'images/svss/swift-logo.png' },
        { name: 'Zero Data Loss Protocol', icon: 'images/svss/play-store.webp' }
      ]
    },
    {
      id: 'sol-3',
      num: '04',
      ac: '#d97706',
      kicker: 'Real-Time Communications',
      title: 'Sub-100ms Audio, Push & Live Telemetry',
      desc: 'Low-latency bidirectional audio streaming, instant push notification delivery, and persistent WebSocket event sockets engineered for live dispatch, AI companion audio, and real-time alerts.',
      points: [
        'WebRTC sub-100ms ultra-low latency voice/audio pipelines',
        'Targeted APNs and Firebase Cloud Messaging (FCM) orchestration',
        'Resilient background service workers and battery-optimized heartbeats'
      ],
      btnText: 'Explore Real-Time Mobile',
      deviceTitle: 'Real-Time Edge Stream',
      tiles: [
        { name: 'WebRTC Audio Stream', icon: 'images/svss/ios-icon.png' },
        { name: 'APNs & FCM Push', icon: 'images/svss/play-store.webp' },
        { name: 'WebSockets Engine', icon: 'images/svss/android-icon.png' },
        { name: 'Background Workers', icon: 'images/svss/google.webp' }
      ]
    },
    {
      id: 'sol-4',
      num: '05',
      ac: '#db2777',
      kicker: 'Enterprise Grade Hardening',
      title: 'Biometric Security & Hardware Keychain',
      desc: 'Bank-grade client-side protection implementing biometric FaceID/TouchID authentication, hardware-backed Keychain/Keystore cryptography, SSL pinning, and OWASP mobile standards.',
      points: [
        'Hardware-level Secure Enclave Keychain and KeyStore integration',
        'Strict SSL Certificate Pinning and dynamic tamper detection',
        'Aligned with ISO/IEC 27001:2022 security governance protocols'
      ],
      btnText: 'Explore Security',
      deviceTitle: 'Biometric Secure Vault',
      tiles: [
        { name: 'Biometric FaceID', icon: 'images/svss/ios-icon.png' },
        { name: 'Hardware KeyStore', icon: 'images/svss/android-icon.png' },
        { name: 'SSL Certificate Pin', icon: 'images/svss/swift-logo.png' },
        { name: 'OWASP MASVS Audit', icon: 'images/svss/play-store.webp' }
      ]
    },
    {
      id: 'sol-5',
      num: '06',
      ac: '#0e7c86',
      kicker: 'End-to-End Ownership',
      title: 'Store Publishing & Post-Launch Support',
      desc: 'We manage the entire submission lifecycle on the Apple App Store and Google Play Console, managing guidelines compliance, privacy manifest declarations, and continuous updates.',
      points: [
        '100% store approval success under your own corporate accounts',
        'Automated CI/CD pipelines with Fastlane and automated release notes',
        'Includes 3 months of complimentary warranty support post-deployment'
      ],
      btnText: 'Explore Store Ops',
      deviceTitle: 'Store Release Console',
      tiles: [
        { name: 'Apple App Store', icon: 'images/svss/ios-icon.png' },
        { name: 'Google Play Store', icon: 'images/svss/play-store.webp' },
        { name: 'Fastlane Release CI', icon: 'images/svss/google.webp' },
        { name: '3-Month Free Warranty', icon: 'images/svss/flutter-logo.png' }
      ]
    }
  ];

  // ---------------------------------------------------------------------------
  // 3. Apps We Build: Authentic SVSS 3D Cover Flow Data
  // ---------------------------------------------------------------------------
  const appsWeBuildIndustries = [
    {
      title: 'Education & EdTech',
      image: 'images/svss/app-education.webp',
      desc: 'Interactive virtual classrooms, video course streaming, gamified progress milestones, real-time quizzes, and secure student-teacher portals.',
      cta: 'Build an EdTech App'
    },
    {
      title: 'Health & Fitness',
      image: 'images/svss/app-fitness.webp',
      desc: 'Workout tracking, biometric telemetry sync, Bluetooth wearable connectivity, meal plans, and real-time heart rate monitoring dashboards.',
      cta: 'Build a Fitness App'
    },
    {
      title: 'Logistics & Supply Chain',
      image: 'images/svss/app-logistics.webp',
      desc: 'Fleet telemetry, live GPS vehicle tracking, route optimization, digital barcode dispatching, and offline signature capture.',
      cta: 'Build a Logistics App'
    },
    {
      title: 'Social & Communities',
      image: 'images/svss/app-social.webp',
      desc: 'High-throughput feeds, instant push messaging, live audio broadcast rooms, community moderation, and creator monetization.',
      cta: 'Build a Social App'
    },
    {
      title: 'Finance & Banking',
      image: 'images/svss/app-finance.webp',
      desc: 'Biometric mobile banking, UPI payment gateways, real-time ledger accounting, expense categorization, and multi-currency wallets.',
      cta: 'Build a Fintech App'
    },
    {
      title: 'Gaming & Interactive',
      image: 'images/svss/app-gaming.webp',
      desc: 'Real-time multiplayer leaderboards, reward inventory contracts, lightweight 2D/3D physics engines, and low-latency matchmaking.',
      cta: 'Build a Gaming App'
    },
    {
      title: 'Dating & Matchmaking',
      image: 'images/svss/app-dating.webp',
      desc: 'Geo-proximity matching algorithms, verified KYC profile safeguards, audio-video calls, and end-to-end encrypted direct messaging.',
      cta: 'Build a Dating App'
    }
  ];

  // ---------------------------------------------------------------------------
  // 4. Custom Mobile App Development Process (5 Interactive Stages)
  // ---------------------------------------------------------------------------
  const processSteps = [
    {
      num: '01',
      pct: 20,
      title: 'Planning Stage',
      image: 'images/services/photos/mobile-planning.jpg',
      desc: 'During this stage, we work together to gain insights into your business objectives, identify your target audience, and define the requirements for your app. Through market research and feasibility studies, we establish a solid groundwork for your custom mobile app development initiative.'
    },
    {
      num: '02',
      pct: 40,
      title: 'Design Stage',
      image: 'images/services/photos/mobile-design.jpg',
      desc: 'Our skilled designers prioritize the development of user-friendly and aesthetically pleasing interfaces. By utilizing wireframes and prototypes, we guarantee that the app design is consistent with your brand identity and provides a smooth user experience on all devices.'
    },
    {
      num: '03',
      pct: 60,
      title: 'Development Stage',
      image: 'images/services/photos/security-digital.jpg',
      desc: 'Our expert developers leverage cutting-edge technologies such as AI, IoT, and high-performance native engines to create high-performance mobile applications. Whether you need Android app development or cross-platform solutions, we prioritize functionality, speed, and security in every project.'
    },
    {
      num: '04',
      pct: 80,
      title: 'Testing & Quality Assurance Stage',
      image: 'images/services/photos/analytics-dashboard.jpg',
      desc: 'We conduct thorough testing to detect and resolve bugs, enhance performance, and guarantee that your app adheres to the highest quality benchmarks. Our agile approach to mobile application development ensures that your app is ready for users and free of errors.'
    },
    {
      num: '05',
      pct: 100,
      title: 'Launching Stage',
      image: 'images/services/photos/mobile-smartphone-app.jpg',
      desc: 'We manage all aspects of the submission process for both the Apple App Store and Google Play Store, as well as providing support after launch. Our mobile app development firm guarantees a seamless deployment experience, ensuring that your app effectively reaches its target audience and achieves desired outcomes.'
    }
  ];

  const flowImageUrls = React.useMemo(
    () => appsWeBuildIndustries.map((ind) => getAssetUrl(ind.image)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const processImageUrls = React.useMemo(
    () => processSteps.map((step) => getAssetUrl(step.image)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const isFlowPreloaded = useNearViewportPreload(flowContainerRef, flowImageUrls);
  const isProcessPreloaded = useNearViewportPreload(processStageRef, processImageUrls);

  // ---------------------------------------------------------------------------
  // Observers for Scroll Tracking
  // ---------------------------------------------------------------------------
  // 1. Process Section Scroll Observer (Updates sticky stage image & progress)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-process-idx'));
            if (!isNaN(idx)) {
              setActiveProcessStep(idx);
            }
          }
        });
      },
      {
        root: null,
        rootMargin: '-45% 0px -45% 0px'
      }
    );

    processStepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // 2. Solutions Stacking Cards Left Nav Scroll Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-stack-idx'));
            if (!isNaN(idx)) {
              setActiveStackCard(idx);
            }
          }
        });
      },
      {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0.1
      }
    );

    stackCardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Scroll to stack card when left nav item is clicked
  const handleNavClick = (idx: number) => {
    setActiveStackCard(idx);
    scrollToStackCard(stackCardRefs.current, idx);
  };

  // Scroll to process step when clicked
  const handleProcessStepClick = (idx: number) => {
    setActiveProcessStep(idx);
    const target = processStepRefs.current[idx];
    if (target) {
      if (window.innerWidth < 1024) {
        const stickyOffset = Math.min(370, Math.round(window.innerHeight * 0.48));
        const top = target.getBoundingClientRect().top + window.scrollY - stickyOffset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  // Auto-advance Industry Domains Cover Flow every 1.8s (pauses on hover/drag)
  useEffect(() => {
    if (isFlowPaused) return;
    const timer = window.setInterval(() => {
      setActiveFlowIndex((prev) => (prev + 1) % appsWeBuildIndustries.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [isFlowPaused, appsWeBuildIndustries.length]);

  // ---------------------------------------------------------------------------
  // Cover Flow Navigation & Drag Handlers
  // ---------------------------------------------------------------------------
  const goFlow = useCallback((idx: number) => {
    const len = appsWeBuildIndustries.length;
    setActiveFlowIndex(((idx % len) + len) % len);
  }, [appsWeBuildIndustries.length]);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
    dragMoved.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 55) {
      dragMoved.current = true;
      goFlow(activeFlowIndex + (dx < 0 ? 1 : -1));
      dragStartX.current = e.clientX;
    }
  };

  const handlePointerUp = () => {
    dragStartX.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goFlow(activeFlowIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goFlow(activeFlowIndex + 1);
    }
  };

  // ---------------------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--text-primary)]">
      
      {/* ========================================================================= */}
      {/* 1. HERO SECTION WITH AUTHENTIC SVSS ms-lh-kicker & COMPACT PHONE          */}
      {/* ========================================================================= */}
      <section className="relative pt-24 pb-8 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 border-b border-[var(--border)] overflow-hidden">
        
        {/* Ambient Gradient Glow */}
        <div className="hidden sm:block absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-[var(--accent)]/15 via-sky-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4 sm:mb-6">
            <ol className="flex items-center space-x-2 text-xs font-mono text-[var(--text-muted)]">
              <li>
                <Link href="/" className="hover:text-[var(--accent)] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <ChevronRight className="w-3 h-3 text-[var(--border)]" />
              </li>
              <li>
                <Link href="/services/" className="hover:text-[var(--accent)] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <ChevronRight className="w-3 h-3 text-[var(--border)]" />
              </li>
              <li className="text-[var(--accent)] font-semibold leading-snug">
                Mobile Applications
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-8 items-center">
            
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-4">
              
              {/* AUTHENTIC SVSS HERO KICKER WITH PULSING GREEN INDICATOR */}
              <div>
                <span className="ms-lh-kicker">
                  <i aria-hidden="true" />
                  Android · iOS · Flutter · React Native · Web APIs
                </span>
              </div>

              {/* H1 Heading */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-[var(--text-primary)] font-display">
                <StaggeredText text="Mobile App Development" />{' '}
                <StaggeredText text="Company in India" isShimmer />
              </h1>

              {/* Subtitle */}
              <p className="text-sm sm:text-base lg:text-lg text-[var(--text-muted)] max-w-2xl leading-relaxed">
                We engineer scalable, high-speed mobile applications with smooth, responsive interfaces. From native Swift &amp; Kotlin to cross-platform Flutter and enterprise systems, we bring your product from discovery to the app stores.
              </p>

              {/* Action Buttons */}
              <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-4">
                <Link
                  href="/contact/"
                  className="px-6 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] shadow-lg shadow-[var(--accent)]/20 transition-all flex items-center justify-center gap-2"
                >
                  <span>Get a Free Project Estimate</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#our-apps"
                  className="px-5 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-center text-[var(--text-primary)] bg-[var(--surface-elevated)] hover:bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] transition-all inline-flex items-center justify-center gap-1.5"
                >
                  <span>See apps we built</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>

              {/* Hero Stats Grid */}
              <div className="pt-4 sm:pt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 items-stretch border-t border-[var(--border)]">
                <div className="flex flex-col justify-between p-3 sm:p-3.5 rounded-xl bg-[var(--surface-elevated)]/70 border border-[var(--border)]">
                  <div className="text-sm sm:text-base xl:text-lg font-extrabold font-mono text-[var(--text-primary)] leading-snug">
                    iOS &amp; Android
                  </div>
                  <div className="text-[11px] sm:text-xs text-[var(--text-muted)] font-medium leading-snug mt-1.5">
                    Native &amp; Cross-Platform
                  </div>
                </div>
                <div className="flex flex-col justify-between p-3 sm:p-3.5 rounded-xl bg-[var(--surface-elevated)]/70 border border-[var(--border)]">
                  <div className="text-sm sm:text-base xl:text-lg font-extrabold font-mono text-[var(--text-primary)] leading-snug">
                    100%
                  </div>
                  <div className="text-[11px] sm:text-xs text-[var(--text-muted)] font-medium leading-snug mt-1.5">
                    Code &amp; IP Ownership
                  </div>
                </div>
                <div className="flex flex-col justify-between p-3 sm:p-3.5 rounded-xl bg-[var(--surface-elevated)]/70 border border-[var(--border)]">
                  <div className="text-sm sm:text-base xl:text-lg font-extrabold font-mono text-[var(--text-primary)] leading-snug">
                    100%
                  </div>
                  <div className="text-[11px] sm:text-xs text-[var(--text-muted)] font-medium leading-snug mt-1.5">
                    Store Approval Rate
                  </div>
                </div>
                <div className="flex flex-col justify-between p-3 sm:p-3.5 rounded-xl bg-[var(--surface-elevated)]/70 border border-[var(--border)]">
                  <div className="text-sm sm:text-base xl:text-lg font-extrabold font-mono text-[var(--text-primary)] leading-snug">
                    99.98%
                  </div>
                  <div className="text-[11px] sm:text-xs text-[var(--text-muted)] font-medium leading-snug mt-1.5">
                    Architecture SLA
                  </div>
                </div>
              </div>

            </div>

            {/* Right Mockup: Well-Proportioned Compact Phone Frame */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-[240px]">
                
                {/* Glowing Aura Ring */}
                <div className="ms-work-ring" />

                {/* Compact iPhone Frame (.ms-dev) */}
                <div className="ms-dev">
                  <div className="ms-dev-btn" />
                  
                  {/* Screen Content */}
                  <div className="ms-dev-screen">
                    <div className="ms-dev-island" />
                    
                    {/* Compact Native App UI */}
                    <div className="pt-6 pb-2 px-2 text-white flex flex-col justify-between h-full font-sans select-none text-[11px]">
                      
                      {/* App Header */}
                      <div className="space-y-0.5">
                        <div className="flex items-center justify-between text-[8.5px] text-slate-400 font-mono">
                          <span>Tech22Blocks</span>
                          <span>9:41 AM</span>
                        </div>
                        <div className="flex items-center justify-between pt-0.5">
                          <div>
                            <div className="text-[10px] text-slate-400">Mobile Telemetry</div>
                            <div className="text-xs font-extrabold text-white">VoiSage Live</div>
                          </div>
                          <span className="px-1.5 py-0.5 rounded-full text-[8px] font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                            LIVE
                          </span>
                        </div>
                      </div>

                      {/* Interactive Telemetry Card */}
                      <div className="space-y-1.5 my-auto">
                        <div className="p-2 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-slate-300 font-semibold">Latency</span>
                            <span className="text-emerald-400 font-mono font-bold">58ms</span>
                          </div>
                          <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                            <div className="bg-emerald-400 h-full w-[85%]" />
                          </div>
                        </div>

                        {/* Waveform Visualization Mockup */}
                        <div className="p-2 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                          <div className="text-[9px] text-slate-400 font-mono flex items-center justify-between">
                            <span>Audio Stream</span>
                            <span className="text-sky-400">Live UI</span>
                          </div>
                          <div className="flex items-end justify-between h-6 gap-0.5 pt-0.5">
                            {[40, 65, 30, 85, 95, 55, 75, 45, 90, 60].map((h, i) => (
                              <div 
                                key={i} 
                                style={{ height: `${h}%` }}
                                className="w-full bg-[var(--accent)] rounded-full opacity-80" 
                              />
                            ))}
                          </div>
                        </div>

                        {/* Status Check Metric */}
                        <div className="p-2 rounded-xl bg-gradient-to-r from-sky-950/60 to-slate-900/90 border border-sky-800/40 flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent)]" />
                            <span className="text-[10px] font-bold text-white">Biometric Vault</span>
                          </div>
                          <span className="text-[9px] font-mono text-emerald-400 font-bold">OK</span>
                        </div>
                      </div>

                      {/* Bottom Navigation Dock */}
                      <div className="pt-1 border-t border-slate-800/80 flex items-center justify-around text-[9px] text-slate-400">
                        <span className="text-[var(--accent)] font-bold">Home</span>
                        <span>Stream</span>
                        <span>Sync</span>
                        <span>Profile</span>
                      </div>

                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. ONE TEAM FOR EVERY PLATFORM (SVSS COIN & TERMINAL BOX)                 */}
      {/* ========================================================================= */}
      <section className="py-8 sm:py-12 lg:py-14 border-b border-[var(--border)] bg-[var(--canvas)]" id="platforms">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-14">
            <div className="mb-2">
              <span className="heading-focus-underline text-xs font-extrabold uppercase tracking-widest text-[var(--accent)] font-mono">
                Platform Stack
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight font-display mb-3">
              <StaggeredText text="One Team for" />{' '}
              <StaggeredText text="Every Platform" isShimmer />
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-[var(--text-muted)] leading-relaxed">
              We provide custom mobile app development services and IT solutions designed for the future. Pick a platform to see what we build with it.
            </p>
          </div>

          {/* Interactive SVSS Platform Tabs Bar */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 p-1 sm:p-1.5 rounded-xl sm:rounded-2xl bg-[var(--surface)] border border-[var(--border)] mb-5 sm:mb-8">
              {platformTabs.map((plat, idx) => {
                const isActive = activePlatformTab === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActivePlatformTab(idx)}
                    className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-[11px] sm:text-sm font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[var(--accent)] text-white shadow-md'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                    }`}
                  >
                    {plat.name}
                  </button>
                );
              })}
            </div>

            {/* Active Platform Pane with SVSS ms-coin and ms-term */}
            {platformTabs[activePlatformTab] && (
              <div className="p-4 sm:p-10 rounded-2xl sm:rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-xl grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-8 items-center transition-all duration-300">
                
                {/* Left Coin Box (ms-coin) */}
                <div className="md:col-span-4 flex justify-center">
                  <div className="ms-coin-box">
                    <Image
                      src={getAssetUrl(platformTabs[activePlatformTab].logo)}
                      alt={platformTabs[activePlatformTab].name}
                      width={80}
                      height={80}
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* Right Content */}
                <div className="md:col-span-8 min-w-0 space-y-4">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] font-display">
                    {platformTabs[activePlatformTab].name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {platformTabs[activePlatformTab].desc}
                  </p>

                  {/* Capability Chips */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {platformTabs[activePlatformTab].chips.map((chip, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--surface-elevated)] text-[var(--text-primary)] border border-[var(--border)]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  {/* Code Terminal Box (.ms-term-box) */}
                  <div className="pt-2">
                    <div className="ms-term-box">
                      <pre className="text-xs leading-relaxed overflow-x-auto">
                        <code>{platformTabs[activePlatformTab].code}</code>
                      </pre>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. SOLUTIONS: FULL-SPECTRUM STACKING CARDS (LEFT VERTICAL SCROLLING NAV)  */}
      {/* (Replaces repetitive Services and Features sections with 1 Unified Section) */}
      {/* ========================================================================= */}
      <section className="py-8 sm:py-12 lg:py-14 border-b border-[var(--border)] bg-[var(--surface)]" id="solutions">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-16">
            <div className="mb-2">
              <span className="heading-focus-underline text-xs font-extrabold uppercase tracking-widest text-[var(--accent)] font-mono">
                Solutions
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight font-display mb-3">
              <StaggeredText text="Full-Spectrum Digital Solutions," />{' '}
              <StaggeredText text="Under One Roof" isShimmer />
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-[var(--text-muted)] leading-relaxed">
              Pick a service line to see what we build and how we engineer enterprise mobile resilience.
            </p>
          </div>

          {/* Stacking Cards Container with Sticky Left Navigation */}
          <div className="hp-scwrap">
            
            {/* Sticky Left Navigation (.hp-sc-nav) */}
            <nav className="hp-sc-nav" aria-label="Solutions Navigation">
              <ol>
                {solutionsStackCards.map((sc, idx) => {
                  const isCurrent = activeStackCard === idx;
                  return (
                    <li key={sc.id}>
                      <button
                        type="button"
                        onClick={() => handleNavClick(idx)}
                        aria-current={isCurrent ? 'true' : undefined}
                        style={{ '--ac': sc.ac } as React.CSSProperties}
                      >
                        <i aria-hidden="true" />
                        <span>{sc.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>

            {/* Right Stacking Cards List (.hp-stack-cards) */}
            <ol className="hp-stack-cards">
              {solutionsStackCards.map((sc, idx) => (
                <li
                  key={sc.id}
                  id={sc.id}
                  ref={(el) => { stackCardRefs.current[idx] = el; }}
                  data-stack-idx={idx}
                  className="hp-sc"
                  style={{ '--k': idx, '--ac': sc.ac } as React.CSSProperties}
                >
                  <article className="hp-sc-card">
                    
                    {/* Left Card Copy */}
                    <div className="hp-sc-copy">
                      <div className="flex items-center gap-2">
                        <span className="hp-sc-num">
                          {sc.num} <i>/ 06</i>
                        </span>
                        <span className="hp-sc-name">
                          · {sc.kicker}
                        </span>
                      </div>

                      <h3>{sc.title}</h3>
                      <p>{sc.desc}</p>

                      {/* Key Value Points */}
                      <ul className="hp-sol-points">
                        {sc.points.map((pt, pIdx) => (
                          <li key={pIdx}>{pt}</li>
                        ))}
                      </ul>

                      {/* Card Action Button */}
                      <Link href="/contact/" className="hp-sc-btn">
                        <span>{sc.btnText}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>

                    {/* Right Card Device Mockup Frame (.hp-sc-device) */}
                    <div className="hp-sc-device" aria-hidden="false">
                      
                      {/* Browser / App Bar */}
                      <div className="hp-sc-bar">
                        <i />
                        <i />
                        <i />
                        <span>{sc.deviceTitle}</span>
                      </div>

                      {/* Screen Content */}
                      <div className="hp-sc-screen">
                        <div className="hp-sc-hello">
                          <b>{sc.title}</b>
                          <div className="h-1.5 w-3/4 rounded-full bg-white/40" />
                          <div className="h-1.5 w-1/2 rounded-full bg-white/30" />
                        </div>

                        {/* Tech Tiles List (.hp-sc-tiles) */}
                        <ul className="hp-sc-tiles">
                          {sc.tiles.map((tile, tIdx) => (
                            <li key={tIdx}>
                              <span className="hp-sc-ic">
                                <Image
                                  src={getAssetUrl(tile.icon)}
                                  alt={tile.name}
                                  width={20}
                                  height={20}
                                  className="object-contain"
                                />
                              </span>
                              <span>{tile.name}</span>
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
      {/* 4. OUR WORKS — APPS WE'VE BUILT (CLIENT CASE STUDY & PROPRIETARY RELEASES) */}
      {/* ========================================================================= */}
      <section id="our-apps" className="py-8 sm:py-12 lg:py-14 border-b border-[var(--border)] bg-[var(--canvas)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-16">
            <div className="mb-2">
              <span className="heading-focus-underline text-xs font-extrabold uppercase tracking-widest text-[var(--accent)] font-mono">
                Our Works
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight font-display mb-3">
              <StaggeredText text="Apps" />{' '}
              <StaggeredText text="We’ve Built" isShimmer />
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-[var(--text-muted)] leading-relaxed">
              Explore live client and proprietary mobile applications engineered by our team for fast performance, privacy compliance, and production reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">

            {/* App 1: Saveiy App (Real Client Case Study) */}
            <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-md flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border border-[var(--border)] bg-white flex-shrink-0 shadow-sm">
                      <Image
                        src={getAssetUrl('/images/clients/saveiy-play-icon.png')}
                        alt="Saveiy App Icon"
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="relative h-7 sm:h-8 w-28 sm:w-32">
                        <Image
                          src={getAssetUrl('/images/clients/saveiy-logo.png')}
                          alt="Saveiy Logo"
                          fill
                          sizes="140px"
                          className="light-theme-only object-contain object-left"
                        />
                        <Image
                          src={getAssetUrl('/images/clients/saveiy-logo-white.png')}
                          alt="Saveiy Logo"
                          fill
                          sizes="140px"
                          className="dark-theme-only object-contain object-left"
                        />
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 w-fit">
                        UPI AutoPay &middot; Subscription AI
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-emerald-700 dark:text-emerald-400 font-semibold">Google Play Live</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] mb-2">
                  Saveiy — Subscription &amp; Bill Tracker
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-6">
                  India-first recurring payment intelligence app helping users track digital subscriptions, detect UPI AutoPay mandates, catch hidden fees, and get free-trial expiry alerts under India&apos;s DPDP Act 2023.
                </p>

                <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border)] mb-6 text-center">
                  <div>
                    <div className="text-sm sm:text-base font-extrabold font-mono text-[var(--text-primary)]">Android</div>
                    <div className="text-[10px] text-[var(--text-muted)]">Play Store Live</div>
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-extrabold font-mono text-[var(--text-primary)]">UPI AutoPay</div>
                    <div className="text-[10px] text-[var(--text-muted)]">Mandate Alerts</div>
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-extrabold font-mono text-emerald-700 dark:text-emerald-400">DPDP 2023</div>
                    <div className="text-[10px] text-[var(--text-muted)]">Privacy First</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border)]">
                <Link
                  href="/portfolio/saveiy-app/"
                  className="group/link inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] hover:underline"
                >
                  <span>View Saveiy Case Study</span>
                  <ChevronRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
                <div className="flex items-center gap-3 text-xs font-mono font-semibold">
                  <a
                    href="https://saveiy.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
                  >
                    saveiy.com ↗
                  </a>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.saveiy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 dark:text-emerald-400 hover:underline"
                  >
                    Play Store ↗
                  </a>
                </div>
              </div>
            </div>
            
            {/* App 2: VoiSage AI (Proprietary Product) */}
            <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-500/10 text-sky-700 dark:text-sky-400 border border-sky-500/20">
                    Autonomous Voice AI · Mobile
                  </span>
                  <span className="text-xs font-mono text-[var(--text-muted)]">In-House Product</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] mb-2">
                  VoiSage AI Mobile Companion
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-6">
                  Our proprietary autonomous voice assistant that screens unknown incoming calls in real time, verifies caller intent, and dispatches instant executive summaries to WhatsApp and mobile dashboards.
                </p>
                
                <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border)] mb-6 text-center">
                  <div>
                    <div className="text-sm sm:text-base font-extrabold font-mono text-[var(--text-primary)]">&lt; 600ms</div>
                    <div className="text-[10px] text-[var(--text-muted)]">Voice Latency</div>
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-extrabold font-mono text-[var(--text-primary)]">Real-Time</div>
                    <div className="text-[10px] text-[var(--text-muted)]">Call Screening</div>
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-extrabold font-mono text-emerald-700 dark:text-emerald-400">Play Store</div>
                    <div className="text-[10px] text-[var(--text-muted)]">Live on Android</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border)]">
                <a
                  href="https://voisage.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] hover:underline"
                >
                  <span>Explore VoiSage AI Product</span>
                  <ChevronRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </a>
                <div className="flex items-center gap-3 text-xs font-mono font-semibold">
                  <a
                    href="https://voisage.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
                  >
                    voisage.in ↗
                  </a>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.voisageai.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 dark:text-emerald-400 hover:underline"
                  >
                    Play Store ↗
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. APPS WE BUILD: AUTHENTIC 3D COVER FLOW SIDEWAYS SCROLLING (420x300)    */}
      {/* (Technique from SVSS Transforming 20+ Industries With Innovation)         */}
      {/* ========================================================================= */}
      <section className="py-8 sm:py-12 lg:py-14 border-b border-[var(--border)] bg-[var(--surface)] overflow-hidden" id="apps-we-build">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-12">
            <div className="mb-2">
              <span className="heading-focus-underline text-xs font-extrabold uppercase tracking-widest text-[var(--accent)] font-mono">
                Industry Domains
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight font-display mb-3">
              <StaggeredText text="Apps" />{' '}
              <StaggeredText text="We Build" isShimmer />
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-[var(--text-muted)] leading-relaxed">
              Drag, swipe, or click through our industry solutions. We craft custom mobile architectures tailored to domain-specific workflows.
            </p>
          </div>

          {/* Authentic SVSS 3D Cover Flow (.ms-flow) */}
          <div
            onMouseEnter={() => setIsFlowPaused(true)}
            onMouseLeave={() => setIsFlowPaused(false)}
            onFocusCapture={() => setIsFlowPaused(true)}
            onBlurCapture={() => setIsFlowPaused(false)}
          >
            <div
              ref={flowContainerRef}
              className="ms-flow focus:outline-none"
              tabIndex={0}
              onKeyDown={handleKeyDown}
              onPointerDown={(e) => {
                setIsFlowPaused(true);
                handlePointerDown(e);
              }}
              onPointerMove={handlePointerMove}
              onPointerUp={() => {
                handlePointerUp();
                setIsFlowPaused(false);
              }}
              onPointerCancel={() => {
                handlePointerUp();
                setIsFlowPaused(false);
              }}
              onPointerLeave={() => {
                handlePointerUp();
                setIsFlowPaused(false);
              }}
            >
              <ul className="ms-flow-track">
                {appsWeBuildIndustries.map((ind, j) => {
                  const off = j - activeFlowIndex;
                  const abs = Math.abs(off);
                  const isFar = abs > 3;

                  return (
                    <li
                      key={j}
                      onClick={() => {
                        if (!dragMoved.current && j !== activeFlowIndex) {
                          goFlow(j);
                        }
                      }}
                      className={`ms-flow-card ${isFar ? 'far' : ''}`}
                      aria-hidden={off !== 0}
                      style={{
                        '--off': off,
                        '--abs': abs,
                        transform: `translateX(calc(${off} * 58%)) translateZ(calc(${abs} * -170px)) rotateY(calc(${off} * -38deg))`,
                        opacity: isFar ? 0 : Math.max(0, 1 - abs * 0.22),
                        zIndex: Math.max(1, 20 - abs),
                        filter: `brightness(${Math.max(0.45, 1 - abs * 0.14)})`
                      } as React.CSSProperties}
                    >
                      <Image
                        src={getAssetUrl(ind.image)}
                        alt={ind.title}
                        fill
                        sizes="(max-width: 640px) 250px, 420px"
                        loading={isFlowPreloaded || j === 2 ? 'eager' : 'lazy'}
                        decoding="sync"
                        className="object-cover"
                      />
                      <b>{ind.title}</b>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Synchronized Footer with Prev/Next Controls & Dynamic App Metadata */}
            <div className="max-w-2xl mx-auto mt-8 flex flex-col items-center">
              
              {/* Navigation Buttons and Current Text */}
              <div className="flex items-center justify-between w-full gap-2.5 sm:gap-4">
                <button
                  type="button"
                  onClick={() => goFlow(activeFlowIndex - 1)}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-elevated)] flex items-center justify-center text-[var(--text-primary)] transition-all shadow-sm flex-shrink-0 cursor-pointer"
                  aria-label="Previous industry app"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Dynamic Center Details */}
                <div className="text-center px-2 sm:px-4 flex-1">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] font-display">
                    {appsWeBuildIndustries[activeFlowIndex]?.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
                    {appsWeBuildIndustries[activeFlowIndex]?.desc}
                  </p>
                  <Link
                    href="/contact/"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[var(--accent)] hover:underline"
                  >
                    <span>{appsWeBuildIndustries[activeFlowIndex]?.cta}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={() => goFlow(activeFlowIndex + 1)}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-elevated)] flex items-center justify-center text-[var(--text-primary)] transition-all shadow-sm flex-shrink-0 cursor-pointer"
                  aria-label="Next industry app"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Dots Indicator */}
              <div className="flex items-center justify-center gap-2 mt-6">
                {appsWeBuildIndustries.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    type="button"
                    onClick={() => goFlow(dotIdx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      dotIdx === activeFlowIndex
                        ? 'w-6 bg-[var(--accent)]'
                        : 'w-2 bg-[var(--border)] hover:bg-[var(--text-muted)]'
                    }`}
                    aria-label={`Jump to industry ${dotIdx + 1}`}
                  />
                ))}
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. OUR CUSTOM MOBILE APP DEVELOPMENT PROCESS (NORMAL THEME ADAPTIVE)      */}
      {/* ========================================================================= */}
      <section className="py-8 sm:py-12 lg:py-14 ms-jr-sec ms-jr-themed border-b border-[var(--border)] relative" id="process">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-14">
            <div className="mb-2">
              <span className="heading-focus-underline text-xs font-extrabold uppercase tracking-widest text-[var(--accent)] font-mono">
                Engineering Process
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight font-display mb-3">
              <StaggeredText text="Our Custom Mobile App Development Process" />{' '}
              <StaggeredText text="to Boost Your Business" isShimmer />
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-[var(--text-muted)] leading-relaxed">
              We offer comprehensive custom mobile app development services aimed at empowering businesses to succeed in the digital age. Our approach focuses on developing innovative, user-centered applications specifically designed to meet your requirements.
            </p>
          </div>

          {/* Authentic SVSS ms-jr Grid with Sticky Screen on Left and Steps on Right */}
          <div className="ms-jr">
            
            {/* Left Sticky Stage (.ms-jr-stage) */}
            <div ref={processStageRef} className="ms-jr-stage" aria-hidden="true">
              
              {/* Screen Container with Multi-Layered Images */}
              <div className="ms-jr-screen">
                {processSteps.map((step, sIdx) => {
                  const isOn = activeProcessStep === sIdx;
                  return (
                    <Image
                      key={sIdx}
                      src={getAssetUrl(step.image)}
                      alt={step.title}
                      fill
                      sizes="(max-width: 900px) 100vw, 550px"
                      loading={isProcessPreloaded || sIdx === 0 ? 'eager' : 'lazy'}
                      decoding="sync"
                      data-active={isOn ? 'true' : 'false'}
                      className={`object-cover transition-all duration-700 ${
                        isOn ? 'on opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                      }`}
                    />
                  );
                })}

                {/* Live Badge that lights up at 100% Launch Stage */}
                <span className={`ms-jr-live ${activeProcessStep === 4 ? 'on' : ''}`}>
                  Live on Play Store &amp; App Store
                </span>
              </div>

              {/* Progress Meter with Stage Name and Percentage */}
              <div className="ms-jr-meter">
                <span className="ms-jr-stagename">
                  {processSteps[activeProcessStep]?.title}
                </span>
                <span className="ms-jr-pct">
                  <b>{processSteps[activeProcessStep]?.pct}</b>%
                </span>
                <span className="ms-jr-bar">
                  <i style={{ width: `${processSteps[activeProcessStep]?.pct}%` }} />
                </span>
              </div>

            </div>

            {/* Right Steps Column with Authentic Scroll Heights (.ms-jr-steps) */}
            <ol className="ms-jr-steps">
              {processSteps.map((step, idx) => {
                const isOn = activeProcessStep === idx;
                return (
                  <li
                    key={idx}
                    ref={(el) => { processStepRefs.current[idx] = el; }}
                    data-process-idx={idx}
                    onClick={() => handleProcessStepClick(idx)}
                    className={`${isOn ? 'on' : ''}`}
                  >
                    <span className="ms-jr-num">{step.num}</span>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </li>
                );
              })}
            </ol>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. WHY CHOOSE US (SVSS 2-COLUMN WITH sv-teche.png & 4 CARDS)               */}
      {/* ========================================================================= */}
      <section className="py-8 sm:py-12 lg:py-14 border-b border-[var(--border)] bg-[var(--canvas)]" id="why-choose-us">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
            
            {/* Left Column: Authentic SVSS Illustration */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="relative w-full max-w-[230px] sm:max-w-[380px] aspect-square">
                <Image
                  src={getAssetUrl('images/svss/sv-teche.webp')}
                  alt="Why Choose Us for Mobile App Development"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="text-center mt-4">
                <span className="text-xs font-mono font-bold text-[var(--accent)] tracking-wider uppercase leading-relaxed block">
                  Department for Promotion of Industry &amp; Internal Trade (DPIIT) Recognised &middot; Ministry of Micro, Small &amp; Medium Enterprises (MSME) &amp; ISO Standards
                </span>
                <p className="text-xs text-[var(--text-muted)] mt-1">
                  100% Intellectual Property ownership delivered on milestone completion.
                </p>
              </div>
            </div>

            {/* Right Column: 4 Cards with Colored Top Border */}
            <div className="lg:col-span-7 space-y-6">
              
              <div>
                <div className="mb-2">
                  <span className="heading-focus-underline text-xs font-extrabold uppercase tracking-widest text-[var(--accent)] font-mono">
                    Engineering Standards
                  </span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight font-display mb-4">
                  <StaggeredText text="Why" />{' '}
                  <StaggeredText text="Choose Us" isShimmer />
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  Tech22Blocks builds software with enterprise discipline and generational rigor. Here is why global enterprises and fast-growing founders trust our mobile engineering team.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-2">
                
                {/* Card 1: Quality */}
                <div className="sv-why-card-item p-4 sm:p-6 bg-[var(--surface)] border border-[var(--border)] space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-500 flex items-center justify-center font-bold font-mono text-sm">
                    01
                  </div>
                  <h3 className="text-lg font-extrabold text-[var(--text-primary)] font-display">
                    Quality
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    Zero tech-debt architecture with strict type safety, modular component hierarchies, and automated UI test coverage across iOS and Android.
                  </p>
                </div>

                {/* Card 2: Reliability */}
                <div className="sv-why-card-item p-4 sm:p-6 bg-[var(--surface)] border border-[var(--border)] space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold font-mono text-sm">
                    02
                  </div>
                  <h3 className="text-lg font-extrabold text-[var(--text-primary)] font-display">
                    Reliability
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    Battle-tested cloud and socket connectivity with 99.98% architecture SLA, automated disaster failover, and offline data persistence.
                  </p>
                </div>

                {/* Card 3: Flexibility */}
                <div className="sv-why-card-item p-4 sm:p-6 bg-[var(--surface)] border border-[var(--border)] space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold font-mono text-sm">
                    03
                  </div>
                  <h3 className="text-lg font-extrabold text-[var(--text-primary)] font-display">
                    Flexibility
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    Adaptable collaboration models ranging from dedicated sprint squads to fixed-scope milestone deliverables with full weekly visibility.
                  </p>
                </div>

                {/* Card 4: Competence */}
                <div className="sv-why-card-item p-4 sm:p-6 bg-[var(--surface)] border border-[var(--border)] space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center font-bold font-mono text-sm">
                    04
                  </div>
                  <h3 className="text-lg font-extrabold text-[var(--text-primary)] font-display">
                    Competence
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    Senior engineers who have built mission-critical applications across fintech, logistics, edtech, and AI audio streaming.
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. FREQUENTLY ASKED QUESTIONS (ACCORDION FAQ)                             */}
      {/* ========================================================================= */}
      <section className="py-8 sm:py-12 lg:py-14 border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-6 sm:mb-14">
            <div className="mb-2">
              <span className="heading-focus-underline text-xs font-extrabold uppercase tracking-widest text-[var(--accent)] font-mono">
                Clear Answers
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight font-display mb-3">
              <StaggeredText text="Mobile App" />{' '}
              <StaggeredText text="Development FAQs" isShimmer />
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              Everything you need to know about timelines, code ownership, and store approvals.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {data.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl sm:rounded-2xl border border-[var(--border)] bg-[var(--canvas)] overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left font-bold text-[13.5px] sm:text-base text-[var(--text-primary)] flex items-center justify-between gap-3 sm:gap-4 cursor-pointer hover:bg-[var(--surface-elevated)] transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-4 h-4 text-[var(--text-muted)] shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed border-t border-[var(--border)]">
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
      {/* 9. CONVERSION CTA SECTION (THEME-ADAPTIVE LIKE ALL OTHER PAGES)           */}
      {/* ========================================================================= */}
      <FinalCTA
        eyebrow="Start Your Mobile Project"
        titlePrimary="Let’s Turn Your Vision"
        titleAccent="into Reality!"
        description="Need a high-performance native iOS or Android app, or an accelerated cross-platform launch? Schedule a technical discovery call with our engineering leads today."
        primaryCtaText="Schedule Mobile Consultation"
      />

    </div>
  );
}
