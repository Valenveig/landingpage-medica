import DoctorImage from '../assets/doctor.png';
import Logo from '../assets/logo.png';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        {/* Logo alinhada ao conteúdo */}
        <div className="hero-logo">
          <img src={Logo} alt="Lumina Med" />
        </div>

        <h1>Cuidando da sua saúde com tecnologia e humanidade.</h1>
        <p>Entre em contato com nossos especialistas de forma rápida e segura.</p>
        <button className="btn-hero">FALE COM NOSSOS ESPECIALISTAS</button>
      </div>

      <div className="hero-image-container">
        <img src={DoctorImage} alt="Consulta médica" />
      </div>
    </section>
  );
};

export default Hero;
