import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import heroImage from "@/assets/hero-pike.png";

const Hero = () => {
  const scrollToTariffs = () => {
    const element = document.getElementById('tariffs');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="pt-24 pb-16 bg-gradient-hero text-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Емеля Код — ИИ Щука пишет код за вас
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-white/90 leading-relaxed">
              Нейросервис для быстрой генерации готовых приложений по щучьему велению, вашему хотенью
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-6 h-6 text-white" />
                <span className="text-lg">Бесплатный Сервер куда можно будет хостить ботов и сайты</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-6 h-6 text-white" />
                <span className="text-lg">Бесплатный ВПН Outline на наших серверах</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-6 h-6 text-white" />
                <span className="text-lg">Оплаты с зарубежных карт по себестоимости</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-6 h-6 text-white" />
                <span className="text-lg">Максимально эффективные инструменты для разработки и повседневных дел</span>
              </div>
            </div>

            <Button 
              onClick={scrollToTariffs}
              className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-3 rounded-lg font-semibold shadow-lg"
            >
              Выбрать тариф
            </Button>
          </div>
          
          <div className="animate-fade-in-up">
            <img 
              src={heroImage} 
              alt="ИИ Щука - помощник программиста"
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;