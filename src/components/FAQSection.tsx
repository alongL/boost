import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function FAQSection() {
  const faqs = [
    {
      question: "What are prepaid SIMs?",
      answer: "With prepaid mobile phone plans, you pay for your services upfront, so you know exactly what you're spending - meaning no more nasty surprises at the end of the billing period! Boost Mobile SIM only plans offer a wide range of affordable prepaid mobile SIM plans featuring services such as unlimited calls and texts, unlimited standard international calls, as well as substantial monthly data allowance."
    },
    {
      question: "Can I buy a SIM card and keep my number?",
      answer: "Yes, you can buy a new SIM and keep your number. Simply head to activate and click keep existing number."
    },
    {
      question: "How do I choose a good SIM card?",
      answer: "Boost Mobile offers a selection of SIMs, catering to everyone's needs. Consider your data needs, look for data rollover options, unlimited talk & text, network coverage, and expiry periods that suit your usage patterns."
    },
    {
      question: "How long does prepaid credit last?",
      answer: "The duration of prepaid credit depends on your chosen plan. We offer 28-day expiry and 12-month expiry options for local plans, and 3-day, 7-day, and 14-day expiry for international roaming plans."
    },
    {
      question: "What is the best prepaid SIM card in Australia?",
      answer: "Whether you're after a flexible 28-day SIM or a long-expiry 12-month SIM, Boost Mobile has the prepaid plan for you. Telstra has the largest and most reliable mobile network in Australia covering 99.7% of the Australian population in over 1,600 towns and communities."
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-black text-gray-900 mb-8">
          Prepaid SIM Card FAQs
        </h2>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-200">
              <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-primary py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 leading-relaxed pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
