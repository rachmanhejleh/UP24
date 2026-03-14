"use client";

import { useState } from "react";
import { CheckCircle, Circle, Briefcase, Truck, Hammer } from "lucide-react";

type Task = {
  id: string;
  title: string;
  completed: boolean;
  category: "planning" | "packing" | "moving" | "post-move";
};

const initialTasks: Task[] = [
  { id: "1", title: "Umzugsunternehmen vergleichen & buchen", completed: true, category: "planning" },
  { id: "2", title: "Mietvertrag am alten Wohnort kündigen", completed: true, category: "planning" },
  { id: "3", title: "Halteverbotszone beantragen", completed: false, category: "planning" },
  { id: "4", title: "Umzugskartons besorgen (ca. 1 pro qm)", completed: false, category: "packing" },
  { id: "5", title: "Nicht benötigte Gegenstände aussortieren/verkaufen", completed: false, category: "packing" },
  { id: "6", title: "Möbel abmontieren", completed: false, category: "moving" },
  { id: "7", title: "Zählerstände ablesen & protokollieren", completed: false, category: "moving" },
  { id: "8", title: "Wohnungsübergabe an Vermieter", completed: false, category: "post-move" },
  { id: "9", title: "Wohnsitz ummelden", completed: false, category: "post-move" },
];

export function Checklist() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const progress = Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100);

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-black/10 dark:border-white/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-neon-blue)] rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      
      <div className="relative z-10">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold text-black dark:text-white mb-2">Ihre Umzugs-Checkliste</h2>
            <p className="text-gray-600 dark:text-gray-400">Verfolgen Sie Ihren Fortschritt für einen stressfreien Umzug.</p>
          </div>
          <div className="text-right">
            <span className="text-3xl font-extrabold text-[var(--color-neon-blue)]">{progress}%</span>
            <div className="text-sm text-gray-500">Erledigt</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-3 bg-gray-200 dark:bg-gray-800 rounded-full mb-8 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-neon-purple)] transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Task List */}
        <div className="space-y-4">
          {tasks.map((task) => (
            <div 
              key={task.id} 
              className={`flex items-center p-4 rounded-xl cursor-pointer transition-all border ${task.completed ? 'bg-green-500/5 border-green-500/20' : 'bg-black/5 dark:bg-white/5 border-transparent hover:border-[var(--color-neon-blue)]/30'}`}
              onClick={() => toggleTask(task.id)}
            >
              <button className="mr-4 text-gray-400 focus:outline-none flex-shrink-0">
                {task.completed ? (
                  <CheckCircle className="w-6 h-6 text-green-500" />
                ) : (
                  <Circle className="w-6 h-6 hover:text-[var(--color-neon-blue)] transition-colors" />
                )}
              </button>
              <span className={`text-lg transition-all ${task.completed ? 'text-gray-400 line-through' : 'text-gray-800 dark:text-gray-200 font-medium'}`}>
                {task.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
