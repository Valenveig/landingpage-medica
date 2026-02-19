export default function CTA() {
  return (
    <section className="cta">
      <div className="cta-container">
        <h2>Agende sua primeira consulta hoje mesmo!</h2>
        <p>Preencha seus dados e nossa equipe entrará em contato rapidamente.</p>
        <form className="cta-form">
          <input type="text" placeholder="Seu nome" />
          <input type="email" placeholder="Seu e-mail" />
          <button type="submit">Agendar</button>
        </form>
      </div>
    </section>
  );
}
