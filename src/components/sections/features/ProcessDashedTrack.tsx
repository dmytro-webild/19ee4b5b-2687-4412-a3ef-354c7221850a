import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));


type Step = { title: string; description?: string };

type ProcessDashedTrackProps = {
  label?: string;
  sublabel?: string;
  title?: string;
  stepLabel?: string;
  items?: Step[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Step[] = [
  { title: "Source", description: "Water drawn from one protected spring, tested every morning." },
  { title: "Blend", description: "Small batches with real fruit, herbs and nothing artificial." },
  { title: "Can", description: "Filled cold and sealed in fully recyclable aluminium." },
  { title: "Deliver", description: "Shipped from Rotterdam to your door within two days." },
];

const fillers = (count: number, cols: number) => (cols - (count % cols)) % cols;

const ProcessDashedTrack = ({
  label = "How it is made",
  sublabel = "Sourced, blended, canned",
  title = "From spring to can",
  stepLabel = "Step",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: ProcessDashedTrackProps) => {
  const f2 = fillers(items.length, 2);
  const f4 = fillers(items.length, 4);
  const fillCount = Math.max(f2, f4);

  return (
    <section aria-label={ariaLabel ?? title ?? label ?? "Process"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="mb-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
          {label && (
            <BlurReveal as="div"
              className="flex min-w-0 flex-col gap-[clamp(0.375rem,0.6vw,0.5rem)] bg-background p-[clamp(1.25rem,2.5vw,2.25rem)] lg:order-2"
            >
              <div className="flex items-center gap-[0.6em] text-[length:var(--text-label)]">
                <div aria-hidden="true" className="size-[0.45em] shrink-0 bg-foreground" />
                <p className="text-balance uppercase leading-[1.2] [font-family:var(--font-label)]">{label}</p>
              </div>
              {sublabel && (
                <p className="text-balance pl-[calc(0.45em+0.6em)] text-[length:var(--text-small)] leading-[1.4] text-muted-foreground [font-family:var(--font-label)]">{sublabel}</p>
              )}
            </BlurReveal>
          )}
          <div className={cn("flex min-w-0 items-center @container justify-center bg-card p-[clamp(1.5rem,3vw,2.75rem)] lg:order-1", label ? "lg:col-span-2" : "lg:col-span-3")}>
            <BlurReveal as="h2" words={title} className="flex max-w-[16ch] flex-wrap justify-center text-balance text-center text-[length:min(var(--text-h1),11cqi)] uppercase leading-[var(--heading-leading)] [font-family:var(--font-heading)] [overflow-wrap:anywhere]" />
          </div>
          <div aria-hidden="true" className="relative hidden min-h-[6rem] bg-background bg-[repeating-linear-gradient(135deg,color-mix(in_srgb,var(--foreground)_14%,transparent)_0_1px,transparent_1px_9px)] lg:order-3 lg:block">
            <div className="absolute bottom-0 left-0 flex size-11 items-center justify-center border-r border-t border-line bg-background">
              <div className="flex size-4 items-center justify-center rounded-full border border-foreground/50">
                <div className="size-1.5 rounded-full bg-foreground/60" />
              </div>
            </div>
          </div>
        </div>

        <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <li key={index} className="relative min-w-0 bg-card">
              <div aria-hidden="true" className="absolute left-2.5 top-2.5 size-2.5 border-l border-t border-foreground/40" />
              <div aria-hidden="true" className="absolute right-2.5 top-2.5 size-2.5 border-r border-t border-foreground/40" />
              <div aria-hidden="true" className="absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-foreground/40" />
              <div aria-hidden="true" className="absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-foreground/40" />
              <div className="flex h-full flex-col p-[clamp(1.25rem,2.5vw,2.25rem)]">
                <BlurReveal as="div" delay={(index % 4) * 0.1}
                  className="whitespace-nowrap text-[length:var(--text-small)] uppercase leading-none tabular-nums text-muted-foreground [font-family:var(--font-label)]"
                >
                  <p className="inline">{stepLabel}</p>{" "}<p aria-hidden="true" className="inline">{String(index + 1).padStart(2, "0")}</p>
                </BlurReveal>
                <div aria-hidden="true" className="relative my-[clamp(1.25rem,2.2vw,2rem)] -mx-[clamp(1.25rem,2.5vw,2.25rem)] flex h-2.5 items-center">
                  <svg className="absolute inset-x-0 top-1/2 h-[2px] w-[calc(100%+1px)] -translate-y-1/2 overflow-visible text-foreground">
                    <line x1="0" y1="1" x2="100%" y2="1" stroke="currentColor" strokeWidth="1" strokeDasharray="20 5" className="[animation:kit-dash-run_5s_linear_infinite] motion-reduce:[animation:none]" />
                  </svg>
                  <div className="relative ml-[clamp(1.25rem,2.5vw,2.25rem)] size-2.5 bg-accent" />
                </div>
                <BlurReveal as="div" delay={(index % 4) * 0.1}
                  className="flex flex-col gap-[clamp(0.625rem,1vw,0.875rem)]"
                >
                  <div className="flex items-start gap-[0.6em] text-[length:var(--text-label)]">
                    <div aria-hidden="true" className="mt-[0.4em] size-[0.45em] shrink-0 bg-foreground" />
                    <h3 className="min-w-0 text-balance uppercase leading-[1.2] [font-family:var(--font-label)] [overflow-wrap:anywhere]">{item.title}</h3>
                  </div>
                  {item.description && (
                    <p className="text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">{item.description}</p>
                  )}
                </BlurReveal>
              </div>
            </li>
          ))}
          {Array.from({ length: fillCount }, (_, index) => (
            <li
              key={`fill-${index}`}
              aria-hidden="true"
              className={cn(
                "hidden bg-background bg-[radial-gradient(color-mix(in_srgb,var(--foreground)_22%,transparent)_1px,transparent_1.5px)] bg-[length:10px_10px]",
                index < f2 ? "sm:block" : "sm:hidden",
                index < f4 ? "lg:block" : "lg:hidden",
              )}
            />
          ))}
        </ol>
      </div>

      <style>{"@keyframes kit-dash-run{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}"}</style>
    </section>
  );
};

export default ProcessDashedTrack;
