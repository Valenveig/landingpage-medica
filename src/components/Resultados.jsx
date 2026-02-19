import React, { useState, useEffect } from "react";
import { FaUserCheck, FaHeartbeat, FaClinicMedical, FaStethoscope } from "react-icons/fa";

const resultadosData = [
  {
    icon: <FaUserCheck size={30} />,
    title: "Pacientes satisfeitos",
    count: 2500,
    description:
      "Mais de 2.500 pacientes atendidos com alta taxa de satisfação, comprovando nosso cuidado humanizado e eficiente.",
  },
  {
    icon: <FaHeartbeat size={30} />,
    title: "Recuperações rápidas",
    count: 1200,
    description:
      "Nossos tratamentos inovadores e acompanhamento personalizado resultam em recuperações mais rápidas e seguras.",
  },
  {
    icon: <FaClinicMedical size={30} />,
    title: "Especialistas qualificados",
    count: 50,
    description:
      "Equipe multidisciplinar com profissionais altamente capacitados, garantindo diagnósticos precisos e tratamentos eficazes.",
  },
  {
    icon: <FaStethoscope size={30} />,
    title: "Atendimento contínuo",
    count: 800,
    description:
      "Acompanhamos cada paciente durante todo o processo, oferecendo suporte antes, durante e após os tratamentos.",
  },
];

export default function Resultados() {
  const [counts, setCounts] = useState(resultadosData.map(() => 0));

  useEffect(() => {
    const duration = 2000; // duração da animação em ms
    const intervalTime = 20;

    const counters = resultadosData.map((item, index) => {
      const increment = Math.ceil(item.count / (duration / intervalTime));
      return setInterval(() => {
        setCounts(prev => {
          const newCounts = [...prev];
          if (newCounts[index] + increment >= item.count) {
            newCounts[index] = item.count;
            clearInterval(counters[index]);
          } else {
            newCounts[index] += increment;
          }
          return newCounts;
        });
      }, intervalTime);
    });

    return () => counters.forEach(counter => clearInterval(counter));
  }, []);

  return (
    <section className="resultados-section">
      <h2>Resultados Reais</h2>
      <p className="resultados-intro">
        Descubra como a LuminaMed transforma a experiência do paciente com resultados concretos e comprovados.
      </p>
      <div className="resultados-container">
        {resultadosData.map((item, index) => (
          <div key={index} className="resultado-card">
            <div className="resultado-icon">{item.icon}</div>
            <h3 className="resultado-title">{item.title}</h3>
            <p className="resultado-count">+{counts[index].toLocaleString()}</p>
            <p className="resultado-desc">{item.description}</p>
          </div>
        ))}
      </div>

      <div className="resultados-cta">
  <button
    className="cta-button"
    onClick={() => {
      const formSection = document.getElementById("agendamento"); // id da sessão de agendamento
      formSection?.scrollIntoView({ behavior: "smooth" });
    }}
  >
    Agende sua consulta agora
  </button>
</div>

    </section>
  );
}
