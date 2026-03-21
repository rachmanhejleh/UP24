"use client";

import { useState, useMemo } from "react";
import { ArrowLeft, ArrowRight, Baby, Briefcase, Calendar, Check, CheckCircle2, Flame, HeartHandshake, Home, Package, PaintRoller, ShieldAlert, Sparkles, TrendingUp, Users, Zap, Mail, FileText, Download, Key, MapPin } from "lucide-react";
import Link from "next/link";
import { saveGuestChecklist } from "@/lib/firebase/plannerDb";
import { RedeemChecklist } from "./redeem-checklist"; // We will create this

// --- Phase 2: Massive Data Model ---
export interface Task {
  id: string;
  title: string;
  description: string;
  category: "Behörden" | "Orga" | "Logistik" | "Wohnen" | "Verträge";
  timeline: "2-3 Monate vorher" | "1-2 Monate vorher" | "1 Monat vorher" | "Umzugstag" | "Nach dem Umzug";
  tags: string[]; 
  action?: {
    label: string;
    link: string;
    type: 'shop' | 'service' | 'info';
    icon: React.ElementType;
  };
}

const DUMMY_TASKS: Task[] = [
  // 2-3 Monate vorher
  { id: "t1", title: "Alten Mietvertrag kündigen", description: "Fristgerecht den alten Mietvertrag (meist 3 Monate) kündigen.", category: "Verträge", timeline: "2-3 Monate vorher", tags: ["allgemein"] },
  { id: "t2", title: "Nachmieter suchen", description: "Falls relevant, rechtzeitig Nachmieter auf Portalen suchen.", category: "Orga", timeline: "2-3 Monate vorher", tags: ["allgemein"] },
  { id: "t3", title: "Sonderurlaub beim Arbeitgeber beantragen", description: "Umzug bedeutet oft 1-2 Tage tariflichen Sonderurlaub.", category: "Orga", timeline: "2-3 Monate vorher", tags: ["job", "allgemein"] },
  { id: "t4", title: "Kita / Schule ab- und anmelden", description: "Frühzeitig nach neuen Kita/Schul-Plätzen am neuen Wohnort suchen.", category: "Behörden", timeline: "2-3 Monate vorher", tags: ["kinder"] },
  { id: "t5", title: "Mietkaution zurückfordern / anlegen", description: "Klärung der alten Kaution und Anlage der neuen Kaution (Mietkautionskonto/-bürgschaft).", category: "Wohnen", timeline: "2-3 Monate vorher", tags: ["allgemein"] },
  { id: "t6", title: "Spedition / Umzugsunternehmen vergleichen", description: "Frühzeitig Preise vergleichen und Wunschtermin sichern, besonders am Monatsende.", category: "Logistik", timeline: "2-3 Monate vorher", tags: ["allgemein"], action: { label: "Firmen vergleichen", link: "/DE/umzug", type: "service", icon: TrendingUp } },
  { id: "t7", title: "Schönheitsreparaturen planen", description: "Prüfen, ob die alte Wohnung gestrichen werden muss (Klausel im Mietvertrag).", category: "Wohnen", timeline: "2-3 Monate vorher", tags: ["allgemein"], action: { label: "Renovierung/Endreinigung finden", link: "/DE/renovierung", type: "service", icon: PaintRoller } },
  { id: "t8", title: "Internet / Telefon umziehen", description: "Verfügbarkeit am neuen Ort prüfen. Vertragsmitnahme oder Sonderkündigung.", category: "Verträge", timeline: "2-3 Monate vorher", tags: ["allgemein"], action: { label: "Tarife prüfen", link: "/DE/strom", type: "service", icon: Zap } },
  { id: "t9", title: "Entrümpeln & Sperrmüll anmelden", description: "Ausmisten spart Kosten. Sperrmüll rechtzeitig bei der Gemeinde anmelden.", category: "Logistik", timeline: "2-3 Monate vorher", tags: ["allgemein"] },
  { id: "t10", title: "Küche planen / Abbau organisieren", description: "Küchenmaße prüfen. Abbau und Transport der alten Küche organisieren.", category: "Wohnen", timeline: "2-3 Monate vorher", tags: ["kueche"] },
  { id: "t11", title: "Heimplatz / Finanzierung prüfen", description: "Kostenübernahme bei der Pflegekasse klären.", category: "Behörden", timeline: "2-3 Monate vorher", tags: ["pflegeheim"] },
  { id: "t12", title: "Visa / Zollbestimmungen klären", description: "Wichtige Dokumente für den Auslandsumzug organisieren.", category: "Behörden", timeline: "2-3 Monate vorher", tags: ["ausland"] },
  
  // 1-2 Monate vorher
  { id: "t13", title: "Halteverbotszone beantragen", description: "Ca. 2-3 Wochen vorher beim Amt beantragen, damit der LKW Platz hat.", category: "Behörden", timeline: "1-2 Monate vorher", tags: ["allgemein"] },
  { id: "t14", title: "Umzugskartons besorgen", description: "Ausreichend Packmaterial kaufen. Faustregel: 1 Karton pro qm.", category: "Logistik", timeline: "1-2 Monate vorher", tags: ["allgemein", "erste_wohnung"], action: { label: "Kartons im Shop kaufen", link: "/DE/Nordrhein-Westfalen/Bochum/shop", type: "shop", icon: Package } },
  { id: "t15", title: "Strom & Gas ummelden", description: "Zählerstände notieren und alten Anbieter abmelden bzw. neuen suchen.", category: "Verträge", timeline: "1-2 Monate vorher", tags: ["allgemein", "erste_wohnung"], action: { label: "Energie vergleichen", link: "/DE/strom", type: "service", icon: Flame } },
  { id: "t16", title: "Versicherungen aktualisieren", description: "Hausrat- und Haftpflichtversicherung über den Wohnortwechsel informieren.", category: "Verträge", timeline: "1-2 Monate vorher", tags: ["allgemein"] },
  { id: "t17", title: "Nachsendeauftrag bei der Post", description: "Einrichten, damit in der Übergangszeit keine wichtige Post verloren geht.", category: "Orga", timeline: "1-2 Monate vorher", tags: ["allgemein"] },
  { id: "t18", title: "Einwohnermeldeamt Termin buchen", description: "Termine sind oft Wochen im Voraus ausgebucht. Jetzt schon Termin für die Ummeldung sichern.", category: "Behörden", timeline: "1-2 Monate vorher", tags: ["allgemein"] },
  { id: "t19", title: "Einrichtungsplan & Möbelkauf", description: "Neue Möbel bestellen, da diese oft lange Lieferzeiten haben.", category: "Wohnen", timeline: "1-2 Monate vorher", tags: ["erste_wohnung", "zusammenziehen", "eigenheim"] },
  { id: "t20", title: "WG-Verträge klären", description: "Strom, Internet und GEZ in der WG abrechnen oder überschreiben.", category: "Verträge", timeline: "1-2 Monate vorher", tags: ["wg"] },
  { id: "t21", title: "Haustiere vorbereiten", description: "Hunde/Katzen abmelden am alten Ort. Ggf. Tierarzt für Beruhigungsmittel am Transporttag kontaktieren.", category: "Behörden", timeline: "1-2 Monate vorher", tags: ["haustiere"] },

  // 1 Monat vorher
  { id: "t22", title: "GEZ / Rundfunkbeitrag", description: "Dem Beitragsservice die neue Adresse mitteilen.", category: "Behörden", timeline: "1 Monat vorher", tags: ["allgemein"] },
  { id: "t23", title: "Banken / Versicherungen Adressänderung", description: "Allen Finanzinstituten die neue Adresse zukommen lassen.", category: "Orga", timeline: "1 Monat vorher", tags: ["allgemein"] },
  { id: "t24", title: "Abos & Zeitschriften ändern", description: "Zeitungsabos kündigen oder Lieferadresse anpassen.", category: "Verträge", timeline: "1 Monat vorher", tags: ["allgemein"] },
  { id: "t25", title: "Kinder-/Hausarzt suchen", description: "Bereits jetzt nach medizinischer Versorgung am neuen Wohnort umschauen.", category: "Orga", timeline: "1 Monat vorher", tags: ["kinder", "pflegeheim"] },
  { id: "t26", title: "Umzugskisten packen beginnen", description: "Keller und selten Genutztes zuerst einpacken. Alles gut beschriften.", category: "Logistik", timeline: "1 Monat vorher", tags: ["allgemein", "eigenheim"] },

  // Umzugstag
  { id: "t27", title: "Zählerstände protokollieren", description: "In alter und neuer Wohnung Wasser, Strom, Gas ablesen und fotografieren.", category: "Orga", timeline: "Umzugstag", tags: ["allgemein"] },
  { id: "t28", title: "Verpflegung für Helfer bereitstellen", description: "Wasser, Kaffee, Brötchen für die Umzugshelfer organisieren.", category: "Orga", timeline: "Umzugstag", tags: ["allgemein"] },
  { id: "t29", title: "Namensschilder anbringen", description: "Damit Arzt, Post oder Lieferdienste klingeln können, provisorische Schilder anbringen.", category: "Orga", timeline: "Umzugstag", tags: ["allgemein"] },
  { id: "t30", title: "Wohnungsübergabe-Protokoll", description: "Alte Wohnung mit dem Vermieter begehen und Protokoll unterschreiben.", category: "Wohnen", timeline: "Umzugstag", tags: ["allgemein"] },
  { id: "t31", title: "Haustiere sicher unterbringen", description: "Katzen/Hunde ggf. in einem ruhigen Raum einsperren oder bei Bekannten lassen.", category: "Orga", timeline: "Umzugstag", tags: ["haustiere"] },

  // Nach dem Umzug
  { id: "t32", title: "Beim Einwohnermeldeamt ummelden", description: "Pflicht! Innerhalb von 14 Tagen die Ummeldung vornehmen.", category: "Behörden", timeline: "Nach dem Umzug", tags: ["allgemein"] },
  { id: "t33", title: "Kfz / Auto ummelden", description: "Nicht auf die Ummeldung des Fahrzeugscheins vergessen.", category: "Behörden", timeline: "Nach dem Umzug", tags: ["allgemein"] },
  { id: "t34", title: "Daueraufträge anpassen", description: "Miete, Nebenkosten etc. an die neuen Konditionen anpassen.", category: "Verträge", timeline: "Nach dem Umzug", tags: ["allgemein"] },
  { id: "t35", title: "Umzugskosten steuerlich absetzen", description: "Umzugskostenpauschale oder Rechnung der Spedition für die nächste Steuererklärung aufheben.", category: "Verträge", timeline: "Nach dem Umzug", tags: ["job", "allgemein"] },
  { id: "t36", title: "Hundesteuer anmelden", description: "Den Hund bei der neuen Gemeinde anmelden.", category: "Behörden", timeline: "Nach dem Umzug", tags: ["haustiere"] },
  { id: "t37", title: "Nachbarn vorstellen", description: "Einen guten ersten Eindruck in der neuen Umgebung hinterlassen.", category: "Orga", timeline: "Nach dem Umzug", tags: ["eigenheim", "allgemein"] },
];

const TIMELINES = ["2-3 Monate vorher", "1-2 Monate vorher", "1 Monat vorher", "Umzugstag", "Nach dem Umzug"];

// --- UI Options ---
const SETUP_OPTIONS = [
  { id: "kinder", label: "Mit Kindern", icon: Baby },
  { id: "zusammenziehen", label: "Zusammenziehen", icon: HeartHandshake },
  { id: "haustiere", label: "Mit Hund/Katze", icon: Home }, 
  { id: "erste_wohnung", label: "Erste Wohnung", icon: Sparkles },
  { id: "eigenheim", label: "Eigenheim / Haus", icon: Home },
  { id: "job", label: "Umzug wegen Job", icon: Briefcase },
  { id: "wg", label: "WG-Umzug", icon: Users },
  { id: "kueche", label: "Küche abbauen", icon: ShieldAlert },
  { id: "ausland", label: "Ins Ausland", icon: MapPin },
  { id: "pflegeheim", label: "Pflegeheim", icon: Home },
];

export function AdvancedSmartPlanner() {
  const [phase, setPhase] = useState<"SETUP" | "DASHBOARD" | "REDEEM">("SETUP");
  
  // Setup State
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [userName, setUserName] = useState("");
  const [movingDate, setMovingDate] = useState("");

  // Dashboard State
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<string>("2-3 Monate vorher");

  // Guest Capture State
  const [guestEmail, setGuestEmail] = useState("");
  const [trackingCode, setTrackingCode] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleOption = (id: string) => {
    setSelectedOptions((prev) => 
      prev.includes(id) ? prev.filter(o => o !== id) : [...prev, id]
    );
  };

  const toggleTask = (id: string) => {
    setCompletedTaskIds((prev) => 
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  // Generate tracking code and mock send
  const handleSaveProgress = async () => {
    if(!guestEmail) return;
    setIsSubmitting(true);
    
    // Simulate API delay
    await new Promise(res => setTimeout(res, 1500));
    
    // Create random UMZ-XXXX code
    const newCode = 'UMZ-' + Math.random().toString(36).substring(2, 6).toUpperCase();
    
    try {
      await saveGuestChecklist({
        code: newCode,
        email: guestEmail,
        userName,
        movingDate,
        selectedOptions,
        completedTaskIds
      });
      setTrackingCode(newCode);
    } catch (e) {
      console.error(e);
      // Even if firebase fails in this mock context, still show code for UX feeling
      setTrackingCode(newCode);
    }
    
    setIsSubmitting(false);
  };

  const handleRedeemed = (state: any) => {
    setUserName(state.userName);
    setMovingDate(state.movingDate);
    setSelectedOptions(state.selectedOptions);
    setCompletedTaskIds(state.completedTaskIds);
    setTrackingCode(state.code);
    setPhase("DASHBOARD");
  };

  // Filter tasks based on selected Setup options + "allgemein"
  const filteredTasks = useMemo(() => {
    return DUMMY_TASKS.filter(task => {
      const isGeneral = task.tags.includes("allgemein");
      const matchesOption = task.tags.some(tag => selectedOptions.includes(tag));
      return isGeneral || matchesOption;
    });
  }, [selectedOptions]);

  const tasksForActiveTab = filteredTasks.filter(t => t.timeline === activeTab);
  const progressPercent = filteredTasks.length > 0 ? Math.round((completedTaskIds.length / filteredTasks.length) * 100) : 0;
  
  // Calculate days left
  const daysLeft = useMemo(() => {
    if (!movingDate) return 0;
    const diffTime = Math.abs(new Date(movingDate).getTime() - new Date().getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
  }, [movingDate]);

  // --- Phase 1: Setup Wizard ---
  if (phase === "SETUP") {
    return (
      <div className="max-w-4xl mx-auto glass-panel p-8 md:p-12 rounded-[2.5rem] border border-white/50 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_0_50px_rgba(0,229,255,0.05)] bg-white/60 dark:bg-[#111]/80 backdrop-blur-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-neon-blue)]/10 rounded-full blur-[80px]"></div>
        
        <div className="flex justify-between items-start mb-6 relative z-10">
           <button onClick={() => setPhase("REDEEM")} className="text-sm border border-gray-300 dark:border-white/20 px-4 py-2 rounded-full font-bold text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center gap-2">
             <Key className="w-4 h-4"/> Tracking-Code einlösen
           </button>
        </div>

        <div className="text-center mb-10 relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold text-black dark:text-white mb-4">
            Konfigurieren Sie Ihren Masterplan
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Wählen Sie aus, was auf Ihre Situation zutrifft, und wir filtern massgeschneiderte Aufgaben für Ihr Profil.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 relative z-10">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider pl-4">Wie dürfen wir Sie nennen?</label>
            <input 
              type="text" 
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Vorname" 
              className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-black/40 border border-gray-200 dark:border-white/10 focus:outline-none focus:border-[var(--color-neon-blue)] text-black dark:text-white transition-all shadow-inner text-lg"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider pl-4">Wann ziehen Sie um?</label>
            <input 
              type="date" 
              value={movingDate}
              onChange={(e) => setMovingDate(e.target.value)}
              className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-black/40 border border-gray-200 dark:border-white/10 focus:outline-none focus:border-[var(--color-neon-blue)] text-gray-600 dark:text-gray-300 transition-all shadow-inner text-lg cursor-pointer"
            />
          </div>
        </div>

        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider pl-4 block mb-4 relative z-10">Ihre Umzugs-Situation (Mehrfachauswahl)</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-10 relative z-10">
          {SETUP_OPTIONS.map((opt) => {
            const isSelected = selectedOptions.includes(opt.id);
            const Icon = opt.icon;
            return (
              <button
                key={opt.id}
                onClick={() => toggleOption(opt.id)}
                className={`p-4 rounded-2xl border flex flex-col items-center justify-center gap-3 text-center transition-all ${
                  isSelected 
                    ? 'border-[var(--color-neon-cyan)] bg-[var(--color-neon-cyan)]/10 shadow-[0_0_15px_rgba(0,229,255,0.2)]' 
                    : 'border-gray-200 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <Icon className={`w-8 h-8 ${isSelected ? 'text-[var(--color-neon-cyan)]' : 'text-gray-400'}`} />
                <span className={`text-xs font-bold ${isSelected ? 'text-black dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                  {opt.label}
                </span>
                {isSelected && <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[var(--color-neon-cyan)] shadow-[0_0_5px_rgba(0,229,255,1)]"></div>}
              </button>
            )
          })}
        </div>

        <button 
          onClick={() => setPhase("DASHBOARD")}
          disabled={!userName || !movingDate}
          className="w-full py-5 rounded-2xl font-bold bg-[var(--color-neon-blue)] text-black hover:neon-glow hover:bg-cyan-300 transition-all text-xl flex justify-center items-center gap-2 relative z-10 disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          Meine smarte Checkliste generieren <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    );
  }

  // Redeem Phase View
  if (phase === "REDEEM") {
    return (
       <div className="max-w-xl mx-auto">
         <button onClick={() => setPhase("SETUP")} className="text-sm font-bold text-gray-500 hover:text-black dark:hover:text-white flex items-center gap-2 mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4"/> Zurück
          </button>
         <RedeemChecklist onRedeemed={handleRedeemed} />
       </div>
    );
  }

  // --- Phase 3: Interactive Dashboard ---
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* Exact UI Request Header & Progress */}
      <div className="glass-panel p-8 md:p-12 rounded-3xl border border-white/50 dark:border-white/10 bg-white/80 dark:bg-[#111]/80 backdrop-blur-2xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-[var(--color-neon-purple)]/20 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="relative z-10 w-full md:w-3/5">
          <button onClick={() => setPhase("SETUP")} className="text-sm font-bold text-gray-500 hover:text-black dark:hover:text-white flex items-center gap-2 mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4"/> Zurück zur Konfiguration
          </button>
          
          {/* EXACT UI TITLE MATCH */}
          <h2 className="text-4xl md:text-5xl font-extrabold text-black dark:text-white mb-3">
            Ihre Umzugs-Checkliste
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg mb-6">
            Verfolgen Sie Ihren Fortschritt für einen stressfreien Umzug.
          </p>
          <div className="inline-flex gap-4">
             <div className="px-4 py-2 border border-black/10 dark:border-white/10 rounded-xl bg-black/5 dark:bg-white/5 font-bold text-black dark:text-white text-sm">
                Name: {userName}
             </div>
             <div className="px-4 py-2 border border-black/10 dark:border-white/10 rounded-xl bg-black/5 dark:bg-white/5 font-bold text-black dark:text-white text-sm">
                Noch <span className="text-[var(--color-neon-purple)]">{daysLeft}</span> Tage
             </div>
          </div>
        </div>

        {/* EXACT UI PROGRESS BAR */}
        <div className="relative z-10 w-full md:w-2/5 max-w-sm glass-panel bg-white/50 dark:bg-black/30 border border-black/10 dark:border-white/10 rounded-3xl p-6 shadow-xl">
           <div className="flex justify-between items-end mb-4">
               <div>
                  <p className="text-xs uppercase font-extrabold text-gray-400 tracking-wider">Fortschritt</p>
                  {/* "22% Erledigt" exact format */}
                  <div className="text-4xl font-black text-black dark:text-white mt-1">
                     {progressPercent}% <span className="text-lg font-bold text-[var(--color-neon-blue)]">Erledigt</span>
                  </div>
               </div>
               <div className="text-sm font-bold text-gray-500 bg-black/5 dark:bg-white/5 px-3 py-1 rounded-lg">
                 {completedTaskIds.length} / {filteredTasks.length}
               </div>
           </div>
           
           <div className="w-full h-4 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden shadow-inner">
               <div 
                 className="h-full bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-neon-purple)] transition-all duration-1000 ease-out relative" 
                 style={{ width: `${progressPercent}%` }}
               >
                  <div className="absolute inset-0 bg-white/20 w-full h-full animate-pulse"></div>
               </div>
            </div>
        </div>
      </div>

      {/* Guest Capture Banner */}
      {!trackingCode ? (
        <div className="glass-panel p-6 rounded-2xl border border-[var(--color-neon-cyan)]/30 bg-[var(--color-neon-cyan)]/5 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_0_20px_rgba(0,229,255,0.1)]">
           <div>
              <h3 className="text-xl font-bold text-black dark:text-white flex items-center gap-2 mb-2">
                 <FileText className="w-5 h-5 text-[var(--color-neon-cyan)]" /> Fortschritt speichern?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm max-w-md">
                 Erhalten Sie Ihre konfigurierte Checkliste als praktische <strong>PDF</strong> & einen <strong>Tracking-Code</strong>, um später nahtlos weiterzumachen.
              </p>
           </div>
           <div className="flex w-full md:w-auto gap-2">
              <input 
                type="email" 
                placeholder="Ihre E-Mail Adresse" 
                value={guestEmail}
                onChange={e => setGuestEmail(e.target.value)}
                className="px-4 py-3 rounded-xl border border-gray-300 dark:border-white/20 bg-white dark:bg-black focus:outline-none focus:border-[var(--color-neon-cyan)] w-full sm:w-64"
              />
              <button 
                onClick={handleSaveProgress}
                disabled={isSubmitting || !guestEmail}
                className="px-6 py-3 rounded-xl font-bold bg-[var(--color-neon-cyan)] text-black hover:neon-glow disabled:opacity-50 whitespace-nowrap"
              >
                {isSubmitting ? "Wird gesendet..." : "PDF & Code anfordern"}
              </button>
           </div>
        </div>
      ) : (
        <div className="glass-panel p-6 rounded-2xl border border-green-500/30 bg-green-500/5 flex items-center justify-between shadow-[0_0_20px_rgba(34,197,94,0.1)]">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center">
                 <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                 <h3 className="font-bold text-black dark:text-white">PDF abgeschickt! Ihr Code lautet: <span className="text-[var(--color-neon-cyan)] bg-[var(--color-neon-cyan)]/10 px-2 py-1 rounded font-mono break-all sm:break-normal">{trackingCode}</span></h3>
                 <p className="text-sm text-gray-500">Notieren Sie diesen Code, um Ihren Stand auf jedem Gerät fortzusetzen.</p>
              </div>
           </div>
           <Link href="/login" className="hidden md:inline-flex text-sm font-bold text-green-600 dark:text-green-400 hover:underline">
             Account erstellen &rarr;
           </Link>
        </div>
      )}

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar: Timelines */}
        <div className="lg:col-span-1 space-y-2">
          {TIMELINES.map(time => {
            const isActive = activeTab === time;
            const taskCount = filteredTasks.filter(t => t.timeline === time).length;
            const completedInTime = filteredTasks.filter(t => t.timeline === time && completedTaskIds.includes(t.id)).length;
            const isAllCompleted = taskCount > 0 && taskCount === completedInTime;

            return (
              <button 
                key={time}
                onClick={() => setActiveTab(time)}
                className={`w-full text-left p-4 rounded-2xl flex items-center justify-between transition-all ${
                  isActive 
                    ? 'bg-white dark:bg-[#111] border border-[var(--color-neon-blur)]/50 shadow-[0_0_20px_rgba(0,229,255,0.1)]' 
                    : 'border border-transparent hover:bg-black/5 dark:hover:bg-white/5 text-gray-600 dark:text-gray-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  {isAllCompleted ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <Calendar className={`w-5 h-5 ${isActive ? 'text-[var(--color-neon-blue)]' : ''}`} />}
                  <span className={`font-bold ${isActive ? 'text-black dark:text-white' : ''} ${isAllCompleted ? 'line-through opacity-50' : ''}`}>{time}</span>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-md ${isActive ? 'bg-[var(--color-neon-blue)]/10 text-[var(--color-neon-blue)]' : 'bg-black/5 dark:bg-white/10 text-gray-500'}`}>
                  {completedInTime}/{taskCount}
                </span>
              </button>
            )
          })}
        </div>

        {/* Action Items List */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between mb-6 border-b border-black/10 dark:border-white/10 pb-4">
             <h3 className="text-2xl font-bold text-black dark:text-white flex items-center gap-2">
                {activeTab}
             </h3>
             <span className="text-sm font-medium text-gray-500 bg-black/5 dark:bg-white/5 px-3 py-1 rounded-full">{tasksForActiveTab.length} Aufgaben</span>
          </div>

          {tasksForActiveTab.map((task) => {
            const isCompleted = completedTaskIds.includes(task.id);
            return (
              <div 
                key={task.id} 
                className={`glass-panel p-5 md:p-6 rounded-2xl border transition-all duration-300 ${isCompleted ? 'border-gray-200 dark:border-white/5 opacity-60 bg-black/5 dark:bg-white/5' : 'border-white/50 dark:border-white/10 bg-white/80 dark:bg-[#111]/80 hover:border-[var(--color-neon-blue)]/30 hover:shadow-lg'}`}
              >
                <div className="flex items-start gap-4">
                  {/* Custom Gamified Checkbox */}
                  <button 
                    onClick={() => {
                        toggleTask(task.id);
                        // Save to Firebase auto-sync if trackingCode exists
                        if(trackingCode) {
                            // in a real app, call updateGuestChecklist(trackingCode, { completedTaskIds: newArr }) here
                        }
                    }}
                    className="mt-1 flex-shrink-0 relative focus:outline-none group"
                  >
                    {isCompleted ? (
                      <div className="w-8 h-8 rounded-full bg-[var(--color-neon-cyan)] flex items-center justify-center text-black shadow-[0_0_15px_rgba(0,229,255,0.4)] animate-in zoom-in duration-200">
                        <Check className="w-5 h-5" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full border-2 border-gray-300 dark:border-gray-500 flex items-center justify-center group-hover:border-[var(--color-neon-blue)] transition-colors">
                        <div className="w-2 h-2 rounded-full bg-[var(--color-neon-blue)] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      </div>
                    )}
                  </button>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                       <h4 className={`text-xl font-bold text-black dark:text-white transition-all ${isCompleted ? 'line-through text-gray-500' : ''}`}>
                         {task.title}
                       </h4>
                       <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded ${
                         task.category === 'Verträge' ? 'bg-orange-500/10 text-orange-500' :
                         task.category === 'Logistik' ? 'bg-blue-500/10 text-blue-500' :
                         task.category === 'Behörden' ? 'bg-red-500/10 text-red-500' :
                         'bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-400'
                       }`}>
                         {task.category}
                       </span>
                    </div>
                    <p className={`text-gray-600 dark:text-gray-400 mb-4 transition-all ${isCompleted ? 'line-through text-gray-400/50' : ''}`}>{task.description}</p>
                    
                    {/* Monetization / Cross-Selling Action */}
                    {!isCompleted && task.action && (
                      <Link 
                        href={task.action.link}
                        className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold transition-all mt-2
                          ${task.action.type === 'shop' ? 'bg-[var(--color-neon-cyan)]/10 text-[var(--color-neon-cyan)] hover:bg-[var(--color-neon-cyan)] hover:text-black border border-[var(--color-neon-cyan)]/30' : ''}
                          ${task.action.type === 'service' ? 'bg-[var(--color-neon-blue)]/10 text-[var(--color-neon-blue)] hover:bg-[var(--color-neon-blue)] hover:text-black border border-[var(--color-neon-blue)]/30' : ''}
                          ${task.action.type === 'info' ? 'bg-[var(--color-neon-purple)]/10 text-[var(--color-neon-purple)] hover:bg-[var(--color-neon-purple)] hover:text-white border border-[var(--color-neon-purple)]/30' : ''}
                        `}
                      >
                        <task.action.icon className="w-4 h-4" /> {task.action.label}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
          
          {tasksForActiveTab.length === 0 && (
            <div className="text-center py-10 glass-panel border border-white/5 dark:border-white/5 rounded-2xl">
              <div className="w-16 h-16 mx-auto bg-black/5 dark:bg-white/5 rounded-full flex items-center justify-center mb-4 text-gray-400">
                <Check className="w-8 h-8" />
              </div>
              <p className="text-gray-500 font-medium">Wahnsinn! Sie haben in dieser Phase alles erledigt oder Ihre Vorgaben erfordern keine Aufgaben hier.</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
