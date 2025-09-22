import { Button } from "@/components/ui/button";
import { Play, Volume2, VolumeX } from "lucide-react";
import { useState, useRef } from "react";
const HeroSection = () => {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(!isMuted);
    }
  };

  return <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-secondary via-secondary/90 to-accent/20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="w-full h-full bg-primary/5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23e91e63' fill-opacity='0.1'%3E%3Cpath d='M0 0h60v60H0z'/%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      </div>
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-4rem)]">
          {/* Content */}
          <div className="text-center lg:text-left py-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-relaxed py-2">
              Método
              <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Mega Hair
              </span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-white/90 mb-8 leading-relaxed">
              Domine as principais técnicas de alongamento capilar e transforme sua carreira na beleza
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="hero" size="lg" className="text-lg" asChild>
                <a href="https://pay.kiwify.com.br/NmYhaLd" target="_blank" rel="noopener noreferrer">
                  Quero Me Inscrever Agora
                </a>
              </Button>
              <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white" asChild>
                <a href="https://pay.kiwify.com.br/NmYhaLd" target="_blank" rel="noopener noreferrer">
                  Saiba Mais
                </a>
              </Button>
            </div>
            
            <div className="mt-8 flex items-center justify-center lg:justify-start gap-4 text-white/80">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                <span>6 Técnicas Modernas</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-accent rounded-full"></span>
                <span>Certificado Incluso</span>
              </div>
            </div>
          </div>
          
          {/* Video Section */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="aspect-video rounded-xl relative overflow-hidden">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                >
                  <source src="/apresentacao-curso-mega-hair.mp4" type="video/mp4" />
                  Seu navegador não suporta vídeo HTML5.
                </video>
                
                {/* Mute/Unmute Button */}
                <button
                  onClick={toggleMute}
                  className="absolute top-4 right-4 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors backdrop-blur-sm"
                  aria-label={isMuted ? "Ativar som" : "Desativar som"}
                >
                  {isMuted ? (
                    <VolumeX className="w-5 h-5 text-white" />
                  ) : (
                    <Volume2 className="w-5 h-5 text-white" />
                  )}
                </button>
                
                {/* Video Overlay Text */}
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <p className="text-white text-lg font-semibold drop-shadow-lg">
                    Vídeo de Apresentação do Curso
                  </p>
                  <p className="text-white/90 text-sm mt-1 drop-shadow-lg">
                    Conheça o método que vai transformar sua carreira
                  </p>
                </div>
              </div>
              
              <div className="mt-4 text-center">
                <p className="text-white/90 font-semibold">✨ Métodos que transforma</p>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/20 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>;
};
export default HeroSection;