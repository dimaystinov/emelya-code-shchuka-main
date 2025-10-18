import { Button } from "@/components/ui/button";

const Header = () => {
  const scrollToTariffs = () => {
    const element = document.getElementById('tariffs');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="text-2xl font-bold text-primary">🐟</div>
          <div className="text-xl font-semibold text-foreground">Емеля Код</div>
        </div>
        
        <Button 
          onClick={scrollToTariffs}
          className="btn-hero px-6 py-2 rounded-lg"
        >
          Выбрать тариф
        </Button>
      </div>
    </header>
  );
};

export default Header;