'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Compass, ShieldAlert, TrendingUp, Heart, Star, Sparkles, Sprout } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface KuaCompassProps {
  kuaNum: number;
  attributes: any;
}

const COMPASS_DIRECTIONS = [
  { label: 'N',  name: 'North',       deg: 0 },
  { label: 'NE', name: 'North East',  deg: 45 },
  { label: 'E',  name: 'East',        deg: 90 },
  { label: 'SE', name: 'South East',  deg: 135 },
  { label: 'S',  name: 'South',       deg: 180 },
  { label: 'SW', name: 'South West',  deg: 225 },
  { label: 'W',  name: 'West',        deg: 270 },
  { label: 'NW', name: 'North West',  deg: 315 },
];

export default function KuaCompass({ kuaNum, attributes }: KuaCompassProps) {
  const directionsMap = attributes?.directions || {};

  const favorableMap: Record<string, string> = {};
  Object.entries(directionsMap).forEach(([k, v]) => {
    favorableMap[String(v)] = k;
  });

  const [heading, setHeading] = useState<number | null>(null);
  const [actualDegree, setActualDegree] = useState<number>(0);
  const [isSensorActive, setIsSensorActive] = useState(false);
  const [sensorStatus, setSensorStatus] = useState<'IDLE' | 'ACTIVE' | 'UNSUPPORTED' | 'DENIED'>('IDLE');

  const handleOrientation = useCallback((event: DeviceOrientationEvent) => {
    let newHeading = null;
    
    // @ts-ignore - webkitCompassHeading is iOS specific non-standard
    if (event.webkitCompassHeading !== undefined) {
      // @ts-ignore
      newHeading = event.webkitCompassHeading;
    } else if (event.alpha !== null) {
      newHeading = 360 - event.alpha;
    }

    if (newHeading !== null) {
      const roundedHeading = Math.round(newHeading);
      setHeading(roundedHeading);
      setSensorStatus('ACTIVE');
      setActualDegree((prev) => {
        // Find shortest path to new heading
        let diff = roundedHeading - (prev % 360);
        if (diff < -180) diff += 360;
        if (diff > 180) diff -= 360;
        return prev + diff;
      });
    }
  }, []);

  const requestAccess = async () => {
    // @ts-ignore
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      try {
        // @ts-ignore
        const permission = await DeviceOrientationEvent.requestPermission();
        if (permission === 'granted') {
          window.addEventListener('deviceorientation', handleOrientation as any, true);
          setIsSensorActive(true);
          setSensorStatus('ACTIVE');
        } else {
          setSensorStatus('DENIED');
        }
      } catch (error) {
        console.error(error);
        setSensorStatus('UNSUPPORTED');
      }
    } else {
      if ('ondeviceorientationabsolute' in (window as any)) {
        (window as any).addEventListener('deviceorientationabsolute', handleOrientation, true);
        setIsSensorActive(true);
        setSensorStatus('ACTIVE');
      } else if ('ondeviceorientation' in (window as any)) {
        (window as any).addEventListener('deviceorientation', handleOrientation, true);
        setIsSensorActive(true);
        setSensorStatus('ACTIVE');
      } else {
        setSensorStatus('UNSUPPORTED');
      }
    }
  };

  useEffect(() => {
    return () => {
      (window as any).removeEventListener('deviceorientation', handleOrientation, true);
      (window as any).removeEventListener('deviceorientationabsolute', handleOrientation, true);
    };
  }, [handleOrientation]);

  const getFavorableIcon = (type: string) => {
    switch (type) {
      case 'Success': return <Star className="w-3 h-3" />;
      case 'Family': return <Heart className="w-3 h-3" />;
      case 'Health': return <Sparkles className="w-3 h-3" />;
      case 'Personal-Growth': return <Sprout className="w-3 h-3" />;
      default: return null;
    }
  };

  const getFavorableColor = (type: string) => {
    switch (type) {
      case 'Success': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30';
      case 'Family': return 'text-pink-400 bg-pink-400/10 border-pink-400/30';
      case 'Health': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30';
      case 'Personal-Growth': return 'text-blue-400 bg-blue-400/10 border-blue-400/30';
      default: return 'text-white/50 bg-white/5 border-white/10';
    }
  };

  return (
    <div className="flex flex-col items-center w-full">
      
      {/* Sensor Controls & Status */}
      <div className="flex w-full items-center justify-between mt-2 mb-8">
        <div className="flex items-center gap-2">
          <div className={cn(
            "w-2.5 h-2.5 rounded-full animate-pulse",
            sensorStatus === 'ACTIVE' ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" :
            sensorStatus === 'IDLE' ? "bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.8)]" :
            "bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.8)]"
          )} />
          <span className="text-[10px] uppercase tracking-widest text-white/50">
            {sensorStatus === 'ACTIVE' ? 'Level & Reliable' :
             sensorStatus === 'IDLE' ? 'Sensor Idle' : 
             sensorStatus === 'DENIED' ? 'Permission Denied' : 'Unsupported Device'}
          </span>
        </div>
        {!isSensorActive && sensorStatus !== 'UNSUPPORTED' && sensorStatus !== 'DENIED' && (
          <Button 
            variant="outline" 
            size="sm" 
            onClick={requestAccess}
            className="h-7 text-[10px] bg-white/5 border-white/10 hover:bg-white/10 uppercase tracking-widest rounded-full"
          >
            Activate Sensor
          </Button>
        )}
      </div>

      {/* The Dynamic Compass */}
      <div className="relative w-[280px] h-[280px] md:w-[320px] md:h-[320px] mb-8">
        {/* Background Rings */}
        <div className="absolute inset-0 rounded-full border border-white/5 bg-gradient-to-tr from-indigo-900/10 to-purple-900/10 shadow-[0_0_50px_rgba(100,50,255,0.05)]" />
        <div className="absolute inset-2 rounded-full border border-white/10 border-dashed opacity-50" />
        <div className="absolute inset-[30px] rounded-full border border-white/10" />

        {/* The Rotating Dial */}
        <motion.div
          className="absolute inset-0 z-10"
          animate={{ rotate: -actualDegree }}
          transition={{ type: "spring", stiffness: 40, damping: 20 }}
        >
          {COMPASS_DIRECTIONS.map((pt) => {
            const isFavorable = !!favorableMap[pt.name];
            const rad = (pt.deg - 90) * (Math.PI / 180);
            const radius = 42; 
            const x = 50 + radius * Math.cos(rad);
            const y = 50 + radius * Math.sin(rad);

            return (
              <div
                key={pt.name}
                className={cn(
                  "absolute flex items-center justify-center w-12 h-12 transform -translate-x-1/2 -translate-y-1/2 rounded-full border",
                  isFavorable 
                    ? "border-purple-500/40 text-purple-200 bg-purple-500/10 shadow-[0_0_15px_rgba(168,85,247,0.4)]" 
                    : "border-rose-500/30 text-rose-300/80 bg-rose-500/5 shadow-[0_0_10px_rgba(244,63,94,0.1)]"
                )}
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <div className="text-[12px] font-bold tracking-wider">{pt.label}</div>
              </div>
            );
          })}

          {/* Compass Crosshairs on Dial */}
          <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
            <div className="w-full h-px bg-white/50" />
            <div className="absolute h-full w-px bg-white/50" />
          </div>
        </motion.div>

        {/* The Fixed Needle & Kua Context (Rendered over the rotating dial) */}
        <div className="absolute inset-0 pointer-events-none z-20 flex flex-col items-center justify-center">
          {/* Top Indicator Needle */}
          <div className="absolute top-[28%] flex flex-col items-center">
            <div className="w-0 h-0 border-l-[8px] border-r-[8px] border-b-[20px] border-l-transparent border-r-transparent border-b-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]" />
            <div className="w-3 h-3 rounded-full bg-slate-900 border-2 border-yellow-400 -mt-2 z-10" />
            <div className="w-0 h-0 border-l-[8px] border-r-[8px] border-t-[20px] border-l-transparent border-r-transparent border-t-indigo-500/80 -mt-2" />
          </div>

          {heading !== null && (
            <div className="absolute top-[15%] text-xs font-mono text-yellow-300 font-bold tracking-widest px-2 py-1 bg-black/40 rounded-md backdrop-blur-md">
              {heading}°
            </div>
          )}

          {/* Center Kua Number */}
          <div className="absolute bottom-[28%] flex flex-col items-center w-full">
            <span className="text-4xl font-decorative text-yellow-400 drop-shadow-[0_2px_10px_rgba(250,204,21,0.5)]">
              {kuaNum}
            </span>
            <span className="text-[8px] uppercase tracking-[0.3em] text-white/40 mt-1">
              Kua Number
            </span>
          </div>
        </div>
      </div>

      {/* Auspicious vs Avoid Grid */}
      <div className="w-full grid grid-cols-2 gap-x-8 gap-y-3 mb-8 px-4 text-xs">
        {COMPASS_DIRECTIONS.map(pt => {
           const isFavorable = !!favorableMap[pt.name];
           return (
            <div key={pt.label} className="flex justify-between items-center border-b border-white/5 pb-1">
              <div className="flex items-center gap-2">
                <div className={cn(
                  "w-2 h-2 rounded-full",
                  isFavorable ? "bg-purple-400 shadow-[0_0_5px_rgba(192,132,252,0.8)]" : "bg-rose-500 shadow-[0_0_5px_rgba(244,63,94,0.8)]"
                )} />
                <span className="text-white/60 font-semibold">{pt.label}</span>
              </div>
              <span className={cn(
                "uppercase tracking-widest text-[9px] font-bold",
                isFavorable ? "text-purple-300" : "text-rose-400/80"
              )}>
                {isFavorable ? 'Auspicious' : 'Avoid'}
              </span>
            </div>
           );
        })}
      </div>

      {/* Trigram & Element Block */}
      <div className="w-full rounded-2xl bg-white/5 border border-white/10 px-6 py-3 flex items-center justify-center gap-6 mb-8 text-[11px] uppercase tracking-widest font-semibold text-white/50">
        <div>
          Trigram: <span className="text-amber-200">{attributes?.trigram?.split(' ')[0] || 'Unknown'}</span>
        </div>
        <div className="w-1 h-1 rounded-full bg-white/20" />
        <div>
          Element: <span className="text-blue-300">{attributes?.element || 'Unknown'}</span>
        </div>
      </div>

      {/* The Additional Details from Recent Edits */}
      {attributes?.lucky_colours && attributes.lucky_colours.length > 0 && (
        <div className="mb-6 text-center w-full">
          <p className="text-[10px] uppercase tracking-widest text-white/40 mb-2 font-cinzel">Lucky Colours</p>
          <div className="flex gap-2 justify-center flex-wrap">
            {attributes.lucky_colours.map((c: string, i: number) => (
              <span key={i} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/80 font-medium">
                {c}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full text-[13px]">
        <div className="p-4 rounded-xl bg-white/5 border border-emerald-500/30">
          <h5 className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-3 flex items-center gap-2">
            <TrendingUp className="h-3 w-3"/> Favorable Directions
          </h5>
          {Object.keys(directionsMap).length > 0 ? (
            <ul className="space-y-2">
              {Object.entries(directionsMap).map(([k, v]) => (
                <li key={k} className="flex flex-col xl:flex-row xl:justify-between xl:items-center border-b border-white/5 pb-2 last:border-0">
                  <div className="flex items-center gap-2 mb-1 xl:mb-0">
                    <span className={cn("p-1 rounded-md", getFavorableColor(k).replace('border', 'border-0'))}>
                      {getFavorableIcon(k)}
                    </span>
                    <span className="text-white/60 capitalize text-xs">{k.replace(/-/g, ' ')}</span>
                  </div>
                  <span className="text-emerald-200/90 font-medium font-serif text-right">{String(v)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="italic text-white/40">No direction data available.</p>
          )}
        </div>
        
        <div className="p-4 rounded-xl bg-white/5 border border-rose-500/30 flex flex-col justify-between">
          <div>
            <h5 className="text-[10px] font-bold text-rose-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <ShieldAlert className="h-3 w-3"/> Unfavorable / Avoid
            </h5>
            <p className="text-white/60 leading-relaxed mb-3">
              As a <span className="text-rose-200/80 font-semibold">{attributes?.group || 'your'}</span> group native, avoid directions that clash with your <span className="text-rose-200/80 font-semibold">{attributes?.element || 'ruling'}</span> element.
            </p>
            <div className="flex flex-wrap gap-2">
               {COMPASS_DIRECTIONS.filter(pt => !favorableMap[pt.name]).map(pt => (
                 <Badge key={pt.name} variant="outline" className="bg-rose-500/5 text-rose-300 border-rose-500/20">
                   {pt.name}
                 </Badge>
               ))}
            </div>
          </div>
          <p className="text-[10px] text-white/40 italic mt-4 border-t border-white/5 pt-3">
            Sleeping with your head pointed toward your favorable directions enhances vitality, decision-making, and overall fortune.
          </p>
        </div>
      </div>
    </div>
  );
}

