import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Settings, 
  Camera, 
  Home as HomeIcon, 
  Scan, 
  History, 
  Activity, 
  Sun, 
  Droplets, 
  Focus, 
  Search, 
  Zap, 
  Image as ImageIcon, 
  RefreshCcw, 
  BadgeCheck, 
  Share2, 
  Calendar, 
  Grid, 
  Layers, 
  LineChart,
  Brain,
  CheckCircle2,
  Dna,
  ZoomIn,
  ChevronRight,
  Bell,
  User,
  Shield,
  LogOut,
  Moon,
  ChevronLeft
} from 'lucide-react';

// --- Types ---
type Screen = 'home' | 'scan' | 'analyzing' | 'results' | 'settings';

// --- Components ---

const TopBar = ({ onSettingsClick }: { onSettingsClick?: () => void }) => (
  <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-5 h-16 bg-white/5 backdrop-blur-md border-b border-white/10">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-surface-container overflow-hidden border border-neon-mint/30 shadow-[0_0_10px_rgba(0,255,198,0.2)]">
        <img 
          alt="User Profile" 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwyl_5w4cP26b6sx8RvDK8h1cF0iwIxEPC69CGVeAxa-ISlsEyyOrZ_vMckWdpHcAIR1SzUqBwhLnzQvb4MSp6LMe5e73tYYj7A2Nr_B9e37f3BhfZ2z7RJmucBYMe9bx0YQ7J96gjPLvR4LEITQLAwfeRyQ4AL0W31wgpqBGTs7j4PUaKp_Qs_sqIheynodX2bnEJSH7DHFCpF1xxkMcuxiJ0as6ilhen5qektZuCMMupaU_CUUvsK2L6QPZH5NKuGpYFj50TnkM"
        />
      </div>
      <h1 className="text-xl font-bold text-neon-mint drop-shadow-[0_0_8px_rgba(0,255,198,0.4)]">SkinScan AI</h1>
    </div>
    <button 
      onClick={onSettingsClick}
      className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-white/10 transition-colors"
    >
      <Settings className="w-5 h-5" />
    </button>
  </header>
);

const BottomNav = ({ currentScreen, setScreen }: { currentScreen: Screen, setScreen: (s: Screen) => void }) => {
  const items = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'scan', label: 'Scan', icon: Scan },
    { id: 'history', label: 'History', icon: History },
    { id: 'results', label: 'Health', icon: Activity },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 pb-safe px-4 bg-surface-container/80 backdrop-blur-lg border-t border-white/10 rounded-t-xl shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => setScreen(item.id as Screen)}
          className={`flex flex-col items-center justify-center transition-all ${
            currentScreen === item.id ? 'text-neon-mint scale-110 drop-shadow-[0_0_10px_rgba(0,255,198,0.5)]' : 'text-on-surface-variant hover:text-neon-mint/70'
          }`}
        >
          <item.icon className="w-6 h-6 mb-1" strokeWidth={currentScreen === item.id ? 2.5 : 2} />
          <span className="text-[10px] font-medium uppercase tracking-wider">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

const Home = ({ onStartScan }: { onStartScan: () => void }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    className="pt-24 pb-32 px-5 max-w-7xl mx-auto flex flex-col gap-12"
  >
    {/* Hero Section */}
    <section className="relative flex flex-col items-center text-center">
      <div className="relative w-48 h-48 mb-8">
        <div className="absolute inset-0 rounded-full border-4 border-neon-mint/20 animate-pulse"></div>
        <div className="absolute inset-2 rounded-full border-2 border-electric-blue/40 border-dashed animate-spin-slow"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Dna className="w-16 h-16 text-neon-mint drop-shadow-[0_0_15px_rgba(0,255,198,0.6)]" />
        </div>
        {/* HUD Corner Accents */}
        <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-neon-mint"></div>
        <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-neon-mint"></div>
        <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-neon-mint"></div>
        <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-neon-mint"></div>
      </div>
      <h2 className="text-4xl font-bold mb-4 text-white tracking-tight">Precision Skin Analysis</h2>
      <p className="text-lg text-on-surface-variant max-w-2xl mb-8 leading-relaxed">
        Advanced neural networks trained on millions of dermatological images to provide clinical-grade clarity at home.
      </p>
      <button 
        onClick={onStartScan}
        className="group relative px-10 py-5 bg-neon-mint text-surface rounded-full text-lg font-bold transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(0,255,198,0.3)]"
      >
        <div className="flex items-center gap-3">
          <Camera className="w-6 h-6" />
          <span>Start Scan</span>
        </div>
      </button>
    </section>

    {/* Stats Grid */}
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        { label: 'Scans Completed', value: '1.2M+', color: 'border-l-neon-mint' },
        { label: 'AI Accuracy', value: '98.4%', color: 'border-l-electric-blue' },
        { label: 'Conditions Identified', value: '500+', color: 'border-l-primary-fixed' },
      ].map((stat, i) => (
        <div key={i} className={`glass-card p-6 rounded-xl flex flex-col items-center justify-center border-l-4 ${stat.color}`}>
          <span className="text-3xl font-bold mb-1 text-white">{stat.value}</span>
          <span className="text-on-surface-variant text-xs uppercase tracking-widest font-semibold">{stat.label}</span>
        </div>
      ))}
    </section>

    {/* Tips */}
    <section>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">Scan Preparation Tips</h3>
        <button className="text-neon-mint text-sm font-semibold hover:underline">View All Guide</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Optimal Lighting', icon: Sun, color: 'text-neon-mint', bg: 'bg-neon-mint/10', desc: 'Use natural daylight or bright, uniform indoor lighting for best results.' },
          { title: 'Clean Surface', icon: Droplets, color: 'text-electric-blue', bg: 'bg-electric-blue/10', desc: 'Ensure the skin area is clean and free of makeup, lotions, or dressings.' },
          { title: 'Steady Focus', icon: Focus, color: 'text-neon-mint', bg: 'bg-neon-mint/10', desc: 'Keep the camera 4-6 inches away and wait for the auto-focus lock.' },
          { title: 'Macro Mode', icon: ZoomIn, color: 'text-electric-blue', bg: 'bg-electric-blue/10', desc: 'Enable macro mode if available on your device for high-detail captures.' },
        ].map((tip, i) => (
          <div key={i} className="glass-card p-5 rounded-xl transition-all hover:bg-white/10 group">
            <div className={`w-10 h-10 rounded-lg ${tip.bg} flex items-center justify-center mb-4 ${tip.color}`}>
              <tip.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </div>
            <h4 className="font-bold text-white mb-2">{tip.title}</h4>
            <p className="text-sm text-on-surface-variant leading-tight">{tip.desc}</p>
          </div>
        ))}
      </div>
    </section>
  </motion.div>
);

const Scanner = ({ onScanComplete }: { onScanComplete: () => void }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="relative h-screen w-full flex flex-col"
  >
    {/* Camera Preview Mock */}
    <div className="absolute inset-0 z-0 bg-black">
      <img 
        alt="Camera Preview" 
        className="w-full h-full object-cover opacity-60" 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKaVJOZeqDzBZpjkuHdOUByL1ukKRuiCS_vI8ZHUQCs6DpxPE415-dgWZb374VgeTbJyTGZHsEy-AVBRuGeR9j7eQ_VhiyswXMg3ZBnphh7pdD67dDPogGrw-YPVSyMdP5HI8RF__lKcGhnac0d4nhLsQp9pzerJ65P1YzLnBovD_AFndjnvwluGHyXmMfPzx8lT1BDB2CmiRhL4xIxLMPO4STiedqcpF55AcsKLZIho-Qi4o2s0n57n6ZkrKBbXL4PuUbY3vQnrk"
      />
    </div>

    {/* HUD Overlay */}
    <div className="relative z-10 flex-grow flex items-center justify-center p-6 mt-16 pb-32">
      <div className="relative w-full max-w-md aspect-[3/4] flex flex-col items-center justify-center overflow-hidden">
        {/* Corner Accents */}
        <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-neon-mint shadow-[0_0_10px_rgba(0,255,198,0.6)]"></div>
        <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-neon-mint shadow-[0_0_10px_rgba(0,255,198,0.6)]"></div>
        <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-neon-mint shadow-[0_0_10px_rgba(0,255,198,0.6)]"></div>
        <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-neon-mint shadow-[0_0_10px_rgba(0,255,198,0.6)]"></div>

        {/* Guidance Overlay */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 px-6 py-3 rounded-full mb-auto mt-8">
          <p className="text-xs font-bold text-neon-mint tracking-widest flex items-center gap-2">
            <Focus className="w-4 h-4" />
            ALIGN LESION IN CENTER
          </p>
        </div>

        {/* Scanning Line Animation */}
        <div className="absolute top-0 left-0 w-full h-[100px] bg-gradient-to-b from-transparent via-neon-mint/40 to-transparent opacity-60 animate-scan pointer-events-none"></div>

        <button className="mt-auto mb-8 bg-black/40 backdrop-blur-md border border-white/10 w-12 h-12 rounded-full flex items-center justify-center text-white hover:text-neon-mint transition-all">
          <Zap className="w-6 h-6" />
        </button>
      </div>
    </div>

    {/* Controls */}
    <div className="absolute bottom-24 left-0 w-full z-20 px-8 flex justify-between items-center max-w-md mx-auto left-1/2 -translate-x-1/2">
      <button className="w-14 h-14 rounded-xl glass-card flex items-center justify-center active:scale-95 transition-all">
        <ImageIcon className="w-6 h-6 text-on-surface-variant" />
      </button>
      <button 
        onClick={onScanComplete}
        className="group relative flex items-center justify-center"
      >
        <div className="absolute inset-0 bg-neon-mint blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
        <div className="relative w-20 h-20 rounded-full border-4 border-neon-mint p-1 flex items-center justify-center active:scale-90 transition-transform">
          <div className="w-full h-full rounded-full bg-neon-mint flex items-center justify-center text-surface">
            <Camera className="w-8 h-8 fill-current" />
          </div>
        </div>
      </button>
      <button className="w-14 h-14 rounded-xl glass-card flex items-center justify-center active:scale-95 transition-all">
        <RefreshCcw className="w-6 h-6 text-on-surface-variant" />
      </button>
    </div>
  </motion.div>
);

const Analyzing = ({ onComplete }: { onComplete: () => void }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((v) => {
        if (v >= 2) {
          clearInterval(timer);
          setTimeout(onComplete, 1000);
          return v;
        }
        return v + 1;
      });
    }, 1500);
    return () => clearInterval(timer);
  }, [onComplete]);

  const steps = [
    { title: 'Preprocessing Image', desc: 'Noise reduction and normalization complete.', icon: CheckCircle2 },
    { title: 'Extracting Features', desc: 'Identifying textural anomalies and pigment maps...', icon: Scan },
    { title: 'Matching Patterns', desc: 'Awaiting extraction completion.', icon: Search },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-grow pt-24 pb-28 px-5 flex flex-col items-center justify-center gap-12"
    >
      <section className="relative w-full max-w-md aspect-square flex items-center justify-center">
        <div className="absolute w-64 h-64 bg-neon-mint/10 rounded-full blur-[80px]"></div>
        <div className="relative z-10 w-48 h-48 rounded-full border border-neon-mint/30 flex items-center justify-center bg-surface-container-lowest/40 backdrop-blur-xl shadow-[0_0_40px_rgba(0,255,198,0.2)]">
          <div className="absolute inset-0 rounded-full border-[3px] border-neon-mint opacity-20 animate-ping"></div>
          <div className="absolute inset-2 rounded-full border border-electric-blue/40 animate-pulse"></div>
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-surface to-neon-mint/20 flex flex-col items-center justify-center text-center p-4">
            <Brain className="w-10 h-10 text-neon-mint mb-1" />
            <span className="text-[10px] font-bold text-neon-mint/80 uppercase tracking-widest animate-pulse">Analyzing</span>
          </div>
          <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-neon-mint"></div>
          <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-neon-mint"></div>
        </div>
        <div className="absolute w-full h-full border border-white/10 rounded-full animate-spin-slow">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-electric-blue shadow-[0_0_10px_#0099FF]"></div>
        </div>
      </section>

      <div className="w-full max-w-md glass-card rounded-xl p-6 flex flex-col gap-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Diagnostic Pipeline</h2>
          <span className="px-3 py-1 bg-neon-mint/10 border border-neon-mint/20 text-neon-mint text-[10px] font-bold rounded-full">AI Core Active</span>
        </div>
        
        <div className="flex flex-col gap-8 relative">
          <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-white/10">
            <motion.div 
              className="w-full bg-neon-mint shadow-[0_0_8px_#00FFC6]"
              initial={{ height: '0%' }}
              animate={{ height: `${(step / 2) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>

          {steps.map((s, i) => {
            const Icon = s.icon;
            const isActive = i === step;
            const isCompleted = i < step;
            return (
              <div key={i} className={`flex items-start gap-4 z-10 transition-opacity duration-300 ${!isActive && !isCompleted ? 'opacity-40' : 'opacity-100'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${
                  isCompleted ? 'bg-neon-mint border-neon-mint text-surface shadow-[0_0_15px_rgba(0,255,198,0.5)]' :
                  isActive ? 'bg-surface-container border-neon-mint text-neon-mint animate-pulse' :
                  'bg-surface-container border-white/10 text-on-surface-variant'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-grow">
                  <h3 className={`font-bold text-sm ${isActive || isCompleted ? 'text-neon-mint' : 'text-white'}`}>{s.title}</h3>
                  {isActive && i === 1 && (
                    <div className="w-full bg-white/5 h-1 rounded-full mt-2 overflow-hidden">
                      <motion.div 
                        className="h-full bg-neon-mint rounded-full"
                        initial={{ width: '0%' }}
                        animate={{ width: '65%' }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                    </div>
                  )}
                  <p className="text-on-surface-variant text-xs mt-1">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

const Results = () => {
  const [activeTab, setActiveTab] = useState('results');

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-32 px-5 max-w-5xl mx-auto"
    >
      <section className="mb-8">
        <div className="relative overflow-hidden rounded-2xl h-64 mb-6 border border-white/10 group">
          <img 
            className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDguIOzLr0ZuKTKpx5u3D3DsFxqi_P21KbexxW2EzWdaI7hHB7tbPqp-ysrbwE39tMxPnHBTshRcjD5ZlbBehcL2HHQW3Ahju4yqctJ1iIE9o4h63tJxrsVwN8kw29-5slifXYG6jenA6OlsT6KduGqjC_iwi8zSMDk27sMbwvcDlnz7k05xE86lW88YxszPwSiq-z5oxrSKFeJ2lFG8MRgUGrkxacbMjUiz7H3-9ORg9OzcsS0sf2kTIzp5zFeJXX_U4zb4xjSBxc"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
          <div className="absolute top-0 left-0 w-full h-[2px] bg-neon-mint shadow-[0_0_15px_#00FFC6] animate-scan pointer-events-none"></div>
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant mb-1 block font-bold">Analysis Target</span>
              <h2 className="text-2xl font-bold text-white tracking-tight">Upper Dermis Scan #842</h2>
            </div>
            <div className="bg-white/5 backdrop-blur-md px-4 py-2 rounded-xl border border-neon-mint/20 flex items-center gap-2">
              <BadgeCheck className="w-5 h-5 text-neon-mint" fill="currentColor" fillOpacity={0.2} />
              <span className="text-xs font-bold text-neon-mint">AI CONFIRMED</span>
            </div>
          </div>
        </div>

        <div className="flex p-1 bg-surface-container rounded-2xl border border-white/10">
          {['results', 'details', 'advice'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 text-center rounded-xl text-sm font-bold capitalize transition-all ${
                activeTab === tab ? 'bg-neon-mint text-surface shadow-lg' : 'text-on-surface-variant hover:text-neon-mint/70'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Severity Card */}
        <div className="md:col-span-8 glass-card rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-severity-medium/10 blur-3xl -mr-16 -mt-16 transition-all group-hover:bg-severity-medium/20"></div>
          <div className="flex flex-col sm:flex-row items-start justify-between mb-8 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-severity-medium/20 border border-severity-medium/30 text-severity-medium mb-4">
                <span className="w-2 h-2 rounded-full bg-severity-medium animate-pulse"></span>
                <span className="text-xs font-bold font-mono">Severity: Medium</span>
              </div>
              <h3 className="text-3xl font-bold text-white mb-2 leading-tight">Professional review advised.</h3>
              <p className="text-sm text-on-surface-variant max-w-lg leading-relaxed">
                The analysis detected irregular border patterns and atypical pigment distribution in the highlighted area. While not definitive, these markers warrant a clinical examination by a specialist.
              </p>
            </div>
            <div className="flex flex-col items-center shrink-0">
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90">
                  <circle className="text-white/10" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeWidth="4"></circle>
                  <circle 
                    className="text-neon-mint drop-shadow-[0_0_8px_#00FFC6]" 
                    cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" 
                    strokeWidth="4"
                    strokeDasharray={2 * Math.PI * 40}
                    strokeDashoffset={(1 - 0.88) * 2 * Math.PI * 40}
                  ></circle>
                </svg>
                <span className="absolute text-xl font-bold text-neon-mint">88%</span>
              </div>
              <span className="text-[10px] font-bold text-on-surface-variant mt-2 tracking-widest uppercase">Confidence</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 pt-6 border-t border-white/10">
            <button className="flex-1 flex items-center justify-center gap-2 py-4 bg-neon-mint text-surface rounded-xl text-sm font-bold hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_15px_rgba(0,255,198,0.3)]">
              <Share2 className="w-4 h-4" />
              Share with Doctor
            </button>
            <button className="px-6 py-4 border border-electric-blue text-electric-blue rounded-xl text-sm font-bold hover:bg-electric-blue/10 transition-all flex items-center justify-center gap-2">
              <Calendar className="w-4 h-4" />
              Book Specialist
            </button>
          </div>
        </div>

        {/* Stats Column */}
        <div className="md:col-span-4 space-y-4">
          <div className="glass-card rounded-2xl p-4 flex items-center justify-between border-l-4 border-l-electric-blue">
            <div>
              <span className="text-[10px] font-bold text-on-surface-variant block tracking-widest mb-1">Symmetry Score</span>
              <span className="text-2xl font-bold text-white">0.42</span>
            </div>
            <div className="w-12 h-12 bg-electric-blue/10 rounded-xl flex items-center justify-center text-electric-blue">
              <Grid className="w-6 h-6" />
            </div>
          </div>
          <div className="glass-card rounded-2xl p-4 flex items-center justify-between border-l-4 border-l-neon-mint">
            <div>
              <span className="text-[10px] font-bold text-on-surface-variant block tracking-widest mb-1">Texture Index</span>
              <span className="text-2xl font-bold text-white">Stable</span>
            </div>
            <div className="w-12 h-12 bg-neon-mint/10 rounded-xl flex items-center justify-center text-neon-mint">
              <Layers className="w-6 h-6" />
            </div>
          </div>
          <div className="glass-card rounded-2xl p-5 border-l-4 border-electric-blue">
            <h4 className="text-xs font-bold text-white mb-3 tracking-widest uppercase">Temporal Shift</h4>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                <div className="w-12 h-12 rounded-xl border-4 border-surface overflow-hidden shadow-xl">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtLAurY1BoRQOEmw7kzFOljGFmqKjlGEtTl-tTsY29ohF5a5V0V9hoyRtank0Pa671Ld1pR2cTxFcexYjeXsSmzyivwlTWTjW_eYsK8tvj323dt-nW0iKfpjjUnIn0GYOJv4ImwShTVpBPzpPEBczsTsN5wkeAesR4sv0LU41bBu-_6Anfd0Ksvvbq31mxox08FJ-PjVEq_CO6nh-tHUBvdGycl4gptNh_CoH1-JWmHiSHQPtesAMkDUQT9l_bBaejNxMKjGPeVD4" className="w-full h-full object-cover" />
                </div>
                <div className="w-12 h-12 rounded-xl border-4 border-surface overflow-hidden shadow-xl">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuejo2u-3YnsORMdlch567x-40VBLqeLQLabDeUFlKv3CStovTkJd2apX0p2GVm4QkJ0X6avn_qXxNi9pUiIHFnr9f91qVh0ggztpbhOUVTTwRQKmQ5lnoIR28Gg8tHNuZoH92Xv4gh7F48zWF89pIcN2LZxWRmoj9roDvS2X0LYmzuU7bQSymw205ma64zJbf-EGf1AnmWKiODR_Jof84zto_ZjXX12al6_aVXizK6AaGIYdhwdyvUctdNwNhIr-tM9PokFaLcSo" className="w-full h-full object-cover" />
                </div>
              </div>
              <span className="text-emerald-400 text-xs font-mono font-bold">+4% Growth</span>
            </div>
          </div>
        </div>

        {/* Bento Bottom */}
        <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: BiotechIcon, color: 'text-neon-mint', label: 'Morphological Analysis', desc: 'Detected atypical nested patterns within the peripheral zone of the epidermal layer.' },
            { icon: Search, color: 'text-electric-blue', label: 'Chromophore Distribution', desc: 'Melanin concentration exceeds standard variance by 12.4% in the upper-left quadrant.' },
            { icon: LineChart, color: 'text-severity-medium', label: 'Risk Probability', desc: 'Comparative neural engine maps this profile to benign nevus with 72% likelihood, 28% dysplastic.' },
          ].map((item, i) => (
            <div key={i} className="glass-card rounded-2xl p-5 hover:border-neon-mint/30 transition-colors group">
              <item.icon className={`w-8 h-8 mb-4 ${item.color} group-hover:scale-110 transition-transform`} />
              <h4 className="text-sm font-bold text-white mb-2">{item.label}</h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const BiotechIcon = (props: any) => <Dna {...props} />;

const SettingsScreen = ({ onBack }: { onBack: () => void }) => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  const SettingItem = ({ icon: Icon, label, value, type = 'chevron', onClick }: any) => (
    <button 
      onClick={onClick}
      className="w-full flex items-center justify-between p-4 glass-card rounded-2xl hover:bg-white/10 transition-all group"
    >
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-on-surface-variant group-hover:text-neon-mint transition-colors">
          <Icon className="w-5 h-5" />
        </div>
        <span className="font-bold text-sm text-white">{label}</span>
      </div>
      {type === 'chevron' && <ChevronRight className="w-4 h-4 text-on-surface-variant" />}
      {type === 'toggle' && (
        <div 
          onClick={(e) => { e.stopPropagation(); onClick(); }}
          className={`w-12 h-6 rounded-full p-1 transition-colors ${value ? 'bg-neon-mint' : 'bg-white/10'}`}
        >
          <div className={`w-4 h-4 bg-white rounded-full transition-transform ${value ? 'translate-x-6' : 'translate-x-0'}`} />
        </div>
      )}
    </button>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pt-24 pb-32 px-5 max-w-2xl mx-auto"
    >
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={onBack}
          className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-on-surface-variant hover:text-neon-mint"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="text-2xl font-bold text-white">Settings</h2>
      </div>

      <div className="space-y-8">
        {/* Profile Card */}
        <section>
          <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em] mb-4 ml-2">Account Profile</h3>
          <div className="glass-card rounded-2xl p-6 flex items-center gap-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-full border-2 border-neon-mint p-1">
                <img 
                  className="w-full h-full rounded-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwyl_5w4cP26b6sx8RvDK8h1cF0iwIxEPC69CGVeAxa-ISlsEyyOrZ_vMckWdpHcAIR1SzUqBwhLnzQvb4MSp6LMe5e73tYYj7A2Nr_B9e37f3BhfZ2z7RJmucBYMe9bx0YQ7J96gjPLvR4LEITQLAwfeRyQ4AL0W31wgpqBGTs7j4PUaKp_Qs_sqIheynodX2bnEJSH7DHFCpF1xxkMcuxiJ0as6ilhen5qektZuCMMupaU_CUUvsK2L6QPZH5NKuGpYFj50TnkM" 
                />
              </div>
              <button className="absolute bottom-0 right-0 w-6 h-6 bg-neon-mint text-surface rounded-full flex items-center justify-center border-2 border-surface">
                <Camera className="w-3 h-3" />
              </button>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">Alex Johnson</h4>
              <p className="text-sm text-on-surface-variant">alex.j@health.ai</p>
              <button className="text-neon-mint text-xs font-bold mt-2 hover:underline">Edit Profile</button>
            </div>
          </div>
        </section>

        {/* Preferences */}
        <section className="space-y-3">
          <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em] mb-4 ml-2">Preferences</h3>
          <SettingItem 
            icon={Bell} 
            label="Push Notifications" 
            value={notifications} 
            type="toggle" 
            onClick={() => setNotifications(!notifications)} 
          />
          <SettingItem 
            icon={Moon} 
            label="Dark Appearance" 
            value={darkMode} 
            type="toggle" 
            onClick={() => setDarkMode(!darkMode)} 
          />
        </section>

        {/* Security & Support */}
        <section className="space-y-3">
          <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em] mb-4 ml-2">Security & Help</h3>
          <SettingItem icon={User} label="Personal Information" />
          <SettingItem icon={Shield} label="Privacy & Security" />
          <SettingItem icon={HelpCircleIcon} label="Help Center" />
        </section>

        {/* Danger Zone */}
        <section className="pt-4">
          <button className="w-full flex items-center gap-4 p-4 rounded-2xl border border-red-500/20 text-red-400 hover:bg-red-500/5 transition-all">
            <LogOut className="w-5 h-5" />
            <span className="font-bold text-sm">Sign Out</span>
          </button>
        </section>
      </div>
    </motion.div>
  );
};

const HelpCircleIcon = (props: any) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [previousScreen, setPreviousScreen] = useState<Screen>('home');

  const navigateTo = (s: Screen) => {
    setPreviousScreen(screen);
    setScreen(s);
  };

  // Background Ambient Decor
  const BackgroundDecor = () => (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
      <div className="absolute top-[10%] -right-24 w-96 h-96 bg-neon-mint/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[20%] -left-24 w-96 h-96 bg-electric-blue/10 blur-[120px] rounded-full"></div>
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface text-on-surface overflow-x-hidden selection:bg-neon-mint/30">
      <BackgroundDecor />
      <TopBar onSettingsClick={() => navigateTo('settings')} />
      
      <main className="min-h-screen">
        <AnimatePresence mode="wait">
          {screen === 'home' && <Home key="home" onStartScan={() => setScreen('scan')} />}
          {screen === 'scan' && <Scanner key="scan" onScanComplete={() => setScreen('analyzing')} />}
          {screen === 'analyzing' && <Analyzing key="analyzing" onComplete={() => setScreen('results')} />}
          {screen === 'results' && <Results key="results" />}
          {screen === 'settings' && <SettingsScreen key="settings" onBack={() => setScreen(previousScreen)} />}
        </AnimatePresence>
      </main>

      <BottomNav currentScreen={screen} setScreen={navigateTo} />
    </div>
  );
}
