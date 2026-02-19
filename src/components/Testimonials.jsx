const Testimonials = () => {
  const testimonialsData = [
    { name: "Ana S.", text: "Excelente atendimento e profissionais muito atenciosos!" },
    { name: "Carlos M.", text: "Consultas rápidas, seguras e muito eficientes." },
    { name: "Beatriz P.", text: "Amei a experiência, recomendo para todos!" },
  ];

  return (
    <section className="testimonials">
      <h2>O que nossos pacientes dizem</h2>
      <div className="testimonial-list">
        {testimonialsData.map((t, i) => (
          <div key={i} className="testimonial-item">
            {/* Avatar opcional */}
            <div className="testimonial-avatar">
              <img src={`https://via.placeholder.com/60`} alt={t.name} />
            </div>
            <p>"{t.text}"</p>
            <h4>- {t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
