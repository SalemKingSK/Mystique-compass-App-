import { useMemo } from "react";
import favorableData from "./favorable-data";

export type NotificationSeverity = "warning" | "favorable" | "lucky";

export interface NumerologyNotification {
  id: string;
  source: "Psychic" | "Destiny";
  severity: NotificationSeverity;
  title: string;
  body: string;
  icon: string;
}

interface UseNumerologyNotificationsProps {
  psychicNum: number;
  destinyNum: number;
  birthYear: number;
  today?: Date;
}

function isInStrongPeriod(
  month: number,
  day: number,
  periods: { startMonth: number; startDay: number; endMonth: number; endDay: number }[]
): boolean {
  for (const p of periods) {
    if (p.startMonth <= p.endMonth) {
      if (month > p.startMonth || (month === p.startMonth && day >= p.startDay)) {
        if (month < p.endMonth || (month === p.endMonth && day <= p.endDay)) return true;
      }
    } else {
      if (month > p.startMonth || (month === p.startMonth && day >= p.startDay) || month < p.endMonth || (month === p.endMonth && day <= p.endDay)) return true;
    }
  }
  return false;
}

function getOrdinal(n: number) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return s[(v - 20) % 10] || s[v] || s[0];
}

export function useNumerologyNotifications({
  psychicNum,
  destinyNum,
  birthYear,
  today = new Date(),
}: UseNumerologyNotificationsProps): NumerologyNotification[] {
  return useMemo(() => {
    const notifications: NumerologyNotification[] = [];
    const month = today.getMonth() + 1;
    const day = today.getDate();
    const dayOfWeek = today.getDay();
    const year = today.getFullYear();
    const age = year - birthYear;

    [
      { val: psychicNum, label: "Psychic" as const },
      { val: destinyNum, label: "Destiny" as const }
    ].forEach(({ val, label }) => {
      const info = favorableData[val];
      if (!info) return;

      if (info.weakMonths.includes(month)) {
        notifications.push({
          id: `weak-${label}-${val}`,
          source: label,
          severity: "warning",
          title: `Caution: Low-Energy Period (${label} ${val})`,
          body: `${info.weakMonthsLabel} is a sensitive phase. ${info.warningNote} Watch out for health issues related to ${info.health.toLowerCase()} Protect your energy with ${info.favorableColors}.`,
          icon: "⚠️",
        });
      }

      if (isInStrongPeriod(month, day, info.strongPeriods)) {
        notifications.push({
          id: `strong-${label}-${val}`,
          source: label,
          severity: "favorable",
          title: `Peak Power Window (${label} ${val})`,
          body: info.strongNote + ` Gemstone recommendations for strength: ${info.stones}. Fasting on ${info.fasting} is highly beneficial.`,
          icon: "✨",
        });
      }

      if (info.specialDates.includes(day)) {
        notifications.push({
          id: `special-date-${label}-${val}`,
          source: label,
          severity: "lucky",
          title: `Special Lucky Day — ${day} (${label} ${val})`,
          body: `The ${day}${getOrdinal(day)} is highly impactful for your ${label} vibration. Embrace favorable colors ${info.favorableColors} today!`,
          icon: "🌟",
        });
      }

      if (info.goodDays.includes(dayOfWeek)) {
        notifications.push({
          id: `good-day-${label}-${val}`,
          source: label,
          severity: "favorable",
          title: `Auspicious Weekday (${label} ${val})`,
          body: `${info.goodDaysLabel} carry your ruling energy. Fasting or light dietary practices (ideally on ${info.fasting.toLowerCase()}) brings spiritual equilibrium.`,
          icon: "✦",
        });
      }

      if (info.goodYears.includes(age)) {
        notifications.push({
          id: `milestone-${label}-${val}`,
          source: label,
          severity: "lucky",
          title: `Milestone Year: Age ${age} (${label} ${val})`,
          body: `This is a major turning point for your ${label} path. Utilize your peak periods optimally and wear ${info.stones} to amplify your success.`,
          icon: "🏆",
        });
      }
    });

    return notifications;
  }, [psychicNum, destinyNum, birthYear, today]);
}
