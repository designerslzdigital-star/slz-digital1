import { ArrowUpRight, Blocks, Bot, Code2, LifeBuoy, ShieldCheck, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import softwareImage from "@/assets/software-sector-office.webp.asset.json";

const solutions = [
  { icon: Code2, title: "Sistemas sob medida", description: "Gestão, portais e ferramentas desenvolvidos para a sua operação." },
  { icon: Bot, title: "CRM e automação com IA", description: "Conecte atendimento, leads e vendas em um só fluxo." },
  { icon: Blocks, title: "Plataformas SaaS", description: "Transforme sua ideia em um produto digital por assinatura." },
  { icon: Workflow, title: "Integrações e dados", description: "Conecte ferramentas e acompanhe os indicadores do negócio." },
  { icon: ShieldCheck, title: "Pentest e cibersegurança", description: "Testamos a segurança dos seus sistemas e mostramos as brechas antes que virem prejuízo." },
  { icon: LifeBuoy, title: "Resgate de projetos com IA", description: "Começou um projeto com IA e ele travou? Assumimos de onde parou e colocamos para funcionar." },
];

const badges = ["Sob medida", "Automação e IA", "Cibersegurança", "Resgate de IA"];

const whatsappUrl = `https://wa.me/5598982990007?text=${encodeURIComponent("Olá, vim pelo site da SLZ Digital e quero avaliar o desenvolvimento de um software ou sistema, um teste de segurança ou o resgate de um projeto com IA que travou.")}`;

const SoftwareSector = () => (
  <section id="sistemas" aria-labelledby="software-title" className="scroll-mt-28 py-20">
    <div className="container mx-auto px-4">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="relative min-w-0">
          <div className="overflow-hidden rounded-lg border border-primary/20">
            <img
              src={softwareImage.url}
              alt="Notebook sobre uma mesa de escritório exibindo o painel de métricas da SLZ Digital, com caneca da marca e uma planta ao lado"
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="relative mx-4 -mt-6 grid grid-cols-2 divide-x divide-primary/20 rounded-lg border border-primary/25 bg-card px-2 py-4 sm:mx-6 sm:grid-cols-4">
            {badges.map((label) => (
              <p key={label} className="px-2 text-center font-heading text-xs font-semibold text-foreground sm:text-sm">{label}</p>
            ))}
          </div>
        </div>

        <div className="min-w-0 space-y-6">
          <p className="font-heading text-xs uppercase tracking-[0.2em] text-muted-foreground">Tecnologia e Desenvolvimento</p>
          <h2 id="software-title" className="font-heading text-3xl font-bold leading-tight md:text-4xl">
            Desenvolvimento de <span className="text-primary">Software, Sistemas e SaaS</span>
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Desenvolvemos soluções sob medida para organizar sua operação, automatizar processos e conectar dados. Também testamos a segurança dos seus sistemas e assumimos projetos com IA que começaram e travaram no meio do caminho.
          </p>

          <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {solutions.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-start gap-3">
                <Icon aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h3 className="font-heading text-sm font-semibold text-foreground">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </div>
            ))}
          </div>

          <Button variant="cyan" size="lg" className="h-auto min-h-11 w-full whitespace-normal px-4 py-3" asChild>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              CONVERSAR SOBRE MEU PROJETO
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </a>
          </Button>
        </div>
      </div>
    </div>
  </section>
);

export default SoftwareSector;
