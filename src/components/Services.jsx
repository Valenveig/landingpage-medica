export default function Services() {
  const services = [
    { title: "Consultas Gerais", description: "Atendimento completo para você e sua família." },
    { title: "Exames Laboratoriais", description: "Resultados rápidos e confiáveis." },
    { title: "Especialidades Médicas", description: "Cardiologia, Dermatologia, Ginecologia e mais." },
    { title: "Telemedicina", description: "Consultas online com nossos especialistas." },
  ];

  return (
    <section className="services">
      <h2>Nossos Serviços</h2>
      <div className="services-list">
        {services.map((s, i) => (
          <div key={i} className="service-item">
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
