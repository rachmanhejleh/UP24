"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Box, Briefcase, Building2, ChevronLeft, Factory, Hammer, Handshake, Truck, User, Zap } from "lucide-react";
import { useRouter, useParams } from "next/navigation";

type UserType = "PRIVAT" | "BUERO" | "INDUSTRIE" | "BEHOERDE" | null;
type Strategy = "DIY" | "FULL_SERVICE" | null;

interface SubOption {
  id: string;
  label: string;
}

const CATEGORIES: { id: UserType; label: string; icon: any; subOptions: SubOption[] }[] = [
  { 
    id: "PRIVAT", label: "Privat", icon: User, 
    subOptions: [
      { id: "singles", label: "Singles" },
      { id: "familien", label: "Familien" },
      { id: "studenten", label: "Studenten" },
      { id: "senioren", label: "Senioren" }
    ] 
  },
  { 
    id: "BUERO", label: "Büro & Gewerbe", icon: Briefcase, 
    subOptions: [
      { id: "klein", label: "Kleine Firmen" },
      { id: "gross", label: "Großbüros" },
      { id: "institutionen", label: "Institutionen" }
    ] 
  },
  { 
    id: "INDUSTRIE", label: "Industrie", icon: Factory, 
    subOptions: [
      { id: "fabriken", label: "Fabriken" },
      { id: "anlagen", label: "Industrieanlagen" }
    ] 
  },
  { 
    id: "BEHOERDE", label: "Behörden & Militär", icon: Building2, 
    subOptions: [
      { id: "beamte", label: "Beamte" },
      { id: "militaer", label: "Bundeswehr" }
    ] 
  }
];

export function MovingFunnelWizard() {
  const router = useRouter();
  const params = useParams();
  const country = params.country as string || "DE";

  const [step, setStep] = useState<number>(1);
  const [userType, setUserType] = useState<UserType>(null);
  const [userSubType, setUserSubType] = useState<string | null>(null);
  const [strategy, setStrategy] = useState<Strategy>(null);

  // Direction for framer-motion variants
  const [direction, setDirection] = useState(1);

  const nextStep = (newDirection = 1) => {
    setDirection(newDirection);
    setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setDirection(-1);
    setStep((prev) => prev - 1);
  };

  const isB2B = userType === "BUERO" || userType === "INDUSTRIE" || userType === "BEHOERDE";

  const variants = {
    enter: (direction: number) => {
      return {
        x: direction > 0 ? 50 : -50,
        opacity: 0
      };
    },
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => {
      return {
        zIndex: 0,
        x: direction < 0 ? 50 : -50,
        opacity: 0
      };
    }
  };

  return (
    <div className="glass-panel p-8 md:p-12 rounded-[2.5rem] border border-white/50 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_0_50px_rgba(0,229,255,0.05)] relative overflow-hidden bg-white/60 dark:bg-[#111]/80 backdrop-blur-2xl min-h-[550px] flex flex-col justify-center">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-neon-blue)]/20 rounded-full blur-[80px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--color-neon-purple)]/20 rounded-full blur-[80px] pointer-events-none"></div>

      {step > 1 && (
         <button onClick={prevStep} className="absolute top-8 left-8 text-sm font-bold text-gray-500 hover:text-black dark:hover:text-white flex items-center gap-2 transition-colors z-20">
            <ChevronLeft className="w-4 h-4"/> Zurück
         </button>
      )}

      <div className="relative z-10 w-full max-w-2xl mx-auto flex-1">
        <AnimatePresence mode="wait" custom={direction}>

          {/* STEP 1: Wer zieht um? */}
          {step === 1 && (
            <motion.div
              key="step1"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="space-y-8"
            >
              <div className="text-center">
                 <h2 className="text-3xl md:text-5xl font-extrabold text-black dark:text-white mb-4">
                   Wer zieht um?
                 </h2>
                 <p className="text-lg text-gray-600 dark:text-gray-400">
                   Wählen Sie Ihr Profil, damit wir Ihren Umzug intelligent planen können.
                 </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {CATEGORIES.map((cat) => {
                   const isActive = userType === cat.id;
                   const Icon = cat.icon;
                   return (
                     <div key={cat.id} className="space-y-2">
                       <button 
                         onClick={() => {
                           setUserType(cat.id);
                           setUserSubType(null); // Reset subtype on new category
                         }}
                         className={`w-full p-6 text-left rounded-2xl border transition-all duration-300 flex items-center gap-4 group ${
                           isActive 
                             ? 'bg-white dark:bg-black/50 border-[var(--color-neon-cyan)] shadow-[0_0_20px_rgba(0,229,255,0.2)]' 
                             : 'glass-panel border-gray-200 dark:border-white/10 hover:border-[var(--color-neon-blue)]/50 hover:bg-white/50 dark:hover:bg-black/20'
                         }`}
                       >
                          <div className={`p-3 rounded-xl transition-colors ${
                            isActive ? 'bg-[var(--color-neon-cyan)]/20 text-[var(--color-neon-cyan)]' : 'bg-black/5 dark:bg-white/10 text-gray-500 group-hover:text-[var(--color-neon-blue)] group-hover:bg-[var(--color-neon-blue)]/10'
                          }`}>
                             <Icon className="w-6 h-6" />
                          </div>
                          <span className={`text-lg font-bold ${isActive ? 'text-black dark:text-white' : 'text-gray-600 dark:text-gray-300'}`}>
                             {cat.label}
                          </span>
                       </button>

                       {/* Sub-Options Reveal */}
                       <AnimatePresence>
                         {isActive && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                               <div className="p-3 bg-black/5 dark:bg-white/5 rounded-xl border border-black/5 dark:border-white/5 flex flex-wrap gap-2 mt-2">
                                  {cat.subOptions.map((sub) => (
                                     <button 
                                       key={sub.id}
                                       onClick={() => setUserSubType(sub.id)}
                                       className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                                         userSubType === sub.id 
                                            ? 'bg-[var(--color-neon-cyan)] text-black shadow-[0_0_10px_rgba(0,229,255,0.4)]' 
                                            : 'bg-white/50 dark:bg-black/30 border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white hover:border-[var(--color-neon-cyan)]/50'
                                       }`}
                                     >
                                        {sub.label}
                                     </button>
                                  ))}
                               </div>
                            </motion.div>
                         )}
                       </AnimatePresence>
                     </div>
                   )
                 })}
              </div>

              <div className="flex justify-end pt-4">
                 <button 
                   disabled={!userType || !userSubType}
                   onClick={() => nextStep(1)}
                   className="px-8 py-4 rounded-xl font-bold bg-[var(--color-neon-blue)] text-black hover:neon-glow hover:bg-cyan-300 transition-all text-lg flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
                 >
                   Weiter <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                 </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Wie möchten Sie umziehen? */}
          {step === 2 && (
            <motion.div
              key="step2"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="space-y-8"
            >
              <div className="text-center">
                 <h2 className="text-3xl md:text-5xl font-extrabold text-black dark:text-white mb-4">
                   Wie möchten Sie umziehen?
                 </h2>
                 <p className="text-lg text-gray-600 dark:text-gray-400">
                   Entscheiden Sie sich für die Strategie, die am besten zu Ihrem Budget und Zeitplan passt.
                 </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {/* DIY Card */}
                 <button
                    onClick={() => {
                        setStrategy("DIY");
                        setTimeout(() => nextStep(1), 300);
                    }}
                    className={`glass-panel p-8 rounded-2xl border text-left transition-all duration-300 group ${
                        strategy === "DIY" 
                           ? 'border-[var(--color-neon-purple)] shadow-[0_0_30px_rgba(188,19,254,0.2)] bg-white dark:bg-black/50' 
                           : 'border-white/50 dark:border-white/10 hover:border-[var(--color-neon-purple)]/50 hover:bg-white/60 dark:hover:bg-black/30'
                    }`}
                 >
                    <div className="w-16 h-16 rounded-2xl bg-[var(--color-neon-purple)]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                       <Hammer className="w-8 h-8 text-[var(--color-neon-purple)]" />
                    </div>
                    <h3 className="text-2xl font-bold text-black dark:text-white mb-3">In Eigenregie (DIY)</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                       Transporter mieten, Kartons shoppen und selbst anpacken. Wir unterstützen Sie mit unserer smarten Checkliste.
                    </p>
                 </button>

                 {/* Full Service Card */}
                 <button
                    onClick={() => {
                        setStrategy("FULL_SERVICE");
                        setTimeout(() => nextStep(1), 300);
                    }}
                    className={`glass-panel p-8 rounded-2xl border text-left transition-all duration-300 group ${
                        strategy === "FULL_SERVICE" 
                           ? 'border-[var(--color-neon-cyan)] shadow-[0_0_30px_rgba(0,229,255,0.2)] bg-white dark:bg-black/50' 
                           : 'border-white/50 dark:border-white/10 hover:border-[var(--color-neon-cyan)]/50 hover:bg-white/60 dark:hover:bg-black/30'
                    }`}
                 >
                    <div className="w-16 h-16 rounded-2xl bg-[var(--color-neon-cyan)]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                       <Truck className="w-8 h-8 text-[var(--color-neon-cyan)]" />
                    </div>
                    <h3 className="text-2xl font-bold text-black dark:text-white mb-3">Komplett-Service</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                       Zurücklehnen! Unsere geprüften Profi-Firmen übernehmen alles: Vom Einpacken bis zum Möbelaufbau.
                    </p>
                 </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Router End Result */}
          {step === 3 && (
            <motion.div
              key="step3"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="py-6"
            >
               {isB2B ? (
                 <div className="text-center glass-panel p-10 rounded-3xl border border-[var(--color-neon-blue)]/30 bg-blue-500/5 shadow-[0_0_40px_rgba(0,100,255,0.1)]">
                    <Building2 className="w-16 h-16 text-[var(--color-neon-blue)] mx-auto mb-6" />
                    <h2 className="text-3xl font-extrabold text-black dark:text-white mb-4">Business & Gewerbe Umzug</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-lg mx-auto">
                       Für gewerbliche Umzüge wie Büros oder Industrieanlagen bieten wir maßgeschneiderte Lösungen und Festpreise.
                    </p>
                    <button className="px-8 py-4 rounded-xl font-bold bg-[var(--color-neon-blue)] text-black hover:neon-glow hover:bg-cyan-300 transition-all text-lg mx-auto flex items-center gap-2">
                       Kostenlosen Vor-Ort-Termin vereinbaren <ArrowRight className="w-5 h-5" />
                    </button>
                 </div>
               ) : (
                 <div className="space-y-4">
                    <h3 className="text-2xl md:text-3xl font-bold text-black dark:text-white mb-6 text-center">Wie detailliert möchten Sie planen?</h3>
                    
                    {/* Option 1: Schnell */}
                    <button 
                      onClick={() => router.push(`/${country}/planer/schnell`)}
                      className="w-full text-left glass-panel p-5 rounded-2xl border border-black/10 dark:border-white/10 hover:border-[var(--color-neon-blue)]/50 hover:bg-black/5 dark:hover:bg-white/5 transition-all group flex items-start gap-4"
                    >
                      <div className="bg-[var(--color-neon-blue)]/10 p-3 rounded-xl text-[var(--color-neon-blue)] group-hover:scale-110 transition-transform">
                        <Zap className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-black dark:text-white text-lg">Schnell-Planer</h4>
                        <p className="text-sm text-gray-500 mt-1">Für ein Basis-Profil. Ideal für den {userSubType || "Privatumzug"}. Transporter oder Kartons buchen.</p>
                      </div>
                    </button>

                    {/* Option 2: Detail (AdvancedSmartPlanner) */}
                    <button 
                      onClick={() => router.push(`/${country}/planer/detail`)}
                      className="w-full text-left glass-panel p-5 rounded-2xl border border-[var(--color-neon-purple)]/30 hover:shadow-[0_0_20px_rgba(138,43,226,0.3)] hover:bg-black/5 dark:hover:bg-white/5 transition-all group flex items-start gap-4"
                    >
                      <div className="bg-[var(--color-neon-purple)]/10 p-3 rounded-xl text-[var(--color-neon-purple)] group-hover:scale-110 transition-transform">
                        <Box className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-black dark:text-white text-lg flex items-center gap-2">Detail-Planer <span className="bg-[var(--color-neon-purple)] text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-full">Dashboard</span></h4>
                        <p className="text-sm text-gray-500 mt-1">Smarte Checklisten, PDF-Generierung und 37 maßgeschneiderte Aufgaben für den perfekten Masterplan.</p>
                      </div>
                    </button>

                    {/* Option 3: Experte */}
                    <button 
                      onClick={() => router.push(`/${country}/planer/experte`)}
                      className="w-full text-left glass-panel p-5 rounded-2xl border border-[var(--color-neon-cyan)]/30 hover:shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:bg-black/5 dark:hover:bg-white/5 transition-all group flex items-start gap-4 relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-16 h-16 bg-[var(--color-neon-cyan)]/10 rounded-full blur-xl"></div>
                      <div className="bg-[var(--color-neon-cyan)]/10 p-3 rounded-xl text-[var(--color-neon-cyan)] group-hover:scale-110 transition-transform z-10">
                        <Handshake className="w-6 h-6" />
                      </div>
                      <div className="z-10 relative">
                        <h4 className="font-bold text-black dark:text-white text-lg">Vor-Ort Experte</h4>
                        <p className="text-sm text-gray-500 mt-1">Ein Experte kommt kostenlos vorbei. Wir planen Ihren {strategy === "DIY" ? "Teil-Umzug" : "Komplett-Umzug"} 100% stressfrei.</p>
                      </div>
                    </button>
                 </div>
               )}
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
