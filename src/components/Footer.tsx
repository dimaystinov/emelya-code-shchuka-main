import { Button } from "@/components/ui/button";

const Footer = () => {
  const scrollToTariffs = () => {
    const element = document.getElementById('tariffs');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark-navy text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="text-2xl">🐟</div>
              <div className="text-xl font-semibold">Емеля Код</div>
            </div>
            <p className="text-lg text-white/80 mb-6">
              Начните использовать ИИ Щуку уже сегодня и ускорьте разработку в разы!
            </p>
            <Button 
              onClick={scrollToTariffs}
              className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-semibold"
            >
              Выбрать тариф сейчас
            </Button>
          </div>
          
          <div className="text-right">
            <div className="space-y-2 text-white/60">
              <div>© 2024 Емеля Код. Все права защищены.</div>
              <div className="space-x-4">
                <a href="#" className="hover:text-white transition-colors">
                  Политика конфиденциальности
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Условия использования
                </a>
              </div>
              <div className="mt-4">
                <div>Техническая поддержка:</div>
                <div className="text-white">support@emelya-code.ru</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;