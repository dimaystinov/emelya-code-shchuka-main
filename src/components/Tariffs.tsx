import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";

const Tariffs = () => {
  const tariffs = [
    {
      name: "Стрелец",
      price: "9 900 ₽",
      features: [
        "Базовый пакет задач",
        "Доступ к нейронному генератору",
        "Базовая поддержка",
        "Стандартные шаблоны"
      ],
      popular: false
    },
    {
      name: "Боярин",
      price: "24 900 ₽",
      features: [
        "Всё из тарифа Стрелец",
        "Продвинутая поддержка",
        "Приоритет в очереди задач",
        "Дополнительные шаблоны",
        "Персональный менеджер"
      ],
      popular: true
    },
    {
      name: "Царь",
      price: "49 900 ₽",
      features: [
        "Всё из тарифа Боярин",
        "Премиум доступ к закрытым проектам",
        "Мастермайнды и консультации",
        "Приоритетная поддержка 24/7"
      ],
      popular: false
    }
  ];

  return (
    <section id="tariffs" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Выберите свой тариф
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Подберите подходящий план для ваших задач
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tariffs.map((tariff, index) => (
            <div 
              key={index} 
              className={`card-pricing rounded-2xl p-8 relative ${
                tariff.popular ? 'ring-2 ring-primary' : ''
              }`}
            >
              {tariff.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-primary-foreground px-4 py-2 rounded-full flex items-center space-x-1 text-sm font-semibold">
                    <Star className="w-4 h-4" />
                    <span>Рекомендуется</span>
                  </div>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {tariff.name}
                </h3>
                <div className="text-4xl font-bold text-primary mb-2">
                  {tariff.price}
                </div>
                <div className="text-muted-foreground">единоразово</div>
              </div>

              <div className="space-y-4 mb-8">
                {tariff.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                className={`w-full py-3 rounded-lg font-semibold ${
                  tariff.popular 
                    ? 'btn-hero' 
                    : 'btn-outline-hero'
                }`}
              >
                Выбрать {tariff.name}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tariffs;