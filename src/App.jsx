import './App.css';
import foto_proa from './assets/foto_proa.jpg';
import { useState } from 'react';
import Curriculo_RaquelAlves from "./assets/Curriculo_RaquelAlves.pdf"

function Header() {
  return (
    <header className='header'>
      <img src={foto_proa} alt='Minha foto' className='header-foto' />
      <div className='info'>
        <h1>Raquel Alves</h1>
        <p className='cargo'>Designer UI/UX & Desenvolvedora Web</p>
        <a href="mailto:raquelalves8367@gmail.com" className='email'>
          raquelalves8367@gmail.com
        </a>
      </div>
      <div className='links'>
        <a href='https://www.linkedin.com/in/raquel-alves-044743385/' target='_blank' rel='noreferrer'>Linkedin</a>
        <a href='https://www.behance.net/raquela11' target='_blank' rel='noreferrer'>Behance</a>
        <a href='https://github.com/raquelalve' target='_blank' rel='noreferrer'>GitHub</a>
      </div>
    </header>
  )
}

function SobreMim() {
  return (
  <section className='sobre'>
    <h2>Olá, sou a Raquel</h2>
    <p>
      Desenvolvedora em formação, com paixão por lógica, programação e criação visual. Atualmente em formação Full Stack no Instituto PROA, estou construindo minha base técnica com o objetivo de atuar como Desenvolvedora Web e Web Designer, unindo a robustez do desenvolvimento de sistemas com a criatividade do design digital.
    </p>
    <a href={Curriculo_RaquelAlves}
    download={'Curriculo_RaquelAlves.pdf'}
    className='btn-cv' target='_blank' rel='noreferrer'>
      Baixar meu Curriculo
    </a>
  </section>
  )
}

function Etapa({ titulo, status, descricao, softSkills, techs }) {
  const [aberta, setAberta] = useState (status === 'atual');
  return (
    <div className='etapa-wrapper'>
      <div className='timeline-dot' />
      <div className={`etapa ${status}`}>
        <div className='etapa-header' onClick={() => setAberta(!aberta)}>
          <h3>{titulo}</h3>
          <div style={{display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span className='indicador'>
            {status === 'atual' ? 'Atualmente' : status === 'proximo' ? 'Próximo passo' : 'Objetivo'}
          </span>
          <span className="seta">{aberta ? "▲" : "▼"}</span>
        </div>
        </div>
      {aberta && (
        <div className='etapa-corpo'>
          <p className='etapa-desc'>{descricao}</p>
          <p className='etapa-sub'>Soft skills essenciais:</p>
          <ul className='etapa-lista'>
            {softSkills.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
          <p className='etapa-sub'>Roadmap de aprendizado</p>
          <div className='etapa-tags'>
            {techs.map((t, i) => <span key={i} className='tech-tag'>{t}</span>)}
          </div>
        </div>
      )}
      </div>
    </div>
  )
}

function MapaCarreira() {
  return (
    <section className='mapa'>
      <h2>Mapa de Carreira</h2>
      <div className='timeline'>
        <Etapa
          titulo="Designer UI/UX & Desenvolvedora Web Júnior"
          status="atual"
          descricao="O foco deste momento da minha jornada é consolidar meus fundamentos práticos e teóricos em design e tecnologia, atuando na intersecção entre UI/UX e Desenvolvimento Web. Meu objetivo é transformar problemas reais em fluxos, telas e códigos que unem uma ótima usabilidade, refinamento visual e uma implementação técnica sólida."
          softSkills={[
            'Vontade de Aprender',
            'Comunicação clara',
            'Cultura de feedback',
            'Proatividade para buscar soluções',
          ]}
          techs={['Figma', 'Fundamentos de UI', 'HTML5 & CSS3', 'Fundamentos de UX', 'Lógica de Programação com JavaScript', 'Fundamentos de Java para Web', 'Acessibilidade em interfaces']}
          />
          <Etapa
          titulo="Designer de Interface (UI/UX) & Desenvolvedora Web Plena"
          status="proximo"
          descricao="O foco da minha próxima etapa profissional é conquistar total autonomia para liderar projetos do início ao fim, unindo estratégia visual e código. Minhas decisões de tela serão totalmente baseadas em pesquisas de comportamento e métricas de uso, permitindo uma parceria próxima com os gerentes de produto e uma entrega limpa e clara para a equipe de desenvolvimento — facilidade que vem do meu próprio conhecimento em programação."
          softSkills={[
            'Antecipação de Cenários, desenhando soluções que preveem erros do usuário antes que eles aconteçam',
            'Visão sistêmica, compreendendo como cada pequena alteração visual impacta o esforço do time',
            'Autocrítica realista, tendo o desapego necessário para descartar uma ideia bonita caso ela não seja prática para o projeto.',
            'Mediação de conflitos',
            'Organização e autogestão de tarefas',
          ]}
          techs={['Gerenciamento de Bancos de Dados', 'Estratégia de Produto e Validação', 'Design Systems', 'Sustentabilidade e Arquitetura Visual', 'Segurança e Governança']}
          />
          <Etapa
          titulo="Designer de Interface (UI/UX) & Desenvolvedora Web Sênior"
          status="futuro"
          descricao="Meu objetivo é ditar o padrão de qualidade dos produtos em que atuo, unindo uma experiência de usuário impecável a uma arquitetura de software robusta. Quero ser reconhecida pela capacidade de resolver problemas complexos com soluções simples, eficazes e de alto impacto visual e técnico, garantindo que o produto não apenas funcione, mas seja um exemplo de excelência."
          softSkills={[
            'capacidade de curadoria técnica, sabendo escolher a tecnologia e o design certos para cada problema sem me prender a modismos.',
            'Fortaleço minha visão de longo prazo, desenhando sistemas que sejam fáceis de manter e evoluir',
            'Resolução de problemas de alta complexidade',
            'Propriedade intelectual do produto, entregando soluções tão bem estruturadas que servem de modelo para toda a empresa.',
          ]}
          techs={['Arquitetura de Sistemas Complexos', 'DesignOps', 'Arquitetura Corporativa e Governança', 'Segurança em Camadas (Security by Design)', 'Mentoria Técnica e Cultura de Engenharia']}
          />
      </div>
    </section>
  )
}

function SkillBar ({nome, porcentagem}) {
  return (
    <div className='skill'>
      <div className='skill-topo'>
        <span className='skill-nome'>{nome}</span>
        <span className='skill-pct'>{porcentagem}%</span>
      </div>
      <div className='skill-barra-bg'>
        <div className='skill-barra' style={{width:`${porcentagem}%`}}/>
      </div>
    </div>
  )
}

function Skills() {
  const conhecimentos = [
    { nome: "JavaScript", porcentagem: 70 },
  { nome: "HTML/CSS", porcentagem: 90 },
  { nome: "Figma", porcentagem: 80 },
  { nome: "Design Systems", porcentagem: 70 },
  { nome: "UX Research", porcentagem: 70 },
  // Novas habilidades adicionadas aqui:
  { nome: "Acessibilidade Web (WCAG)", porcentagem: 65 },
  { nome: "Design Responsivo", porcentagem: 80 },
  ];

  return (
    <section className="skills">
      <h2>Hard Skills</h2>

      <p className="skill-grupo-titulo">Conhecimentos</p>
      {conhecimentos.map((s, i) => (
        <SkillBar key={i} nome={s.nome} porcentagem={s.porcentagem} />
      ))}

      <div className="idioma">
        <p className="skill-grupo-titulo">Idioma</p>
        <div className="idioma-item">
          <span className="idioma-nome">Inglês - Intermediário</span>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className='pagina'>
      <div className='folha'>
        <Header />
        <div className='folha-corpo'>
          <SobreMim />
          <div className='conteudo-principal'>
            <MapaCarreira />
            <Skills />
          </div>
        </div>
      </div>
    </div>
  )
}