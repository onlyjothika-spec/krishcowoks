import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { FAQS } from "../../data/site";
import { Reveal, SectionHead } from "./Reveal";

export const FAQ = () => (
  <section id="faq" className="bg-[#F5F5F5] py-24 sm:py-32" data-testid="faq-section">
    <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
      <div className="lg:col-span-4"><SectionHead eyebrow="FAQ" title="Frequently Asked Questions" desc="Quick answers about Krish CoWorks. Can't find yours? Send us an enquiry." /></div>
      <Reveal className="lg:col-span-8">
        <Accordion type="single" collapsible defaultValue="item-0" className="border-t border-navy/10">
          {FAQS.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="border-b border-navy/10">
              <AccordionTrigger className="py-6 text-left font-display text-lg sm:text-xl text-navy hover:no-underline hover:text-gold-deep [&>svg]:text-gold-deep" data-testid={`faq-trigger-${i}`}>
                <span className="flex gap-5"><span className="text-sm font-sans text-gold-deep pt-1">0{i + 1}</span>{f.q}</span>
              </AccordionTrigger>
              <AccordionContent className="pl-10 pb-6 text-sm sm:text-base leading-relaxed text-slate-600" data-testid={`faq-content-${i}`}>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  </section>
);
