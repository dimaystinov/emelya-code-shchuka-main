import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger 
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "Как работает Щука?",
      answer: "Вы описываете задачу простыми словами, Щука анализирует требования и возвращает готовый код с комментариями и документацией."
    },
    {
      question: "Какие языки программирования поддерживаются?",
      answer: "Щука работает с популярными языками: JavaScript/TypeScript, Python, Java, C#, PHP и другими. Постоянно добавляем новые технологии."
    },
    {
      question: "Как долго действует подписка?",
      answer: "Любая подписка действует 2 месяца."
    },
    {
      question: "Как быстро выполняются задачи?",
      answer: "Большинство задач выполняется в течение нескольких минут. Сложные проекты могут занять до нескольких часов."
    },
    {
      question: "Есть ли техническая поддержка?",
      answer: "Да, все тарифы включают техническую поддержку. Тариф 'Царь' включает приоритетную поддержку 24/7."
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Частые вопросы
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ответы на самые популярные вопросы о работе с Щукой
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="card-elevated rounded-lg px-6"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pt-2 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;