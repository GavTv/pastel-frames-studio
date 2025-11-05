import FooterAnimation from "./FooterAnimation";

const Footer = () => {
  return (
    <footer className="relative py-12 overflow-hidden border-t border-primary/20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-card to-background" />
      
      {/* Subtle glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-32 bg-primary/10 blur-[100px]" />
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="mb-6">
          <div className="text-5xl font-black bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent uppercase tracking-wider">
            Portfolio
          </div>
        </div>
        
        <div className="w-20 h-0.5 bg-gradient-to-r from-primary to-accent mx-auto mb-6" />
        
        <p className="text-lg text-muted-foreground uppercase tracking-widest">
          © 2025 Все права зарезервированы
        </p>
      </div>
      
      <FooterAnimation />
    </footer>
  );
};

export default Footer;
