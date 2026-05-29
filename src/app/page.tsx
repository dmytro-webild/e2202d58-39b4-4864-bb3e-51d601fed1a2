"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Award, Leaf, Sparkles, Truck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="small"
        sizing="mediumLargeSizeMediumTitles"
        background="fluid"
        cardStyle="glass-depth"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Início",
          id: "#hero",
        },
        {
          name: "Sobre Nós",
          id: "#about",
        },
        {
          name: "Serviços",
          id: "#services",
        },
        {
          name: "Fidelidade",
          id: "#fidelity",
        },
        {
          name: "Contacto",
          id: "#contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-vector/set-vintage-laundry-emblems-labels-designed-elements_1284-38761.jpg"
      logoAlt="QUALLISEC LAVANDARIAS Logo"
      brandName="QUALLISEC LAVANDARIAS"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "radial-gradient",
      }}
      title="QUALLISEC LAVANDARIAS"
      description="Mais de 30 anos de experiência a cuidar da sua roupa com qualidade e eficiência. Serviços completos de lavandaria para todas as suas necessidades."
      kpis={[
        {
          value: "30+",
          label: "Anos de Experiência",
        },
        {
          value: "100%",
          label: "Satisfação Cliente",
        },
        {
          value: "Eco",
          label: "Limpeza Ecológica",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Contacte-nos",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/laundry-warm-clothes-hamper-wash_169016-3756.jpg"
      imageAlt="Professional laundry facility with clean clothes"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/shot-beautiful-young-businesswoman-wearing-blue-chiffon-shirt-while-standing-with-folded-arms-gray-marble-wall_158595-6769.jpg",
          alt: "Ana Sofia",
        },
        {
          src: "http://img.b2bpic.net/free-photo/bearded-male-with-long-blond-hair-holds-tablet-pc-with-red-single-speed-bicycle-park-background_613910-10146.jpg",
          alt: "João Silva",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-woman-cafe_273609-12690.jpg",
          alt: "Mariana Santos",
        },
        {
          src: "http://img.b2bpic.net/free-photo/expressive-senior-man-posing-outdoor_344912-758.jpg",
          alt: "Pedro Costa",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-handsome-young-man_158595-283.jpg",
          alt: "Filipa Mendes",
        },
      ]}
      avatarText="Mais de 1000 Clientes Satisfeitos"
      marqueeItems={[
        {
          type: "text",
          text: "Qualidade Comprovada",
        },
        {
          type: "text-icon",
          text: "Limpeza Ecológica",
          icon: Leaf,
        },
        {
          type: "text",
          text: "Serviço Rápido",
        },
        {
          type: "text-icon",
          text: "Recolha e Entrega",
          icon: Truck,
        },
        {
          type: "text",
          text: "Inovação Constante",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="Sobre Nós"
      title="QUALLISEC Lavandarias: Qualidade e Experiência"
      description="Rápida, eficiente e transparente, a Quallisec Lavandarias tornou-se num serviço de lavandaria, limpeza a seco e costura respeitado e reconhecido. A nossa equipa está preparada para cada trabalho, tratando a roupa com a habilidade e a experiência que os nossos clientes esperam."
      subdescription="O nosso principal objetivo é a qualidade do resultado final para podermos garantir a satisfação dos nossos clientes. Ao nosso alcance temos as melhores e mais recentes ferramentas para todo o cuidado e tratamento que as peças dos nossos clientes merecem."
      icon={Award}
      imageSrc="http://img.b2bpic.net/free-photo/women-choosing-white-bride-dress_1398-3908.jpg"
      imageAlt="Team of laundry professionals working diligently"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardNineteen
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          tag: "Serviço Inovador",
          title: "Wet Clean",
          subtitle: "Limpeza Ecológica Avançada",
          description: "Limpeza ecológica avançada para tecidos delicados, oferecendo resultados impecáveis sem químicos agressivos. Perfeito para peças sofisticadas e sensíveis.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-putting-clothes-dryer-indoors_23-2149117072.jpg",
          imageAlt: "Wet Clean process for delicate fabrics",
        },
        {
          tag: "Comodidade",
          title: "Self Service",
          subtitle: "Autonomia Total com Miele",
          description: "Autonomia total com máquinas Miele de última geração. Lave e seque com qualidade profissional usando detergentes ecológicos premium, em horários flexíveis e com assistência especializada quando necessário. Disponível apenas no parque subterrâneo do Continente Modelo Póvoa de Varzim.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-pouring-detergent-cap_23-2148386967.jpg",
          imageAlt: "Self Service laundromat with Miele machines",
        },
        {
          tag: "Impecável",
          title: "Engomadoria",
          subtitle: "Aspeto Perfeito Sempre",
          description: "Engomadoria profissional que garante aspeto impecável e acabamento perfeito. Cuidamos de cada detalhe para que sua roupa apresente sempre o melhor visual.",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-husband-irons-clothes-ironing-board_273609-20283.jpg",
          imageAlt: "Professional ironing of a shirt",
        },
        {
          tag: "Personalização",
          title: "Arranjos de Costura",
          subtitle: "Ajustes Perfeitos no seu Vestuário",
          description: "Arranjos de costura meticulosos realizados por profissionais experientes, oferecendo ajustes perfeitos e personalização do seu vestuário com acabamento de excelência.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-doing-jeans-patchwork-using-sewing-machine-home-diy-sewing-concept_1150-6480.jpg",
          imageAlt: "Tailoring services, sewing machine and fabric",
        },
        {
          tag: "Cuidado Especial",
          title: "Limpeza de Tapetes",
          subtitle: "Serviço ao Domicílio Conveniente",
          description: "Serviço ao domicílio que poupa seu tempo e aumenta seu conforto. Cuidamos das suas peças com excelência e devolvemos prontas a usar.",
          imageSrc: "http://img.b2bpic.net/free-photo/girl-cleaning-house-with-vacuum-cleaner_1157-46766.jpg",
          imageAlt: "Professional rug cleaning",
        },
        {
          tag: "Elegância Renovada",
          title: "Limpeza de Cortinas",
          subtitle: "Tratamento Premium para Têxteis",
          description: "Tratamento premium que restaura a vivacidade e elegância dos seus têxteis decorativos, prolongando sua vida útil e valorizando seu ambiente.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-manufacturing-clothes_23-2149007427.jpg",
          imageAlt: "Curtains being professionally cleaned",
        },
        {
          tag: "Restauração",
          title: "Limpeza de Peles",
          subtitle: "Tratamento Especializado",
          description: "Tratamento especializado com técnicas exclusivas para restaurar, revitalizar e proteger os seus artigos em pele, devolvendo o brilho original e prolongando a sua durabilidade.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-cleaning-sheepskin-with-whisk-broom_1398-431.jpg",
          imageAlt: "Leather jacket being cleaned",
        },
        {
          tag: "Transformação",
          title: "Tingimento de Vestuário",
          subtitle: "Renove as suas Peças Favoritas",
          description: "Renove seu vestuário com tingimento profissional de alta qualidade. Usamos corantes ecológicos para resultados uniformes e duradouros, dando nova vida às suas peças favoritas.",
          imageSrc: "http://img.b2bpic.net/free-photo/hand-pouring-yellow-paint-from-can_23-2148591292.jpg",
          imageAlt: "Clothes being dyed in vibrant colors",
        },
        {
          tag: "No seu Lar",
          title: "Limpeza de Têxtil ao Domicílio",
          subtitle: "Sofás, Tapetes, Colchões",
          description: "Revitalização de sofás, tapetes, cadeiras e colchões no seu lar. Eliminamos manchas, alergénios e odores com técnicas inovadoras e produtos biodegradáveis.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-with-hand-her-shoulder_23-2147617533.jpg",
          imageAlt: "Home upholstery cleaning service",
        },
        {
          tag: "Praticidade",
          title: "Recolha e Entrega",
          subtitle: "Poupança de Tempo e Conforto",
          description: "Serviço ao domicílio que poupa seu tempo e aumenta seu conforto. Cuidamos das suas peças com excelência e devolvemos prontas a usar. Consulte condições em lojas ou outro canal digital de comunicação.",
          imageSrc: "http://img.b2bpic.net/free-photo/colorimetry-specialist-with-colored-fabric-swaps_23-2150461533.jpg",
          imageAlt: "Laundry bag being picked up for delivery",
        },
      ]}
      title="Descubra a Gama Completa de Cuidados para a Sua Roupa"
      description="Desde a limpeza ecológica avançada até arranjos de costura e recolha ao domicílio, a QUALLISEC oferece soluções completas e personalizadas para todas as suas necessidades de lavandaria."
      tag="Os Nossos Serviços"
    />
  </div>

  <div id="fidelity" data-section="fidelity">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "adesao",
          badge: "Sem Custos",
          price: "Grátis",
          subtitle: "Adesão Imediata",
          buttons: [
            {
              text: "Adira Já",
              href: "#contact",
            },
          ],
          features: [
            "Sem custo de adesão",
            "Basta ter ficha com o seu contacto",
            "Começa a acumular pontos automaticamente",
          ],
        },
        {
          id: "pontos",
          badge: "Vantagem",
          price: "1 Ponto",
          subtitle: "Por Cada 7,50 € Gastos",
          buttons: [
            {
              text: "Ver Detalhes",
              href: "#services",
            },
          ],
          features: [
            "Acumule 1 ponto por cada 7,50 € gastos nos nossos serviços*",
            "Exceto peles, tingimentos ou outras promoções em vigor",
          ],
        },
        {
          id: "desconto",
          badge: "Poupança",
          badgeIcon: Sparkles,
          price: "5 €",
          subtitle: "Desconto Direto",
          buttons: [
            {
              text: "Resgate o seu Desconto",
              href: "#contact",
            },
          ],
          features: [
            "Ao atingir 15 pontos, ganha 5 € de desconto",
            "Desconto aplicável em compras superiores ou iguais a 7,50 €",
            "Aproveite as suas poupanças",
          ],
        },
      ]}
      title="Poupe Enquanto Cuida da Sua Roupa!"
      description="O nosso programa de fidelidade recompensa-o por cada visita. Acumule pontos e desfrute de descontos nos nossos serviços."
      tag="Programa de Fidelidade"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Promoções e Soluções à Sua Medida"
      tag="A Sua Lavandaria de Confiança"
      metrics={[
        {
          id: "desc-15",
          value: "15%",
          description: "Desconto Especial em Limpeza de Tapete, Cortina e Edredão.",
        },
        {
          id: "experiencia",
          value: "30+",
          description: "Anos de Experiência a Cuidar da Sua Roupa com Qualidade e Eficiência.",
        },
        {
          id: "solucao",
          value: "Sem Stress",
          description: "A Solução Perfeita para a Montanha de Roupa para Engomar, com o nosso PACK de Engomadoria.",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={true}
      testimonial="A Quallisec transformou a minha rotina! A roupa está sempre impecável e o serviço de recolha e entrega é uma maravilha. Recomendo a todos os que procuram eficiência e qualidade."
      rating={5}
      author="Ana Sofia, Cliente Satisfeita"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/shot-beautiful-young-businesswoman-wearing-blue-chiffon-shirt-while-standing-with-folded-arms-gray-marble-wall_158595-6769.jpg",
          alt: "Ana Sofia",
        },
        {
          src: "http://img.b2bpic.net/free-photo/bearded-male-with-long-blond-hair-holds-tablet-pc-with-red-single-speed-bicycle-park-background_613910-10146.jpg",
          alt: "João Silva",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-woman-cafe_273609-12690.jpg",
          alt: "Mariana Santos",
        },
        {
          src: "http://img.b2bpic.net/free-photo/expressive-senior-man-posing-outdoor_344912-758.jpg",
          alt: "Pedro Costa",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-handsome-young-man_158595-283.jpg",
          alt: "Filipa Mendes",
        },
      ]}
      ratingAnimation="blur-reveal"
      avatarsAnimation="blur-reveal"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq-1",
          title: "O que é o serviço Wet Clean?",
          content: "O Wet Clean é uma limpeza ecológica avançada para tecidos delicados, que utiliza água e produtos biodegradáveis, sem químicos agressivos. É ideal para peças sofisticadas e sensíveis, garantindo resultados impecáveis.",
        },
        {
          id: "faq-2",
          title: "Onde posso usar o serviço Self Service?",
          content: "O nosso serviço Self Service está disponível exclusivamente no parque subterrâneo do Continente Modelo Póvoa de Varzim. Oferece máquinas Miele de última geração e detergentes ecológicos premium.",
        },
        {
          id: "faq-3",
          title: "Como funciona o Programa de Fidelidade da QUALLISEC?",
          content: "A adesão é gratuita! Por cada 7,50 € gastos nos nossos serviços, acumula 1 ponto. Ao atingir 15 pontos, ganha um desconto direto de 5 € em compras iguais ou superiores a 7,50 € (exceto em peles, tingimentos ou outras promoções).",
        },
        {
          id: "faq-4",
          title: "A QUALLISEC faz recolha e entrega ao domicílio?",
          content: "Sim, oferecemos um serviço de recolha e entrega ao domicílio para sua maior comodidade. Consulte as condições e áreas de cobertura em uma das nossas lojas ou através de nossos canais digitais de comunicação.",
        },
      ]}
      sideTitle="Perguntas Frequentes"
      sideDescription="Tire as suas dúvidas sobre os nossos serviços, horários, programa de fidelidade e muito mais. Estamos aqui para ajudar!"
      faqsAnimation="slide-up"
      textPosition="left"
      showCard={true}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Contacte-nos"
      description="Estamos disponíveis para o ajudar! Encontre a lavandaria QUALLISEC mais próxima de si ou envie-nos uma mensagem diretamente."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "O seu Nome",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "O seu Email",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "O seu Telefone (opcional)",
          required: false,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "A sua Mensagem",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/push-pin-front-side-white-background_187299-40193.jpg"
      imageAlt="Map showing QUALLISEC LAVANDARIAS locations"
      mediaAnimation="none"
      mediaPosition="right"
      buttonText="Enviar Mensagem"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Navegação",
          items: [
            {
              label: "Início",
              href: "#hero",
            },
            {
              label: "Sobre Nós",
              href: "#about",
            },
            {
              label: "Serviços",
              href: "#services",
            },
            {
              label: "Fidelidade",
              href: "#fidelity",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contacto",
              href: "#contact",
            },
          ],
        },
        {
          title: "Serviços",
          items: [
            {
              label: "Wet Clean",
              href: "#services",
            },
            {
              label: "Engomadoria",
              href: "#services",
            },
            {
              label: "Limpeza de Tapetes",
              href: "#services",
            },
            {
              label: "Recolha e Entrega",
              href: "#services",
            },
            {
              label: "Arranjos de Costura",
              href: "#services",
            },
            {
              label: "Tingimentos",
              href: "#services",
            },
          ],
        },
        {
          title: "Contactos",
          items: [
            {
              label: "Póvoa de Varzim (CC Continente): 932 770 966",
              href: "tel:+351932770966",
            },
            {
              label: "Vila do Conde (CC Continente): 932 770 968",
              href: "tel:+351932770968",
            },
            {
              label: "Póvoa de Varzim (Av. Mouzinho): 932 770 967",
              href: "tel:+351932770967",
            },
            {
              label: "Vila do Conde (Av. Baltazar): 932 770 969",
              href: "tel:+351932770969",
            },
            {
              label: "Email: quallisec@gmail.com",
              href: "mailto:quallisec@gmail.com",
            },
          ],
        },
      ]}
      logoText="QUALLISEC LAVANDARIAS"
      copyrightText="© 2024 QUALLISEC LAVANDARIAS. Todos os direitos reservados."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
