"use client";

import React from "react";
import { useNumerologyNotifications } from "@/lib/numerology/useNumerologyNotifications";

export function NumerologyNotifications({
  psychicNum,
  destinyNum,
  birthYear
}: {
  psychicNum: number;
  destinyNum: number;
  birthYear: number;
}) {
  const notifications = useNumerologyNotifications({ psychicNum, destinyNum, birthYear });

  if (notifications.length === 0) return null;

  return (
    <div className="space-y-3 mb-6">
      <div className="flex items-center gap-2 px-1 mb-1">
        <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
        <h3 className="font-cinzel text-[0.65rem] font-bold text-white/50 uppercase tracking-widest">Celestial Alerts</h3>
      </div>

      {notifications.map((n) => (
        <div 
          key={n.id}
          className={`p-4 rounded-xl border flex gap-3 transition-all hover:scale-[1.01] shadow-lg ${
            n.severity === 'warning' ? 'bg-amber-950/20 border-amber-500/40 shadow-amber-900/10' :
            n.severity === 'lucky' ? 'bg-yellow-950/20 border-yellow-500/40 shadow-yellow-900/10' :
            'bg-purple-950/20 border-purple-500/40 shadow-purple-900/10'
          }`}
        >
          <div className="text-2xl pt-0.5">{n.icon}</div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-[9px] font-black tracking-widest px-2 py-0.5 rounded-full border ${
                n.severity === 'warning' ? 'border-amber-500/30 text-amber-400 bg-amber-500/10' :
                n.severity === 'lucky' ? 'border-yellow-500/30 text-yellow-300 bg-yellow-500/10' :
                'border-purple-500/30 text-purple-400 bg-purple-500/10'
              }`}>
                {n.source}
              </span>
            </div>
            <h4 className="text-sm font-bold text-white/90">{n.title}</h4>
            <p className="text-xs text-white/60 leading-relaxed mt-1">{n.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
