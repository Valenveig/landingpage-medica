// Perguntas.jsx
import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqData = [
  { question: "Quais especialidades médicas vocês oferecem?", answer: "Oferecemos Cardiologia, Pediatria, Dermatologia, Neurologia, Ortopedia, Ginecologia, Oftalmologia, Endocrinologia, Psiquiatria e Gastroenterologia." },
  { question: "Como agendar uma consulta?", answer: "Você pode agendar através do site, telefone ou aplicativo. Escolha a especialidade e o profissional desejado." },
  { question: "Aceitam planos de saúde?", answer: "Sim, aceitamos diversos planos. Consulte nossa lista completa no site ou fale com atendimento." },
  { question: "Vocês oferecem telemedicina?", answer: "Sim, temos consultas online para diversas especialidades, garantindo comodidade e segurança." },
  { question: "Como funcionam os atendimentos de emergência?", answer: "Atendimentos de emergência são realizados em nossas unidades físicas. Procure a unidade mais próxima." },
  { question: "Quais são os horários de atendimento?", answer: "Segunda a sexta das 7h às 19h, sábados das 8h às 13h (varia por especialidade)." },
];

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="faq-item">
      <div className="faq-question" onClick={() => setIsOpen(!isOpen)}>
        {question}
        <span className="faq-toggle">{isOpen ? <FaMinus /> : <FaPlus />}</span>
      </div>

      <div
        className="faq-answer"
        style={{
          maxHeight: isOpen ? "300px" : "0",
          overflow: "hidden",
          transition: "max-height 0.4s ease, padding 0.4s ease",
          padding: isOpen ? "15px 20px" : "0 20px",
          wordWrap: "break-word",
        }}
      >
        {answer}
      </div>
    </div>
  );
}

export default function Perguntas() {
  return (
    <section className="faq-section">
      <h2>Perguntas Frequentes</h2>
      <div className="faq-container">
        {faqData.map((item, index) => (
          <FAQItem key={index} question={item.question} answer={item.answer} />
        ))}
      </div>
    </section>
  );
}
