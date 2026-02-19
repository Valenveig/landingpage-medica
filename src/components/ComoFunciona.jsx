import { FaRegCalendarCheck, FaUserMd, FaFileMedical, FaHeartbeat } from "react-icons/fa";

export default function ComoFunciona() {
  const services = [

    {
      icon: <FaRegCalendarCheck />,
      title: "Agendamento Fácil",
      description:
        "Agende suas consultas em poucos cliques pelo nosso site ou aplicativo. Você escolhe a especialidade, o profissional e o horário que melhor se encaixa na sua rotina, sem complicações.",
      color: "#1accc0",
    },
    {
      icon: <FaUserMd />,
      title: "Profissionais Qualificados",
      description:
        "Nossa equipe médica é altamente capacitada, combinando experiência e humanização no atendimento. Garantimos acompanhamento personalizado para cada paciente.",
      color: "#09a6a6",
    },
    {
      icon: <FaFileMedical />,
      title: "Acesso aos Exames",
      description:
        "Todos os resultados de exames ficam disponíveis em nosso portal do paciente ou aplicativo, permitindo que você acompanhe seu histórico médico com segurança e praticidade.",
      color: "#26c7bc",
    },
    {
      icon: <FaHeartbeat />,
      title: "Acompanhamento Contínuo",
      description:
        "Monitoramos o progresso de cada paciente, oferecendo orientações e suporte contínuo para garantir que o cuidado com a saúde seja completo e eficiente.",
      color: "#048e8e",
    },
  ];

  return (
    <section className="como-funciona">
      <h2>Como funciona o nosso serviço</h2>
      <div className="como-funciona-container">
        {services.map((service, index) => (
          <div key={index} className="como-funciona-card">
            <div className="icon-circle" style={{ backgroundColor: service.color }}>
              {service.icon}
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>

    </section>
  );
}
