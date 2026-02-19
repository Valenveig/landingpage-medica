export default function PorQueSomos() {
  const motivos = [
    {
      title: "Atendimento Personalizado",
      text: "Nossa equipe dedica atenção única a cada paciente, garantindo que suas necessidades e expectativas sejam totalmente compreendidas e atendidas, para uma experiência de cuidado superior.",
    },
    {
      title: "Tecnologia Avançada",
      text: "Utilizamos equipamentos de última geração e sistemas digitais para diagnósticos precisos e tratamentos eficientes, economizando tempo e aumentando a segurança do paciente.",
    },
    {
      title: "Profissionais Especializados",
      text: "Contamos com médicos altamente qualificados e experientes em suas especialidades, garantindo atendimento confiável e seguro para toda a família.",
    },
    {
      title: "Conveniência e Flexibilidade",
      text: "Oferecemos agendamentos online, telemedicina e atendimento em múltiplas unidades, permitindo que você cuide da sua saúde sem comprometer sua rotina.",
    },
    {
      title: "Resultados Comprovados",
      text: "Milhares de pacientes satisfeitos e casos de sucesso demonstram nossa eficácia e dedicação, transmitindo confiança e segurança para novos pacientes.",
    },
    {
      title: "Cuidado Humanizado",
      text: "Além da tecnologia, priorizamos a empatia e o acolhimento, garantindo que cada paciente se sinta ouvido e valorizado em todas as etapas do atendimento.",
    },
  ];

  return (
    <section className="por-que-somos">
      <h2>Por que somos sua melhor escolha</h2>
      <div className="motivos-container">
        {motivos.map((motivo, index) => (
          <div key={index} className="motivo-card">
            <button className="motivo-number">{index + 1}</button>
            <h3>{motivo.title}</h3>
            <p>{motivo.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
