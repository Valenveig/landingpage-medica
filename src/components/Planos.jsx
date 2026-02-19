import { FaUserMd, FaClock, FaPhoneAlt, FaPills, FaStethoscope, FaHospitalAlt } from "react-icons/fa";

const planosData = [
  {
    name: "Plano Básico",
    price: "R$199/mês",
    description: "Ideal para quem busca atendimento essencial e rápido acesso aos especialistas.",
    benefits: [
      { icon: <FaUserMd />, text: "Consultas com especialistas" },
      { icon: <FaClock />, text: "Agendamento online rápido" },
      { icon: <FaPhoneAlt />, text: "Suporte via chat e telefone" },
      { icon: <FaPills />, text: "Orientações sobre medicamentos" },
    ],
  },
  {
    name: "Plano Intermediário",
    price: "R$349/mês",
    description: "Para quem quer acompanhamento contínuo com benefícios adicionais.",
    benefits: [
      { icon: <FaUserMd />, text: "Consultas ilimitadas" },
      { icon: <FaStethoscope />, text: "Exames laboratoriais inclusos" },
      { icon: <FaClock />, text: "Agendamento prioritário" },
      { icon: <FaPhoneAlt />, text: "Telemedicina 24h" },
      { icon: <FaPills />, text: "Acompanhamento de tratamento" },
    ],
  },
  {
    name: "Plano Premium",
    price: "R$499/mês",
    description: "Para quem busca atendimento completo, conforto e total suporte.",
    benefits: [
      { icon: <FaUserMd />, text: "Consultas ilimitadas com especialistas renomados" },
      { icon: <FaHospitalAlt />, text: "Atendimento em hospitais parceiros" },
      { icon: <FaStethoscope />, text: "Exames laboratoriais e de imagem inclusos" },
      { icon: <FaClock />, text: "Agendamento prioritário e flexível" },
      { icon: <FaPhoneAlt />, text: "Suporte VIP 24h" },
      { icon: <FaPills />, text: "Acompanhamento completo de medicamentos e tratamentos" },
    ],
  },
];

export default function Planos() {
  return (
    <section className="planos-section">
      <h2>Escolha o seu plano ideal</h2>
      <p className="planos-intro">
        Conheça nossos planos e selecione o que melhor atende às suas necessidades. Todos oferecem cuidado humanizado e tecnologia de ponta.
      </p>

      <div className="planos-container">
        {planosData.map((plano, index) => (
          <div key={index} className="plano-card">
            <h3 className="plano-name">{plano.name}</h3>
            <p className="plano-price">{plano.price}</p>
            <p className="plano-description">{plano.description}</p>

            <ul className="plano-benefits">
              {plano.benefits.map((benefit, i) => (
                <li key={i} className="plano-benefit">
                  <span className="benefit-icon">{benefit.icon}</span>
                  {benefit.text}
                </li>
              ))}
            </ul>

            {/* CTA individual */}
            <button className="cta-button">Assinar {plano.name}</button>
          </div>
        ))}
      </div>
    </section>
  );
}
