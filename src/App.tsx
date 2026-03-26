import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  MessageCircle,
} from 'lucide-react';

function App() {
  const [indiceImagemAtual, setIndiceImagemAtual] = useState(0);
  const [dadosFormulario, setDadosFormulario] = useState({
    nome: '',
    email: '',
    telefone: '',
    mensagem: '',
  });

  const imagensInfraestrutura = [
    '/infraestrutura-1.jpg',
    '/infraestrutura-2.jpg',
    '/infraestrutura-3.jpg',
  ];

  const depoimentos = [
    {
      texto:
        '“Cada detalhe respira cuidado. Ruas arborizadas, segurança 24 horas e uma vista que acalma. Foi amor à primeira vista.”',
      autor: 'Aline R.',
    },
    {
      texto:
        '“Perfeito para criar memórias. Lazer completo, silêncio gostoso e pôr do sol cinematográfico.”',
      autor: 'Família Novaes',
    },
    {
      texto:
        '“Incrível, familiar e lindo. Clima de casa de campo com conforto de condomínio. As crianças adoraram o bosque no primeiro dia.”',
      autor: 'Marina e Gustavo',
    },
  ];

  const diferenciais = [
    {
      titulo: 'Natureza',
      imagem: '/natureza.jpg',
      descricao:
        'Com ampla área verde e bosque privativo, o Quintas da Boa Vista traz uma verdadeira conexão com a natureza.',
    },
    {
      titulo: 'Lazer',
      imagem: '/lazer.jpg',
      descricao:
        'Estrutura premium e completa, com ambientes onde momentos se transformam em boas memórias e seu bem-estar ocupa o centro de cada detalhe.',
    },
    {
      titulo: 'Segurança',
      imagem: '/segunranca.jpg',
      descricao:
        'Segurança 24 horas, controle de acesso e monitoramento para a rotina da família com mais tranquilidade.',
    },
    {
      titulo: 'Comodidade',
      imagem: '/comodidade.jpg',
      descricao:
        'Próximo a hospitais, escolas, supermercados e serviços, com acesso estratégico para o dia a dia.',
    },
  ];

  const aoClicarAnterior = () => {
    setIndiceImagemAtual((anterior) =>
      anterior === 0 ? imagensInfraestrutura.length - 1 : anterior - 1
    );
  };

  const aoClicarProxima = () => {
    setIndiceImagemAtual((anterior) =>
      anterior === imagensInfraestrutura.length - 1 ? 0 : anterior + 1
    );
  };

  const aoMudarFormulario = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setDadosFormulario((anterior) => ({ ...anterior, [name]: value }));
  };

  const aoEnviarFormulario = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Formulário enviado:', dadosFormulario);
    setDadosFormulario({
      nome: '',
      email: '',
      telefone: '',
      mensagem: '',
    });
  };

  return (
    <div className="w-full bg-[#120b08] text-white">
      <section
        className="relative min-h-screen bg-cover bg-center"
        style={{
          backgroundImage: "url('/inicio.png')",
        }}
      >
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80" />

        <div className="relative z-10 flex min-h-screen flex-col items-center justify-between px-4 py-8 md:py-10">
          <div className="pt-4 md:pt-6">
            <img
              src="/logo.png"
              alt="Quintas da Boa Vista"
              className="mx-auto w-40 object-contain md:w-56 lg:w-64"
            />
          </div>

          <div className="w-full max-w-6xl">
            <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
              <div>
                <p className="mb-1 text-sm uppercase tracking-[0.25em] text-[#d6b98a]">
                  Inspirado nas tradicionais
                </p>
                <h2 className="font-serif text-2xl text-[#e9d2a8] md:text-3xl">
                  QUINTAS PORTUGUESAS
                </h2>
              </div>

              <div className="md:text-right">
                <p className="mb-1 text-sm uppercase tracking-[0.25em] text-[#d6b98a]">
                  Condomínio de lotes
                </p>
                <h2 className="font-serif text-xl text-[#e9d2a8] md:text-2xl">
                  EM ARAÇOIABA DA SERRA / SP
                </h2>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden px-4 py-16 md:py-24"
        style={{
          backgroundImage: "url('/fundo2.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex items-start justify-between gap-4">
            <h2 className="w-full text-center font-serif text-3xl text-[#d7ba85] md:text-5xl">
              A morada dos seus novos capítulos
            </h2>

            <a
              href="https://wa.me/5500000000000"
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full bg-[#ccb07f] p-3 transition hover:opacity-90 md:flex"
              aria-label="WhatsApp"
            >
              <MessageCircle className="text-[#2a130d]" size={28} />
            </a>
          </div>

          <div className="grid items-center gap-10 md:grid-cols-2">
            <div className="overflow-hidden shadow-2xl">
              <img
                src="/img2.jpg"
                alt="Entrada do condomínio"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mx-auto w-full max-w-md">
              <p className="mb-8 text-xl leading-relaxed text-[#e7d7b4] md:text-3xl">
                Descubra o momento
                <br />
                de celebrar os novos começos
              </p>

              <form className="space-y-3" onSubmit={aoEnviarFormulario}>
                <input
                  type="text"
                  name="nome"
                  placeholder="Nome"
                  value={dadosFormulario.nome}
                  onChange={aoMudarFormulario}
                  className="w-full border border-[#7a5b31] bg-transparent px-4 py-3 text-[#f3e6c8] outline-none placeholder:text-[#a8895e] focus:border-[#d7ba85]"
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="E-mail"
                  value={dadosFormulario.email}
                  onChange={aoMudarFormulario}
                  className="w-full border border-[#7a5b31] bg-transparent px-4 py-3 text-[#f3e6c8] outline-none placeholder:text-[#a8895e] focus:border-[#d7ba85]"
                  required
                />

                <input
                  type="tel"
                  name="telefone"
                  placeholder="Telefone com DDD"
                  value={dadosFormulario.telefone}
                  onChange={aoMudarFormulario}
                  className="w-full border border-[#7a5b31] bg-transparent px-4 py-3 text-[#f3e6c8] outline-none placeholder:text-[#a8895e] focus:border-[#d7ba85]"
                />

                <button
                  type="submit"
                  className="w-full bg-[#ccb07f] px-4 py-3 font-semibold tracking-[0.35em] text-[#2e1a11] transition hover:brightness-95"
                >
                  FALAR COM UM ESPECIALISTA
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

    <section
  className="relative overflow-hidden px-2 py-10 md:py-24"
  style={{
    backgroundColor: '#2b3528',
    backgroundImage: "url('/verde.png')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  }}
>
<div
  className="pointer-events-none absolute inset-0"
  style={{
    backgroundImage: "url('/logoverde.png')",
    backgroundSize: '800px',
    backgroundPosition: '100% center',
    backgroundRepeat: 'no-repeat',
    opacity: 0.80,
  }}
/>

  <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-6 md:grid-cols-[420px_1fr]">
    <div className="max-w-sm">
      <h2 className="mb-6 font-serif text-4xl leading-none text-[#f0e7d7] md:text-6xl">
        108 LOTES
        <br />
        EXCLUSIVOS
        <br />
        DE 1000M²
      </h2>

      <p className="mb-8 text-sm leading-7 text-[#d6d6d6]">
        Cada lote no Quintas da Boa Vista foi pensado para famílias que
        buscam qualidade de vida e bem-estar. Viva com tranquilidade.
        Aqui, os seus horizontes conhecem novas perspectivas a cada
        amanhecer.
      </p>

      <button className="bg-[#efe4d2] px-6 py-3 text-sm font-semibold tracking-[0.28em] text-[#2f2218] transition hover:opacity-90">
        QUERO MEU LOTE
      </button>
    </div>

    <div className="relative flex justify-center md:justify-end">
      <img
        src="/ele3.png"
        alt="Mapa dos lotes"
        className="w-full max-w-[1100px] object-contain drop-shadow-2xl"
      />
    </div>
  </div>
</section>

      <section
        className="px-4 py-16 md:py-24"
        style={{
          backgroundImage: "url('/fundobran.png')",
        }}
      >
        <div className="mx-auto max-w-5xl">
          <div className="relative overflow-hidden bg-black/10 shadow-xl">
            <img
              src="/portvideo.jpg"
              alt="Vídeo do empreendimento"
              className="w-full object-cover"
            />
            <button
              className="absolute inset-0 flex items-center justify-center bg-black/30 transition hover:bg-black/40"
              aria-label="Assistir vídeo"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white bg-black/30">
                <Play size={40} className="translate-x-[2px] text-white" />
              </span>
            </button>
          </div>
        </div>
      </section>

      <section
        className="px-4 py-16 md:py-24"
        style={{
        backgroundImage: "url('/fundodif.png')",
        }}
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-14 text-center font-serif text-3xl text-[#d7ba85] md:text-5xl">
            Diferenciais & Áreas de Lazer
          </h2>

          <div className="grid gap-8 md:grid-cols-2">
            {diferenciais.map((item) => (
              <div
                key={item.titulo}
                className="grid overflow-hidden bg-[#341b12]/80 shadow-xl md:grid-cols-[190px_1fr]"
              >
                <img
                  src={item.imagem}
                  alt={item.titulo}
                  className="h-full w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="mb-3 font-serif text-3xl text-[#f0dfbe]">
                    {item.titulo}
                  </h3>
                  <p className="text-sm leading-7 text-[#eadfcf]">
                    {item.descricao}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10" style={{ backgroundColor: '#ccb88e' }}>
  <div className="mx-auto max-w-6xl">
    <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-5">
      <div className="flex flex-col items-center">
        <img
          src="/metragem.png"
          alt="108 lotes de 1000m²"
          className="mb-3 h-[34px] w-[34px] object-contain"
        />
        <p className="text-sm font-semibold text-[#2f2115]">
          108 Lotes
          <br />
          de 1000m²
        </p>
      </div>

            <div className="flex flex-col items-center">
              <img
                src="/condomini.png"
                alt="4 condomínios exclusivos"
                className="mb-3 h-[34px] w-[34px] object-contain"
              />
              <p className="text-sm font-semibold text-[#2f2115]">
                4 Condomínios
                <br />
                Exclusivos
              </p>
            </div>

            <div className="flex flex-col items-center">
              <img
                src="/portaria.png"
                alt="Portaria 24 horas"
                className="mb-3 h-[34px] w-[34px] object-contain"
              />
              <p className="text-sm font-semibold text-[#2f2115]">
                Portaria
                <br />
                24 horas
              </p>
            </div>

            <div className="flex flex-col items-center">
              <img
                src="/areaverde.png"
                alt="Ampla área verde"
                className="mb-3 h-[34px] w-[34px] object-contain"
              />
              <p className="text-sm font-semibold text-[#2f2115]">
                Ampla
                <br />
                Área Verde
              </p>
            </div>

            <div className="flex flex-col items-center">
              <img
                src="/entrega.png"
                alt="Previsão de entrega dezembro de 2026"
                className="mb-3 h-[34px] w-[34px] object-contain"
              />
              <p className="text-sm font-semibold text-[#2f2115]">
                Previsão de Entrega
                <br />
                Dezembro de 2026
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative z-20 px-4 pt-16 md:pt-24"
        style={{
          backgroundImage: "url('/capainfra.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-center font-serif text-3xl text-[#d7ba85] md:text-5xl">
            Infraestrutura Premium
          </h2>

          <div className="relative mx-auto max-w-5xl translate-y-[70px] md:translate-y-[95px]">
            <div className="overflow-hidden shadow-2xl">
              <img
                src="/academia.jpg"
                alt="Infraestrutura"
                className="w-full object-cover"
              />
            </div>

            <button
              onClick={aoClicarAnterior}
              className="absolute left-[-14px] top-1/2 z-30 -translate-y-1/2 text-[#d7ba85] transition hover:opacity-80 md:left-[-40px]"
              aria-label="Imagem anterior"
            >
              <ChevronLeft size={34} />
            </button>

            <button
              onClick={aoClicarProxima}
              className="absolute right-[-14px] top-1/2 z-30 -translate-y-1/2 text-[#d7ba85] transition hover:opacity-80 md:right-[-40px]"
              aria-label="Próxima imagem"
            >
              <ChevronRight size={34} />
            </button>
          </div>
        </div>
      </section>

      <section
        className="relative z-10 px-4 pb-16 pt-[120px] md:pb-24 md:pt-[170px]"
        style={{
          backgroundImage: "url('/capa4.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center font-serif text-3xl text-[#3b2418] md:text-5xl">
            Quem comprou, aprova!
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {depoimentos.map((item, index) => (
              <div key={index} className="bg-white/80 p-6 shadow-md">
                <p className="mb-4 text-sm leading-7 text-[#4a3629]">
                  {item.texto}
                </p>
                <p className="font-semibold text-[#24160f]">{item.autor}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button className="bg-[#2f1a11] px-8 py-3 text-sm font-semibold tracking-[0.35em] text-[#e8d7b6] transition hover:opacity-95">
              FALAR COM UM ESPECIALISTA
            </button>
          </div>
        </div>
      </section>

      <section >
     <div className="relative mx-auto w-full max-w-none ">
          <img
            src="/localiza.jpg"
            alt="Localização estratégica"
            style={{height: '864px'}}
            className="block w-full object-cover"
          />

          <div className="absolute left-1/2 top-5 z-10 -translate-x-1/2 text-center md:top-7">
            <h2 className="font-serif text-[28px] text-[#2b1a12] md:text-[58px]">
              Localização Estratégica
            </h2>

            <p className="mt-2 text-[12px] font-semibold text-[#2b1a12] md:text-[22px]">
              Avenida Itália, 222 • Araçoiaba da Serra/SP
            </p>
          </div>
        </div>
      </section>

      <section
        className="px-4 py-16 md:py-24"
        style={{
          backgroundImage: "url('/capainfra.png')",
         
          }}
      >
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <div className="text-center md:text-left">
            <h2 className="mb-6 font-serif text-4xl text-[#d7ba85] md:text-5xl">
              Interessado?
            </h2>
            <p className="text-lg leading-8 text-[#eadfcf]">
              Entre em contato
              <br />e solicite informações
              <br />
              com os nossos especialistas
            </p>
          </div>

          <form className="space-y-3" onSubmit={aoEnviarFormulario}>
            <input
              type="text"
              name="nome"
              placeholder="Nome"
              value={dadosFormulario.nome}
              onChange={aoMudarFormulario}
              className="w-full border border-[#7a5b31] bg-transparent px-4 py-3 text-[#f3e6c8] outline-none placeholder:text-[#a8895e] focus:border-[#d7ba85]"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="E-mail"
              value={dadosFormulario.email}
              onChange={aoMudarFormulario}
              className="w-full border border-[#7a5b31] bg-transparent px-4 py-3 text-[#f3e6c8] outline-none placeholder:text-[#a8895e] focus:border-[#d7ba85]"
              required
            />

            <input
              type="tel"
              name="telefone"
              placeholder="Telefone com DDD"
              value={dadosFormulario.telefone}
              onChange={aoMudarFormulario}
              className="w-full border border-[#7a5b31] bg-transparent px-4 py-3 text-[#f3e6c8] outline-none placeholder:text-[#a8895e] focus:border-[#d7ba85]"
            />

            <button
              type="submit"
              className="w-full bg-[#ccb07f] px-4 py-3 font-semibold tracking-[0.35em] text-[#2e1a11] transition hover:brightness-95"
            >
              FALAR COM UM ESPECIALISTA
            </button>
          </form>
        </div>
      </section>


      <section
        className="px-4 py-16 md:py-20"
        style={{ backgroundColor: '#ccb88e' }}
      >
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[320px_1fr]">
          <div className="mx-auto max-w-[320px] overflow-hidden">
            <img
              src="/fotoamigo.jpg"
              alt="Arquiteto"
              className="w-full object-cover grayscale"
            />
          </div>

          <div className="text-[#24160f]">
            <p className="mb-3 font-serif text-xl">Com assinatura</p>
          <img
                src="/logoescrita.png"
                alt="Fpoles Arquitetos"
                className="mb-1 w-auto object-contain md:h-32"
              />
            <p className="mb-5 leading-8">
              Com espaços projetados pelo renomado escritório FPOLES
              ARQUITETOS, o Quintas da Boa Vista materializa a filosofia dos
              prestigiados profissionais: criar espaços reais, pensados para a
              vida.
            </p>
            <p className="italic leading-8">
              “Assinar o projeto do Quintas da Boa Vista é celebrar a conexão
              entre pessoas, natureza e arquitetura.”
            </p>
          </div>
        </div>
      </section>

      <footer
        className="px-4 py-14"
        style={{
           backgroundImage: "url('/capa4.png')",
        }}
      >
        <div className="mx-auto max-w-6xl">
          <h3 className="mb-2 text-center font-serif text-3xl text-[#2f1a11]">
            Realização & Projetos
          </h3>
          <p className="mb-10 text-center text-sm text-[#5c4336]">
            Sinergia entre marcas que traz um loteamento excepcional
          </p>

          <div className="flex flex-wrap items-center justify-center gap-8">
            <img src="/logo1.png" alt="Vilarte" className="h-10 object-contain" />
            <img src="/lgoo2.png" alt="DFG" className="h-10 object-contain" />
            <img src="/logoescrita.png" alt="Fpoles Arquitetos" className="h-10 object-contain" />
            <img src="/logo4.png" alt="Pedro C. Faria" className="h-10 object-contain" />
            <img src="/logo5.png" alt="Goan" className="h-10 object-contain" />
            <img src="/logo6.png" alt="SAB" className="h-10 object-contain" />
          </div>

          <div className="mt-10 border-t border-[#d8c9b4] pt-6">
            <p className="text-center text-xs text-[#6a5446]">
              Inteligence By Core.Ag
            </p>
          </div>
        </div>
      </footer>
      
    </div>
    
  );

}

export default App;

