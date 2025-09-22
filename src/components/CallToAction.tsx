import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Award, Zap, Instagram } from "lucide-react";
import salonImage from "@/assets/salon-interior.jpg";
const CallToAction = () => {
  const benefits = [{
    icon: Clock,
    text: "Acesso vitalício ao conteúdo",
    color: "text-primary"
  }, {
    icon: Users,
    text: "Comunidade exclusiva de alunas",
    color: "text-accent"
  }, {
    icon: Award,
    text: "Certificado de conclusão",
    color: "text-primary"
  }, {
    icon: Zap,
    text: "Resultados em 30 dias",
    color: "text-accent"
  }];
  return <section className="py-20 px-4 bg-gradient-to-br from-secondary via-secondary/95 to-accent/20 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-10">
        <img src={salonImage} alt="Salon Interior" className="w-full h-full object-cover" />
      </div>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="w-full h-full bg-primary/5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23e91e63' fill-opacity='0.05'%3E%3Cpath d='M0 0h60v60H0z'/%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 py-8">
            <Badge variant="outline" className="mb-4 border-white text-white bg-white/10">
              🔥 Oferta Limitada
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-relaxed px-4 py-2">
              Transforme sua
              <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Carreira Hoje!
              </span>
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Não perca a oportunidade de se tornar uma especialista em Mega Hair
            </p>
          </div>

          <Card className="bg-white/95 backdrop-blur-sm border-white/20 shadow-2xl">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="text-center md:text-left mb-6">
                    <div className="text-5xl font-bold text-primary mb-2">R$ 150,00</div>
                    <p className="text-muted-foreground">Investimento único</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {benefits.map((benefit, index) => <div key={index} className="flex items-center gap-2">
                        <benefit.icon className={`w-5 h-5 ${benefit.color}`} />
                        <span className="text-sm font-medium">{benefit.text}</span>
                      </div>)}
                  </div>
                </div>

                <div className="text-center">
                  <Button variant="cta" className="w-full mb-4 h-14 text-xl" asChild>
                    <a href="https://pay.kiwify.com.br/NmYhaLd" target="_blank" rel="noopener noreferrer">
                      Garantir Minha Vaga Agora
                    </a>
                  </Button>
                  
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>✅ Pagamento 100% seguro</p>
                    <p>✅ Garantia de 7 dias</p>
                    <p>✅ Suporte especializado</p>
                  </div>

                  <div className="mt-6 p-4 bg-destructive/10 rounded-lg border border-destructive/20">
                    <p className="text-destructive font-semibold text-sm">
                      ⏰ Restam apenas 48 horas para esta oferta!
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Após esse período, o valor volta para R$ 997
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-8">
            <a
              href="https://www.instagram.com/fatima.megahair/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors group"
            >
              <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="text-lg font-medium">@fatima.megahair</span>
            </a>
            <p className="text-white/70 text-sm mt-2">Siga nosso Instagram para dicas e resultados incríveis!</p>
          </div>
        </div>
      </div>
    </section>;
};
export default CallToAction;