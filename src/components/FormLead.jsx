import { useState } from "react";

export default function FormLead() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    setTimeout(() => {
      setStatus("success");
      setLoading(false);
      e.target.reset();
    }, 1000);
  };

  return (
    <section className="form-lead">
      <h2>Entre em Contato</h2>
      <p>
        Preencha o formulário e nossa equipe retornará o mais rápido possível.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nome completo</label>
          <input type="text" placeholder="Digite seu nome" required />
        </div>

        <div className="form-group">
          <label>E-mail</label>
          <input type="email" placeholder="Digite seu e-mail" required />
        </div>

        <div className="form-group">
          <label>Telefone</label>
          <input type="tel" placeholder="(99) 99999-9999" />
        </div>

        <div className="form-group">
          <label>Especialidade de interesse</label>
          <select required>
            <option value="">Selecione...</option>
            <option value="clinica-geral">Clínica Geral</option>
            <option value="cardiologia">Cardiologia</option>
            <option value="dermatologia">Dermatologia</option>
            <option value="ginecologia">Ginecologia</option>
            <option value="pediatria">Pediatria</option>
          </select>
        </div>

        <div className="form-group">
          <label>Mensagem</label>
          <textarea rows="4" placeholder="Digite sua mensagem"></textarea>
        </div>

        <button
          type="submit"
          className="btn-enviar"
          disabled={loading}
        >
          {loading ? "Enviando..." : "Enviar"}
        </button>
      </form>

      {status === "success" && (
        <div className="form-alert success">
          <span className="alert-icon">✔</span>
          <span className="alert-text">
            Mensagem enviada com sucesso! Nossa equipe entrará em contato.
          </span>
        </div>
      )}
    </section>
  );
}
