'use client';

import { useMemo, useState } from 'react';
import './globals.css';

const quizQuestions = [
  {
    question:
      'Uma criança de 3 anos deve, em média, ficar quanto tempo por dia em frente às telas?',
    options: [
      'Até 1 hora por dia, com supervisão e conteúdo adequado.',
      'Entre 3 e 4 horas, desde que assistindo desenhos educativos.',
      'Sem limite, desde que a criança esteja “quieta”.',
    ],
    correctIndex: 0,
    explanation:
      'Entre 2 e 5 anos, a recomendação é de no máximo 1 hora por dia de tela, com supervisão ativa de um adulto.',
  },
  {
    question:
      'Na hora de dormir, qual é a atitude mais saudável em relação às telas?',
    options: [
      'Permitir telas até o momento de pegar no sono, para relaxar.',
      'Evitar telas pelo menos 1 hora antes de dormir.',
      'Deixar o celular embaixo do travesseiro, porém no silencioso.',
    ],
    correctIndex: 1,
    explanation:
      'Evitar telas pelo menos 1 hora antes de dormir ajuda o cérebro a desacelerar e melhora a qualidade do sono.',
  },
  {
    question:
      'Durante as refeições, qual hábito ajuda a criar uma relação mais saudável com as telas?',
    options: [
      'Usar o tablet para a criança comer mais rápido.',
      'Deixar o celular na mesa, mas só para os adultos.',
      'Estabelecer a regra de “refeição sem telas” para todos na família.',
    ],
    correctIndex: 2,
    explanation:
      'Refeição sem telas fortalece o vínculo familiar, a atenção ao que se come e a percepção de saciedade.',
  },
  {
    question:
      'Sobre o uso de smartphone próprio, qual postura está mais alinhada às recomendações citadas?',
    options: [
      'Ceder um smartphone próprio já aos 7 anos, para acompanhar os amigos.',
      'Aguardar, sempre que possível, após os 12 anos e com regras claras.',
      'Evitar ao máximo, mas sem combinar nenhuma regra com a criança.',
    ],
    correctIndex: 1,
    explanation:
      'A recomendação é postergar o acesso a smartphones próprios para depois dos 12 anos, com orientação e combinados claros.',
  },
  {
    question:
      'Qual dessas atitudes ajuda na autorregulação digital de crianças e adolescentes?',
    options: [
      'Deixar a criança decidir sozinha seus horários de tela.',
      'Criar, em família, combinados de tempo de tela e alternativas offline (brincadeiras, esportes, leitura).',
      'Retirar todos os aparelhos sem explicar o motivo.',
    ],
    correctIndex: 1,
    explanation:
      'Envolver a criança nos combinados e oferecer alternativas offline favorece a autorregulação e reduz conflitos.',
  },
];

export default function HomePage() {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showScore, setShowScore] = useState(false);

  const score = useMemo(() => {
    let s = 0;
    quizQuestions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correctIndex) s += 1;
    });
    return s;
  }, [selectedAnswers]);

  const handleSelect = (qIndex, optionIndex) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [qIndex]: optionIndex,
    }));
    setShowScore(false);
  };

  const handleVerResultado = () => {
    setShowScore(true);
  };

  const scrollToId = (id) => {
    if (typeof window === 'undefined') return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scoreMessage = useMemo(() => {
    if (!showScore) return null;
    if (score === quizQuestions.length)
      return 'Excelente! Você está muito alinhado(a) às boas práticas digitais.';
    if (score >= 3)
      return 'Bom caminho! Alguns ajustes nas rotinas podem deixar o uso de telas ainda mais saudável.';
    return 'Que tal rever alguns hábitos? Use as explicações do quiz e as orientações da parte informativa para melhorar.';
  }, [score, showScore]);

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div>
          <h1 className="hero-title">Uso Consciente de Telas</h1>
          <p className="hero-subtitle">
            Conscientização sobre os riscos do uso excessivo de telas por
            crianças e adolescentes, com orientações baseadas em recomendações
            pediátricas e em pesquisas recentes.
          </p>
        </div>

        <div className="hero-badges">
          <span className="badge">Infância e Adolescência</span>
          <span className="badge">Famílias &amp; Educadores</span>
          <span className="badge">Saúde Digital</span>
        </div>

        <div className="hero-actions">
          <button
            className="button-primary"
            onClick={() => scrollToId('informativo')}
          >
            Ver parte informativa →
          </button>
          <button
            className="button-secondary"
            onClick={() => scrollToId('interativo')}
          >
            Fazer o quiz interativo
          </button>
        </div>
      </section>

      {/* PARTE INFORMATIVA */}
      <section id="informativo" className="section">
        <div className="section-header">
          <div className="section-tag">
            <span className="section-tag-dot" />
            Parte informativa
          </div>
          <h2 className="section-title">Por que se preocupar com o tempo de tela?</h2>
          <p className="section-description">
            O uso excessivo de telas por crianças e adolescentes é hoje uma
            preocupação de saúde pública. Diretrizes pediátricas apontam limites
            claros de exposição e destacam impactos cognitivos, emocionais,
            físicos e sociais quando esse uso é exagerado.
          </p>
        </div>

        {/* Recomendações por idade */}
        <div className="section" style={{ marginBottom: '2rem' }}>
          <div className="section-header">
            <h3 className="section-title">Recomendações por faixa etária</h3>
            <p className="section-description">
              As orientações abaixo seguem diretrizes como as da Sociedade
              Brasileira de Pediatria e de academias internacionais de
              Pediatria, que definem limites máximos de tempo de tela por
              idade.
            </p>
          </div>

          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Faixa etária</th>
                  <th>Tempo de tela recomendado</th>
                  <th>Cuidados adicionais</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Menores de 2 anos</td>
                  <td>Não devem ser expostas a telas</td>
                  <td>Foco em interação presencial, colo, conversa e brincadeiras.</td>
                </tr>
                <tr>
                  <td>2 a 5 anos</td>
                  <td>Máximo de 1 hora/dia</td>
                  <td>Conteúdo de qualidade e sempre com supervisão de um adulto.</td>
                </tr>
                <tr>
                  <td>6 a 10 anos</td>
                  <td>Entre 1 e 2 horas/dia</td>
                  <td>Sem TV ou computador no quarto e incentivo a brincadeiras ativas.</td>
                </tr>
                <tr>
                  <td>11 a 18 anos</td>
                  <td>Máximo de 3 horas/dia</td>
                  <td>Evitar telas em refeições e pelo menos 1h antes de dormir.</td>
                </tr>
                <tr>
                  <td>Acesso a smartphones</td>
                  <td>Preferencialmente após 12 anos</td>
                  <td>
                    Combinados claros, regras de horário, privacidade e uso de
                    redes sociais com orientação.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Impactos do uso excessivo */}
        <div className="section">
          <div className="section-header">
            <h3 className="section-title">Impactos do uso excessivo de telas</h3>
            <p className="section-description">
              Estudos mostram que a exposição prolongada às telas pode afetar o
              desenvolvimento da linguagem, da atenção, do sono e até o
              desempenho escolar, além de favorecer problemas emocionais e
              físicos.
            </p>
          </div>

          <div className="cards-grid">
            <div className="card">
              <div className="card-header">
                <span className="card-title">Déficits atencionais e cognitivos</span>
                <span className="card-pill">Cérebro em desenvolvimento</span>
              </div>
              <div className="card-body">
                <ul className="bullet-list">
                  <li>
                    <span className="bullet-dot" />
                    <span>Déficit de atenção e atrasos cognitivos.</span>
                  </li>
                  <li>
                    <span className="bullet-dot" />
                    <span>Distúrbios de aprendizagem e dificuldade de foco sustentado.</span>
                  </li>
                  <li>
                    <span className="bullet-dot" />
                    <span>Comprometimento de funções executivas (planejamento, controle inibitório).</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <span className="card-title">
                  Alterações comportamentais e emocionais
                </span>
                <span className="card-pill">Comportamento</span>
              </div>
              <div className="card-body">
                <ul className="bullet-list">
                  <li>
                    <span className="bullet-dot" />
                    <span>Aumento de impulsividade e menor regulação das emoções.</span>
                  </li>
                  <li>
                    <span className="bullet-dot" />
                    <span>Irritabilidade, mau humor e conflitos familiares.</span>
                  </li>
                  <li>
                    <span className="bullet-dot" />
                    <span>
                      Maior risco de ansiedade, depressão e comportamentos de
                      autolesão, especialmente em adolescentes.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <span className="card-title">Impactos físicos</span>
                <span className="card-pill">Corpo</span>
              </div>
              <div className="card-body">
                <ul className="bullet-list">
                  <li>
                    <span className="bullet-dot" />
                    <span>Problemas visuais, como miopia e fadiga ocular.</span>
                  </li>
                  <li>
                    <span className="bullet-dot" />
                    <span>
                      Distúrbios do sono, com alteração do ritmo circadiano e
                      piora da qualidade do sono.
                    </span>
                  </li>
                  <li>
                    <span className="bullet-dot" />
                    <span>
                      Sedentarismo, sobrepeso e obesidade relacionados à redução
                      da atividade física.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <span className="card-title">Impactos sociais e educacionais</span>
                <span className="card-pill">Relações</span>
              </div>
              <div className="card-body">
                <ul className="bullet-list">
                  <li>
                    <span className="bullet-dot" />
                    <span>Baixo desempenho escolar e dificuldade de concentração.</span>
                  </li>
                  <li>
                    <span className="bullet-dot" />
                    <span>Dificuldades na interação social presencial.</span>
                  </li>
                  <li>
                    <span className="bullet-dot" />
                    <span>
                      Menor tempo para brincadeiras criativas e atividades físicas
                      em grupo.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Objetivos e público-alvo */}
        <div className="section">
          <div className="section-header">
            <h3 className="section-title">Objetivos e público-alvo deste projeto</h3>
            <p className="section-description">
              O projeto “Uso Consciente de Telas por Crianças e Adolescentes”
              busca transformar informações técnicas em orientações práticas para
              famílias, escolas e profissionais de saúde.
            </p>
          </div>

          <div className="cards-grid">
            <div className="card">
              <div className="card-header">
                <span className="card-title">Objetivos principais</span>
                <span className="card-pill">Propósito</span>
              </div>
              <div className="card-body">
                <ul className="bullet-list">
                  <li>
                    <span className="bullet-dot" />
                    <span>
                      Conscientizar sobre os riscos do uso excessivo de telas e a
                      importância da moderação.
                    </span>
                  </li>
                  <li>
                    <span className="bullet-dot" />
                    <span>
                      Oferecer ferramentas acessíveis (como este site e o quiz)
                      para apoiar famílias e educadores.
                    </span>
                  </li>
                  <li>
                    <span className="bullet-dot" />
                    <span>
                      Estimular a autorregulação digital e a criação de rotinas
                      mais equilibradas.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <span className="card-title">Para quem é este site?</span>
                <span className="card-pill">Público-alvo</span>
              </div>
              <div className="card-body">
                <ul className="bullet-list">
                  <li>
                    <span className="bullet-dot" />
                    <span>
                      Famílias com crianças e adolescentes, em especial pais,
                      mães e responsáveis.
                    </span>
                  </li>
                  <li>
                    <span className="bullet-dot" />
                    <span>
                      Educadores e escolas que desejam usar o material em ações
                      pedagógicas.
                    </span>
                  </li>
                  <li>
                    <span className="bullet-dot" />
                    <span>
                      Profissionais de saúde interessados em recursos de apoio
                      educativo.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PARTE INTERATIVA – QUIZ */}
      <section id="interativo" className="section">
        <div className="section-header">
          <div className="section-tag">
            <span className="section-tag-dot" />
            Parte interativa
          </div>
          <h2 className="section-title">
            Quiz: como está o uso de telas na sua casa?
          </h2>
          <p className="section-description">
            Responda às 5 questões abaixo sobre hábitos digitais em casa. No fim,
            você verá uma pontuação e poderá usar as explicações para ajustar as
            rotinas de crianças e adolescentes.
          </p>
        </div>

        <div className="quiz-container">
          {quizQuestions.map((q, qIndex) => (
            <div key={qIndex} style={{ marginBottom: '1.3rem' }}>
              <div className="quiz-question">
                {qIndex + 1}. {q.question}
              </div>
              <div className="quiz-options">
                {q.options.map((opt, optIndex) => {
                  const selected = selectedAnswers[qIndex] === optIndex;
                  return (
                    <button
                      key={optIndex}
                      type="button"
                      className={`quiz-option ${selected ? 'selected' : ''}`}
                      onClick={() => handleSelect(qIndex, optIndex)}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {showScore && selectedAnswers[qIndex] !== undefined && (
                <div
                  style={{
                    fontSize: '0.8rem',
                    color: '#5b2e90',
                    background: 'rgba(91,46,144,0.06)',
                    padding: '0.5rem 0.6rem',
                    borderRadius: '0.7rem',
                    marginTop: '-0.4rem',
                  }}
                >
                  Explicação: {q.explanation}
                </div>
              )}
            </div>
          ))}

          <div className="quiz-footer">
            <button
              type="button"
              className="button-primary"
              onClick={handleVerResultado}
            >
              Ver resultado do quiz
            </button>
            <div className="quiz-meta">
              Dica: faça o quiz em família e use as explicações como ponto de
              partida para criar novos combinados sobre o uso de telas.
            </div>

            {showScore && (
              <div
                className={`quiz-score ${
                  score >= 3 ? 'ok' : 'alert'
                }`}
              >
                Você acertou {score} de {quizQuestions.length} questões.
                <br />
                {scoreMessage}
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="footer">
        Conteúdo educativo sobre uso consciente de telas na infância e adolescência.
      </footer>
    </main>
  );
}
