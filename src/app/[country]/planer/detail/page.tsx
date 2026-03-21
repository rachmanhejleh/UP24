"use client";

import { AdvancedSmartPlanner } from "@/components/home/advanced-smart-planner";

export default function DetailPlanerPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#050505] pt-32 pb-24 px-4">
      <div className="container mx-auto">
         <AdvancedSmartPlanner />
      </div>
    </div>
  );
}
