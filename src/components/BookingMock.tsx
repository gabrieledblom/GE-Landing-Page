"use client";

import { useState } from "react";
import { hero } from "@/content/site";
import { CheckIcon } from "./Icons";

const w = hero.widget;

/**
 * The hero's bespoke asset: a working miniature of the thing we sell.
 * It is interactive on purpose — a visitor who picks a time has already
 * felt the product before reading a single feature.
 */
export function BookingMock() {
  const [date, setDate] = useState<string>(w.activeDate);
  const [slot, setSlot] = useState<string>(w.activeSlot);
  const [confirmed, setConfirmed] = useState(false);

  const taken = new Set<string>(w.takenSlots);

  return (
    <div className="rounded-[2rem] bg-cream-50/[0.05] p-1.5 hairline">
      <div className="rounded-[1.625rem] bg-ink-900 p-6 inner-lift sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream-600">
              {w.label}
            </p>
            <p className="mt-2 font-display text-xl text-cream-50">{w.business}</p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-moss-900 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-amber-300">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
            Live
          </span>
        </div>

        <div className="mt-6 flex items-center justify-between rounded-2xl bg-cream-50/[0.03] px-4 py-3 hairline">
          <span className="text-[0.92rem] text-cream-200">{w.service}</span>
          <span className="font-mono text-[0.78rem] text-cream-400">
            {w.duration} · {w.price}
          </span>
        </div>

        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-cream-600">
          {w.month}
        </p>

        <div className="mt-3 grid grid-cols-5 gap-1.5">
          {w.dates.map((d, i) => {
            const active = d === date;
            return (
              <button
                key={d}
                type="button"
                onClick={() => {
                  setDate(d);
                  setConfirmed(false);
                }}
                aria-pressed={active}
                className={`flex flex-col items-center gap-1 rounded-xl py-2.5 transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  active
                    ? "bg-cream-50 text-ink-950"
                    : "bg-cream-50/[0.03] text-cream-400 hover:bg-cream-50/[0.07] hover:text-cream-200"
                }`}
              >
                <span className="font-mono text-[9px] uppercase tracking-[0.1em]">
                  {w.days[i]}
                </span>
                <span className="text-[0.95rem] font-medium">{d}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {w.slots.map((s) => {
            const isTaken = taken.has(s);
            const active = s === slot && !isTaken;
            return (
              <button
                key={s}
                type="button"
                disabled={isTaken}
                onClick={() => {
                  setSlot(s);
                  setConfirmed(false);
                }}
                aria-pressed={active}
                aria-label={isTaken ? `${s} — bokad` : `Välj ${s}`}
                className={`rounded-full px-3.5 py-2 font-mono text-[0.78rem] transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isTaken
                    ? "cursor-not-allowed bg-transparent text-cream-600 line-through hairline"
                    : active
                      ? "bg-amber-400 text-ink-950"
                      : "bg-cream-50/[0.04] text-cream-200 hover:bg-cream-50/[0.09]"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setConfirmed(true)}
          className="group mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-cream-50 py-3 text-[0.92rem] font-medium text-ink-950 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-amber-300 active:scale-[0.99]"
        >
          {confirmed ? (
            <>
              <CheckIcon className="h-4 w-4" />
              Bokad {date} mars, {slot}
            </>
          ) : (
            w.confirm
          )}
        </button>

        <p
          aria-live="polite"
          className={`mt-3 text-center font-mono text-[10px] uppercase tracking-[0.16em] transition-opacity duration-500 ${
            confirmed ? "text-cream-400 opacity-100" : "opacity-0"
          }`}
        >
          {confirmed ? "Bekräftelse skickad · Kalender uppdaterad" : " "}
        </p>
      </div>
    </div>
  );
}
