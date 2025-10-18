import { Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      text: "Щука сэкономила нам месяцы разработки. Теперь мы можем сосредоточиться на бизнес-логике, а не на рутинном коде.",
      author: "Алексей Петров",
      position: "CTO стартапа TechFlow"
    },
    {
      text: "Удивительно, как точно ИИ понимает техническое задание. Качество кода превзошло ожидания!",
      author: "Мария Сидорова", 
      position: "Lead Developer в IT-агентстве"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Что говорят наши клиенты
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card-elevated rounded-2xl p-8">
              <Quote className="w-8 h-8 text-primary mb-4" />
              <p className="text-lg text-foreground mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div>
                <div className="font-semibold text-foreground">
                  {testimonial.author}
                </div>
                <div className="text-muted-foreground text-sm">
                  {testimonial.position}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;