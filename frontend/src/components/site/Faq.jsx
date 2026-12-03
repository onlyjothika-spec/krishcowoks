import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQS } from "@/data/site";
import { Reveal, SectionHead } from "./Motion";

export const Faq = () => (
  <section id="faq" className="bg-mist py-24 lg:py-32" data-testid="faq-section">
    <div className="container-x grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <SectionHead eyebrow="FAQ" lines={["Frequently Asked", <em key="e" className="text-gold-deep">Questions</em>]} text="Quick answers about Krish CoWorks. Can't find yours? Get in touch with us." />
      </div>
      <Reveal className="lg:col-span-8" delay={0.1}>
        <Accordion type="single" collapsible defaultValue="item-0" className="rounded-[24px] border border-slate-200 bg-white px-5 sm:px-8">
          {FAQS.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="border-slate-200 last:border-b-0" data-testid={`faq-accordion-item-${i}`}>
              <AccordionTrigger className="gap-4 py-6 text-left font-serif text-lg text-ink hover:no-underline sm:text-xl [&[data-state=open]]:text-gold-deep" data-testid={`faq-trigger-${i}`}>
                <span className="flex gap-4"><span className="font-nav text-xs font-semibold text-gold-deep pt-1.5">0{i + 1}</span>{f.q}</span>
              </AccordionTrigger>
              <AccordionContent className="pb-6 pl-9 text-[15px] leading-relaxed text-slate-600">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  </section>
);
