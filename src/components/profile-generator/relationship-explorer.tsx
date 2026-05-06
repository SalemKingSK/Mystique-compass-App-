"use client";

import React, { useState } from "react";
import { relationships_content } from "@/lib/numerology/relationships-content";
import { planets_numbers } from "@/lib/numerology/planets-numbers";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AccordionContentWithPlayer } from "./accordion-content-with-player";
import { Heart } from "lucide-react";

export function RelationshipExplorer() {
  const [num1, setNum1] = useState<string>("1");
  const [num2, setNum2] = useState<string>("1");

  const key = `${num1}_${num2}`;
  const content = relationships_content[key] || "Select two numbers to reveal their cosmic relationship bond.";

  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <div className="glass-card p-4 space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <h3 className="font-cinzel font-semibold text-[0.7rem] text-primary flex items-center gap-2 uppercase tracking-[0.3em]">
          <Heart className="h-4 w-4" /> Relationship Explorer
        </h3>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest pl-1">Base Number</label>
          <Select value={num1} onValueChange={setNum1}>
            <SelectTrigger className="bg-black/20 border-white/10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-950 border-white/10">
              {numbers.map(n => (
                <SelectItem key={n} value={String(n)}>Number {n} ({planets_numbers[n].planet})</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest pl-1">Partner Number</label>
          <Select value={num2} onValueChange={setNum2}>
            <SelectTrigger className="bg-black/20 border-white/10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-950 border-white/10">
              {numbers.map(n => (
                <SelectItem key={n} value={String(n)}>Number {n} ({planets_numbers[n].planet})</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="content" className="border-none bg-white/5 rounded-xl overflow-hidden px-4">
          <AccordionTrigger className="hover:no-underline py-4">
            <span className="font-cinzel text-xs uppercase tracking-widest text-primary">
              Analysis: {num1} + {num2}
            </span>
          </AccordionTrigger>
          <AccordionContent className="pb-6">
            <AccordionContentWithPlayer text={content} />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
