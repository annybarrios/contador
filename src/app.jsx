import './style.css';
import React, { useState, useEffect } from 'react';


export default function App() {
  const dataAlvo = new Date(2026, 11, 18, 19, 0, 0).getTime();

  const [tempoRestante, setTempoRestante] = useState({
    dias: '00', horas: '00', minutos: '00', segundos: '00'
  });
  const [relogioAtual, setRelogioAtual] = useState('');

  useEffect(() => {
    const intervalo = setInterval(() => {
      const agora = new Date();
      
      setRelogioAtual(agora.toLocaleTimeString('pt-BR'));

      const diferenca = dataAlvo - agora.getTime();

      if (diferenca <= 0) {
        clearInterval(intervalo);
        setTempoRestante({ dias: '00', horas: '00', minutos: '00', segundos: '00' });
      } else {
        const d = Math.floor(diferenca / (1000 * 60 * 60 * 24));
        const h = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diferenca % (1000 * 60)) / 1000);

        setTempoRestante({
          dias: String(d).padStart(2, '0'),
          horas: String(h).padStart(2, '0'),
          minutos: String(m).padStart(2, '0'),
          segundos: String(s).padStart(2, '0')
        });
      }
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="container-app">
      <div className="blur-glow glow-1"></div>
      <div className="blur-glow glow-2"></div>

      <div className="relogio-topo">
        <span className="dot-status"></span>
        <span className="relogio-texto">{relogioAtual || '00:00:00'}</span>
      </div>

      <main className="card-principal">
        <p className="subtitulo">CONTAGEM REGRESSIVA</p>
        <h1 className="titulo">Fim do Semestre & Rumo à Formatura</h1>
        
        <div className="grid-contador">
          <div className="bloco-tempo">
            <div className="numero">{tempoRestante.dias}</div>
            <div className="label">DIAS</div>
          </div>
          
          <div className="bloco-tempo">
            <div className="numero">{tempoRestante.horas}</div>
            <div className="label">HORAS</div>
          </div>

          <div className="bloco-tempo">
            <div className="numero">{tempoRestante.minutos}</div>
            <div className="label">MINUTOS</div>
          </div>

          <div className="bloco-tempo destaque-segundos">
            <div className="numero">{tempoRestante.segundos}</div>
            <div className="label">SEGUNDOS</div>
          </div>
        </div>

        <div className="footer-card">
          <p>O esforço de hoje é a conquista de amanhã. 🎓</p>
        </div>
      </main>
    </div>
  );
}
