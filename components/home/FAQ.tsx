"use client";

import { ChevronDown, HelpCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { FAQ_ITEMS } from "@/lib/faq";

export function FAQ() {
  const { language } = useLanguage();
  const isAm = language === "am";

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden py-12 sm:py-20 md:py-24"
    >
      <div className="container relative mx-auto px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1 sm:px-4 sm:py-1.5 text-xs sm:text-sm font-medium text-primary">
            <HelpCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            {isAm ? "ተደጋጋሚ ጥያቄዎች" : "Frequently Asked Questions"}
          </span>
          <h2
            id="faq-heading"
            className="mt-4 sm:mt-6 text-2xl font-bold tracking-tight sm:text-4xl"
          >
            {isAm
              ? "ስለ ጽዳት አገልግሎታችን የሚነሱ ጥያቄዎች"
              : "Cleaning Services in Addis Ababa — Common Questions"}
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
            {isAm
              ? "ስለ ቢቲዲ ትሬዲንግ የጽዳት አገልግሎቶች፣ የስራ ሰዓት፣ የውል አማራጮች እና የዋጋ ግምት ግልጽ መረጃ ያግኙ።"
              : "Clear answers about BTD Trading PLC cleaning services, coverage across Addis Ababa and Ethiopia, shift schedules, and free quotes."}
          </p>
        </div>

        <div className="mx-auto mt-8 sm:mt-12 max-w-3xl space-y-3 sm:space-y-4">
          {FAQ_ITEMS.map((item, index) => (
            <details
              key={item.id}
              open={index === 0}
              className="group rounded-2xl border border-border/60 bg-card/80 p-5 sm:p-6 shadow-sm transition-colors hover:border-primary/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base sm:text-lg font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                <span>{isAm ? item.questionAm : item.questionEn}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180 group-open:text-primary" />
              </summary>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
                {isAm ? item.answerAm : item.answerEn}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
