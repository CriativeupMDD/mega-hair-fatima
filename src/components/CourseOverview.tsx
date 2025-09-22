import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, CheckCircle2, Sparkles, TrendingUp } from "lucide-react";
const CourseOverview = () => {
  const objectives = ["Executar diferentes técnicas de Mega Hair", "Realizar diagnósticos capilares", "Oferecer serviços personalizados e de qualidade", "Ampliar o portfólio do seu salão e atrair mais clientes"];
  const techniques = [{
    name: "Microlink",
    level: "Iniciante"
  }, {
    name: "Cápsula de Queratina",
    level: "Intermediário"
  }, {
    name: "Nó Italiano",
    level: "Intermediário"
  }, {
    name: "Ponto Americano",
    level: "Avançado"
  }, {
    name: "Fita Adesiva",
    level: "Iniciante"
  }, {
    name: "Microcápsula",
    level: "Avançado"
  }];
  const differentials = ["Conteúdo prático e direto ao ponto", "Técnicas modernas e atualizadas", "Estratégias de mercado para você se destacar", "Apoio para aplicar o aprendizado na vida real"];
  const getLevelColor = (level: string) => {
    switch (level) {
      case "Iniciante":
        return "bg-green-500/10 text-green-600 border-green-500/20";
      case "Intermediário":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";
      case "Avançado":
        return "bg-red-500/10 text-red-600 border-red-500/20";
      default:
        return "bg-gray-500/10 text-gray-600 border-gray-500/20";
    }
  };
  return <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Welcome Section */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary text-primary">
            👩‍🏫 Boas-vindas
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Seja muito bem-vinda ao 
            <span className="text-primary"> Método Mega Hair!</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            É uma honra ter você conosco nesta jornada de transformação, onde você aprenderá 
            passo a passo como dominar as principais técnicas de alongamento capilar.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Objectives */}
          <Card className="border-primary/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">🎯 Objetivo do Curso</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-6">Capacitar você para se tornar um(a) profissional de excelência, apta a:</p>
              <div className="space-y-3">
                {objectives.map((objective, index) => <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">{objective}</span>
                  </div>)}
              </div>
            </CardContent>
          </Card>

          {/* What You'll Learn */}
          <Card className="border-accent/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="text-2xl">✨ O que você vai aprender</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {techniques.map((technique, index) => <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <span className="font-semibold">{technique.name}</span>
                    <Badge className={getLevelColor(technique.level)}>
                      {technique.level}
                    </Badge>
                  </div>)}
              </div>
              <div className="mt-6 space-y-2 text-sm text-muted-foreground">
                <p>• Colocação e remoção das técnicas</p>
                <p>• Diagnóstico de cada cabelo</p>
                <p>• Como introduzir o Mega Hair em seu salão</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Differentials */}
        <Card className="border-secondary/20 shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3 justify-center">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-secondary" />
              </div>
              <CardTitle className="text-2xl">🚀 Diferenciais</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {differentials.map((differential, index) => <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/10">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-foreground font-medium">{differential}</span>
                </div>)}
            </div>
          </CardContent>
        </Card>

        {/* Purpose */}
        <div className="text-center mt-16 p-8 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
          <h3 className="text-2xl font-bold mb-4">💇‍♀️ Nosso Propósito</h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Não é apenas ensinar técnicas, mas <strong className="text-primary">transformar carreiras</strong> e 
            gerar novas oportunidades através da beleza.
          </p>
        </div>
      </div>
    </section>;
};
export default CourseOverview;