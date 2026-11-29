"use client";

import React from "react";
import WorksheetsHubView from "@/components/WorksheetsHubView";

export default function HomeTabsClient() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#090d16] text-slate-100 font-sans">
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        <WorksheetsHubView onOpenStudio={() => {}} />
      </div>
    </div>
  );
}
