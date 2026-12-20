import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import BlurReveal from "@/components/kit/BlurReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FaqItem = { question: string; answer: string };

type FaqBoxedAccordionProps = {
  title?: string;
  tag?: string;
  subline?: string;
  items?: FaqItem[];
  ariaLabel?: string;
  className?: string;
};

const defaultItems: FaqItem[] = [
  { question: "Where do you ship?", answer: "We ship across Europe in recyclable boxes. Most orders arrive within three working days." },
  { question: "How long does a can keep?", answer: "Twelve months sealed. Once opened, keep it cold and drink it the same day." },
  { question: "Can I change my subscription?", answer: "Yes. Swap flavours, skip a month or stop at any time from your account." },
];

const FaqBoxedAccordion = ({
  title = "Frequently asked questions",
  tag = "Most asked",
  subline,
  items = defaultItems,
  ariaLabel,
  className,
}: FaqBoxedAccordionProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(null);


  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
          {tag && (
            <BlurReveal as="div" className="flex flex-col gap-2 bg-background p-[clamp(1.25rem,2.5vw,2.25rem)] lg:col-start-3 lg:row-start-1">
              <div className="flex items-center gap-2">
                <div aria-hidden className="size-[0.45em] shrink-0 bg-foreground text-[length:var(--text-label)]" />
                <p className="text-balance text-[length:var(--text-label)] uppercase leading-[1.15] [font-family:var(--font-label)]">{tag}</p>
              </div>
              {subline && <p className="text-balance pl-[calc(0.45*var(--text-label)+0.5rem)] text-[length:var(--text-small)] leading-[1.4] text-muted-foreground [font-family:var(--font-label)]">{subline}</p>}
            </BlurReveal>
          )}

          <div className={cn("flex items-center @container justify-center bg-card p-[clamp(1.5rem,3vw,2.75rem)] lg:col-start-1 lg:row-start-1", tag ? "lg:col-span-2" : "lg:col-span-3")}>
            <BlurReveal as="h2" words={title} className="text-balance text-center text-[length:min(var(--text-h1),11cqi)] uppercase leading-[var(--heading-leading)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]" />
          </div>

          <div aria-hidden className="relative hidden min-h-[9rem] bg-background bg-[repeating-linear-gradient(135deg,color-mix(in_srgb,var(--foreground)_14%,transparent)_0_1px,transparent_1px_9px)] lg:col-start-4 lg:row-start-1 lg:block">
            <div className="absolute left-2.5 top-2.5 size-2.5 border-l border-t border-foreground/40" />
            <div className="absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-foreground/40" />
            <div className="absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-foreground/40" />
            <div className="absolute right-0 top-0 flex size-11 items-center justify-center border-b border-l border-line bg-card">
              <div className="flex size-4 items-center justify-center rounded-full border border-foreground/40">
                <div className="size-1.5 rounded-full bg-foreground/60" />
              </div>
            </div>
          </div>
        </div>

        <ul className="mt-[clamp(1.5rem,3vw,3rem)] flex flex-col gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line">
          {items.map((item, index) => {
            const isOpen = open === index;
            const panelId = `${baseId}-${index}`;
            return (
              <li key={`${item.question}-${index}`} className={cn("group transition-colors duration-[var(--dur-fast)]", isOpen ? "bg-card" : "bg-background")}>
                <BlurReveal as="div">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-center gap-[clamp(0.75rem,1.5vw,1.5rem)] py-[clamp(0.75rem,1.25vw,1.25rem)] pl-[clamp(1rem,2.5vw,2.25rem)] pr-[clamp(0.75rem,1.25vw,1.25rem)] text-left"
                  >
                    <p aria-hidden="true" className="w-[1.5rem] shrink-0 whitespace-nowrap text-[length:var(--text-small)] tabular-nums text-muted-foreground [font-family:var(--font-label)]">{String(index + 1).padStart(2, "0")}</p>
                    <p className="min-w-0 flex-1 text-balance text-[length:var(--text-body-lg)] font-medium leading-[1.35] [overflow-wrap:anywhere]">{item.question}</p>
                    <div
                      aria-hidden
                      className={cn(
                        "flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-button)] transition-colors duration-[var(--dur-fast)]",
                        isOpen ? "bg-foreground text-background" : "bg-accent text-accent-foreground",
                      )}
                    >
                      <Plus strokeWidth={1.5} className={cn("size-[50%] transition-transform duration-500", isOpen && "rotate-45")} />
                    </div>
                  </button>
                </BlurReveal>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: reduce ? 0 : 0.5, ease: kit.ease }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[60ch] text-pretty pb-[clamp(1.25rem,2vw,2rem)] pl-[calc(clamp(1rem,2.5vw,2.25rem)+1.5rem+clamp(0.75rem,1.5vw,1.5rem))] pr-[clamp(1.25rem,2.5vw,2.25rem)] text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default FaqBoxedAccordion;
