import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, ArrowRight } from 'lucide-react';
import { blogTracking } from '../utils/tracking';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: '5 Erros Fatais no Currículo que Afastam Recrutadores',
    excerpt: 'Descubra os principais erros que podem estar impedindo você de conseguir entrevistas e como corrigi-los de forma estratégica.',
    image: 'https://images.unsplash.com/photo-1628149588806-04e41a81a945?w=800&q=80',
    date: '15 Nov 2025',
    readTime: '5 min',
    content: `
      <p>Seu currículo é o seu cartão de visitas no mercado de trabalho. Mesmo com excelentes qualificações, erros simples podem fazer com que seu documento seja descartado em segundos. Vamos explorar os 5 erros mais comuns e como evitá-los.</p>
      
      <h3>1. Currículo Genérico e Sem Foco</h3>
      <p>Muitos profissionais cometem o erro de enviar o mesmo currículo para todas as vagas. Cada oportunidade é única e seu currículo deve refletir isso. Personalize seu documento destacando as experiências e habilidades mais relevantes para a posição desejada.</p>
      
      <h3>2. Falta de Resultados Mensuráveis</h3>
      <p>Em vez de apenas listar responsabilidades, mostre seus resultados. Use números, porcentagens e métricas concretas. Por exemplo: "Aumentei as vendas em 35% em 6 meses" é muito mais impactante do que "Responsável por vendas".</p>
      
      <h3>3. Excesso de Informações</h3>
      <p>Recrutadores gastam em média 6 segundos lendo um currículo. Mantenha seu documento conciso, focado e fácil de escanear. Idealmente, 1-2 páginas são suficientes.</p>
      
      <h3>4. Design Confuso ou Ultrapassado</h3>
      <p>Um layout limpo e profissional faz diferença. Evite fontes estranhas, cores excessivas ou formatações complicadas. A simplicidade e legibilidade são fundamentais.</p>
      
      <h3>5. Erros de Português e Falta de Revisão</h3>
      <p>Erros gramaticais transmitem falta de atenção aos detalhes. Revise múltiplas vezes e, se possível, peça para outra pessoa revisar também.</p>
      
      <p>Corrigir esses erros pode ser a diferença entre ser chamado para entrevistas ou ficar sem resposta. Se precisar de ajuda para otimizar seu currículo, estou à disposição para uma consultoria personalizada.</p>
    `,
  },
  {
    id: 2,
    title: 'Como Otimizar Seu LinkedIn e Atrair Recrutadores',
    excerpt: 'Estratégias práticas para transformar seu perfil do LinkedIn em um ímã de oportunidades profissionais.',
    image: 'https://images.unsplash.com/photo-1762330471769-47ffee22607f?w=800&q=80',
    date: '8 Nov 2025',
    readTime: '7 min',
    content: `
      <p>O LinkedIn é a ferramenta mais poderosa para networking profissional e busca de oportunidades. No entanto, a maioria dos profissionais não utiliza todo o potencial da plataforma. Veja como se destacar.</p>
      
      <h3>Foto e Banner Profissionais</h3>
      <p>Sua foto de perfil deve ser profissional, com boa iluminação e fundo neutro. O banner é um espaço valioso para comunicar sua proposta de valor ou área de atuação.</p>
      
      <h3>Headline Estratégica</h3>
      <p>Não use apenas seu cargo atual. Sua headline deve comunicar o que você faz e o valor que oferece. Exemplo: "Gerente de Marketing Digital | Especialista em Growth e Performance | Aumento de ROI".</p>
      
      <h3>Sobre: Conte Sua História</h3>
      <p>A seção "Sobre" é sua chance de se conectar humanamente com quem visita seu perfil. Conte sua trajetória, suas paixões profissionais e o que você busca. Escreva na primeira pessoa para criar conexão.</p>
      
      <h3>Experiências com Resultados</h3>
      <p>Assim como no currículo, destaque seus resultados e conquistas em cada experiência. Use bullet points para facilitar a leitura.</p>
      
      <h3>Habilidades e Recomendações</h3>
      <p>Adicione suas principais habilidades e peça recomendações de colegas, gestores e clientes. Isso adiciona credibilidade ao seu perfil.</p>
      
      <h3>Seja Ativo na Plataforma</h3>
      <p>Compartilhe conteúdo relevante, comente em posts da sua área e publique suas próprias reflexões. A atividade aumenta sua visibilidade no algoritmo do LinkedIn.</p>
      
      <h3>Configure para "Aberto a Trabalho"</h3>
      <p>Se você está buscando novas oportunidades, ative a opção "Aberto a Trabalho". Você pode escolher se quer que isso seja visível apenas para recrutadores.</p>
      
      <p>Um perfil otimizado no LinkedIn pode fazer oportunidades chegarem até você. Invista tempo nessa ferramenta essencial da sua carreira.</p>
    `,
  },
  {
    id: 3,
    title: 'Recolocação Profissional: 7 Passos para o Sucesso',
    excerpt: 'Um guia completo para quem está em transição de carreira e busca recolocação no mercado de trabalho.',
    image: 'https://images.unsplash.com/photo-1758876202014-6b2062bed4e8?w=800&q=80',
    date: '1 Nov 2025',
    readTime: '8 min',
    content: `
      <p>A recolocação profissional pode ser desafiadora, mas com a estratégia certa, você pode transformar esse momento em uma oportunidade de crescimento. Aqui está um roteiro testado e comprovado.</p>
      
      <h3>1. Faça uma Autoavaliação Honesta</h3>
      <p>Antes de começar a busca, reflita sobre suas habilidades, conquistas, valores e o que você realmente deseja na próxima fase da sua carreira. Essa clareza é fundamental.</p>
      
      <h3>2. Atualize Seus Materiais</h3>
      <p>Currículo, LinkedIn e portfólio (se aplicável) devem estar impecáveis e alinhados com seus objetivos. Este é o momento de investir em uma revisão profissional.</p>
      
      <h3>3. Defina Seu Alvo</h3>
      <p>Qual tipo de empresa você quer trabalhar? Em que posição? Em qual setor? Quanto mais específico for seu alvo, mais eficaz será sua busca.</p>
      
      <h3>4. Networking Estratégico</h3>
      <p>70% das vagas são preenchidas por indicação. Reative contatos, participe de eventos da sua área, entre em grupos relevantes no LinkedIn. Networking não é pedir emprego, é construir relacionamentos genuínos.</p>
      
      <h3>5. Candidate-se de Forma Inteligente</h3>
      <p>Qualidade importa mais que quantidade. É melhor enviar 10 candidaturas bem personalizadas do que 100 genéricas. Pesquise a empresa, adapte seu currículo e escreva uma carta de apresentação específica.</p>
      
      <h3>6. Prepare-se Para Entrevistas</h3>
      <p>Estude a técnica STAR (Situação, Tarefa, Ação, Resultado) para responder perguntas comportamentais. Pratique suas respostas, mas evite parecer robotizado.</p>
      
      <h3>7. Cuide da Sua Saúde Mental</h3>
      <p>A busca por recolocação pode ser emocionalmente desgastante. Estabeleça rotinas, pratique exercícios, mantenha hobbies e, se necessário, busque apoio profissional.</p>
      
      <p>Lembre-se: recolocação é uma questão de quando, não de se. Com estratégia, persistência e apoio adequado, você chegará lá. Se precisar de mentoria nesse processo, estou aqui para ajudar.</p>
    `,
  },
  {
    id: 4,
    title: 'Como se Preparar Para Entrevistas de Emprego',
    excerpt: 'Técnicas comprovadas para brilhar em entrevistas e aumentar suas chances de aprovação.',
    image: 'https://images.unsplash.com/photo-1758518730380-04c8e0d57b68?w=800&q=80',
    date: '25 Out 2025',
    readTime: '6 min',
    content: `
      <p>A entrevista de emprego é o momento decisivo do processo seletivo. Mesmo sendo o candidato mais qualificado, uma preparação inadequada pode comprometer suas chances. Veja como se preparar estrategicamente.</p>
      
      <h3>Pesquise a Empresa a Fundo</h3>
      <p>Conheça a missão, valores, produtos/serviços, cultura organizacional e notícias recentes da empresa. Visite o site, LinkedIn corporativo e leia avaliações no Glassdoor. Demonstrar conhecimento impressiona entrevistadores.</p>
      
      <h3>Domine a Técnica STAR</h3>
      <p>Para perguntas comportamentais, use o método STAR: Situação (contexto), Tarefa (seu papel), Ação (o que você fez) e Resultado (impacto gerado). Prepare 5-7 histórias de conquistas que podem ser adaptadas.</p>
      
      <h3>Pratique Respostas Comuns</h3>
      <p>Ensaie respostas para perguntas frequentes: "Fale sobre você", "Quais são seus pontos fortes e fracos?", "Por que quer trabalhar aqui?", "Onde se vê daqui a 5 anos?". Pratique em voz alta até soar natural.</p>
      
      <h3>Prepare Perguntas Inteligentes</h3>
      <p>No final, quando perguntarem se você tem dúvidas, faça perguntas que demonstrem interesse genuíno: sobre desafios da posição, expectativas para os primeiros 90 dias, cultura do time, oportunidades de crescimento.</p>
      
      <h3>Cuide da Apresentação</h3>
      <p>Vista-se adequadamente para a cultura da empresa (quando presencial). Para entrevistas online, teste câmera, microfone e iluminação. Escolha um fundo neutro e organize o ambiente ao seu redor.</p>
      
      <h3>Linguagem Corporal Importa</h3>
      <p>Mantenha contato visual, postura ereta, aperto de mão firme (presencial) e sorria naturalmente. Evite cruzar os braços, mexer demais ou olhar para baixo constantemente.</p>
      
      <h3>Follow-up Pós-Entrevista</h3>
      <p>Envie um email de agradecimento em até 24 horas, reiterando seu interesse e destacando um ponto-chave da conversa. Isso demonstra profissionalismo e mantém você na memória dos entrevistadores.</p>
      
      <p>Preparação é a chave para transformar nervosismo em confiança. Com estas técnicas, você estará pronto para impressionar em qualquer entrevista!</p>
    `,
  },
  {
    id: 5,
    title: 'Negociação Salarial: Como Conseguir o Que Você Merece',
    excerpt: 'Estratégias práticas para negociar salário com confiança e profissionalismo.',
    image: 'https://images.unsplash.com/photo-1681505526188-b05e68c77582?w=800&q=80',
    date: '18 Out 2025',
    readTime: '7 min',
    content: `
      <p>Negociar salário é uma das habilidades mais importantes (e negligenciadas) da carreira. Muitos profissionais aceitam a primeira oferta por medo ou desconhecimento. Veja como negociar de forma eficaz.</p>
      
      <h3>Faça Sua Pesquisa de Mercado</h3>
      <p>Antes de qualquer negociação, conheça a faixa salarial da posição. Use sites como Glassdoor, LinkedIn Salary, Vagas.com e converse com profissionais da área. Conhecimento é poder negociador.</p>
      
      <h3>Nunca Dê o Número Primeiro</h3>
      <p>Quando perguntado sobre expectativa salarial, devolva a pergunta: "Gostaria de entender melhor a faixa que vocês têm aprovada para esta posição". Quem fala primeiro geralmente perde poder de negociação.</p>
      
      <h3>Considere o Pacote Completo</h3>
      <p>Salário é importante, mas não é tudo. Avalie benefícios (VR, VT, plano de saúde, home office), bônus, participação em lucros, oportunidades de crescimento, cultura e horário flexível. Às vezes, um salário menor com melhor pacote vale mais.</p>
      
      <h3>Apresente Seu Valor com Dados</h3>
      <p>Justifique sua expectativa com resultados concretos: "No meu último projeto, aumentei a eficiência em 40% e economizei R$ 200mil/ano para a empresa". Números fortalecem sua posição.</p>
      
      <h3>Use o Timing a Seu Favor</h3>
      <p>O melhor momento para negociar é quando você tem uma oferta na mão, mas antes de aceitar. Evite negociar muito cedo (primeira entrevista) ou muito tarde (já aceitou verbalmente).</p>
      
      <h3>Seja Profissional e Positivo</h3>
      <p>Mantenha o tom colaborativo: "Estou muito animado com esta oportunidade. Com base na minha experiência e pesquisa de mercado, estava pensando em uma faixa de X a Y. Há flexibilidade para discutirmos isso?".</p>
      
      <h3>Esteja Preparado Para Recusar</h3>
      <p>Se a oferta final estiver muito abaixo de suas expectativas e necessidades, tenha coragem de recusar respeitosamente. Aceitar um salário inadequado pode gerar frustração e prejudicar seu desempenho.</p>
      
      <p>Lembre-se: empresas esperam que você negocie. Negociar demonstra que você conhece seu valor e sabe se posicionar profissionalmente.</p>
    `,
  },
  {
    id: 6,
    title: 'Networking Eficaz: Como Construir Relacionamentos Profissionais',
    excerpt: 'Aprenda a fazer networking autêntico que gera oportunidades reais de carreira.',
    image: 'https://images.unsplash.com/photo-1763739528420-bdc297ff4ec7?w=800&q=80',
    date: '10 Out 2025',
    readTime: '6 min',
    content: `
      <p>Networking não é sobre colecionar cartões de visita ou adicionar pessoas aleatoriamente no LinkedIn. É sobre construir relacionamentos genuínos que podem abrir portas ao longo da sua carreira.</p>
      
      <h3>Mude Sua Mentalidade</h3>
      <p>Networking não é "usar" pessoas para conseguir emprego. É sobre trocar valor, aprender, ajudar e ser ajudado. Quando você aborda com mentalidade de contribuir, não apenas extrair, os relacionamentos fluem naturalmente.</p>
      
      <h3>Comece Com Quem Você Já Conhece</h3>
      <p>Não precisa começar do zero. Reconecte-se com ex-colegas, professores, amigos de faculdade. Envie uma mensagem genuína perguntando como estão, sem pedir nada. O networking começa com reaquecer conexões existentes.</p>
      
      <h3>Participe de Eventos da Sua Área</h3>
      <p>Conferências, meetups, workshops e webinars são oportunidades perfeitas para conhecer pessoas com interesses similares. Prepare um "elevator pitch" de 30 segundos sobre você, mas foque mais em ouvir do que falar.</p>
      
      <h3>Seja Ativo no LinkedIn</h3>
      <p>Comente posts relevantes de forma inteligente, compartilhe artigos com sua perspectiva, publique conteúdo sobre sua área. Visibilidade consistente atrai oportunidades. Não apenas curta - adicione valor nos comentários.</p>
      
      <h3>Faça Perguntas e Ouça Ativamente</h3>
      <p>Quando conhecer alguém novo, mostre interesse genuíno. Faça perguntas sobre o trabalho deles, desafios, aprendizados. As pessoas adoram falar sobre suas experiências quando sentem que alguém realmente se importa.</p>
      
      <h3>Ofereça Ajuda Primeiro</h3>
      <p>Viu um artigo interessante? Compartilhe com alguém que pode se beneficiar. Conhece alguém procurando X? Faça uma apresentação. Networking é uma via de mão dupla - quanto mais você dá, mais recebe.</p>
      
      <h3>Mantenha Contato Regularmente</h3>
      <p>Não apareça só quando precisa de algo. Envie mensagens ocasionais: parabenize por conquistas, compartilhe conteúdo relevante, convide para um café virtual. Relacionamentos precisam de manutenção constante.</p>
      
      <h3>Seja Autêntico</h3>
      <p>Não tente ser quem você não é ou fingir interesses. As melhores conexões profissionais acontecem quando você é genuíno. Autenticidade atrai as pessoas certas para sua rede.</p>
      
      <p>Lembre-se: networking é sobre pessoas, não transações. Invista tempo em construir relacionamentos reais e as oportunidades virão naturalmente.</p>
    `,
  },
];

interface BlogProps {
  onPostClick: (post: BlogPost) => void;
}

export function Blog({ onPostClick }: BlogProps) {
  const handlePostClick = (post: BlogPost) => {
    blogTracking.postClick(post.title, post.id);
    onPostClick(post);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-slate-900 mb-4">
            Blog: Conteúdo de Carreira
          </h2>
          <p className="text-slate-600 text-lg">
            Dicas, estratégias e insights para impulsionar sua carreira profissional
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article 
              key={post.id}
              className="group cursor-pointer bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300"
              onClick={() => handlePostClick(post)}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <ImageWithFallback
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </span>
                  <span>•</span>
                  <span>{post.readTime} de leitura</span>
                </div>
                
                <h3 className="text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-slate-600 mb-4">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center text-blue-600 group-hover:gap-2 transition-all">
                  <span>Ler mais</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}