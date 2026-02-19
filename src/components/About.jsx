import { useState, useEffect } from "react";

import consultorio from "../assets/consultorio.jpg";
import equipe from "../assets/equipe.jpg";

export default function About() {
  const [patients, setPatients] = useState(0);

  const specialties = [
    { name: "Cardiologia", description: "Cuida da saúde do coração e sistema cardiovascular." },
    { name: "Dermatologia", description: "Tratamento de doenças da pele, cabelo e unhas." },
    { name: "Neurologia", description: "Especialidade focada no sistema nervoso." },
    { name: "Pediatria", description: "Atendimento médico para crianças e adolescentes." },
    { name: "Ortopedia", description: "Cuida dos ossos, articulações e músculos." },
    { name: "Ginecologia", description: "Saúde da mulher e sistema reprodutor feminino." },
    { name: "Oftalmologia", description: "Diagnóstico e tratamento da visão." },
    { name: "Endocrinologia", description: "Tratamento de distúrbios hormonais." },
    { name: "Psiquiatria", description: "Cuida da saúde mental e emocional." },
    { name: "Gastroenterologia", description: "Especialidade do sistema digestivo." }
  ];

  useEffect(() => {
    const target = 2500;
    const duration = 2000;
    const intervalTime = 20;
    const increment = Math.ceil(target / (duration / intervalTime));

    const counter = setInterval(() => {
      setPatients(prev => {
        if (prev + increment >= target) {
          clearInterval(counter);
          return target;
        }
        return prev + increment;
      });
    }, intervalTime);

    return () => clearInterval(counter);
  }, []);

  return (
    <section className="about">
      <div className="about-top">

        {/* IMAGENS */}
        <div className="about-images">
          <div className="image-large">
            <img src={consultorio} alt="Consultório moderno" />
          </div>

          <div className="image-small">
            <img src={equipe} alt="Equipe médica" />
          </div>
        </div>

        {/* TEXTO + CONTADOR */}
        <div className="about-right">
          <div className="about-text-container">
            <h2>Sobre a LuminaMed</h2>
            <p>
              Na LuminaMed, unimos tecnologia avançada e atendimento humanizado
              para oferecer cuidados médicos de excelência. Nossa equipe possui
              anos de experiência e está comprometida com seu bem-estar.
            </p>
          </div>

          <div className="about-stats-container">
            <div className="stat">
              <p className="stat-number">+{patients.toLocaleString()}</p>
              <p>Pacientes atendidos</p>
            </div>

            <div className="stat">
              <p className="stat-number">15</p>
              <p>Anos de experiência</p>
            </div>

            <div className="stat">
              <p className="stat-number">{specialties.length}</p>
              <p>Especialidades médicas</p>
            </div>
          </div>
        </div>

      </div>

      <h2 className="section-title">Especialidades</h2>

      <div className="specialties-container">
        {specialties.map((spec, index) => (
          <div key={index} className="specialty-card">
            {spec.name}
            <span className="tooltip">{spec.description}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
