import React from "react";

const About: React.FC = () => {
  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        maxWidth: "1000px",
        margin: "0 auto",
      }}
    >
      <h2 style={{ marginBottom: "20px", fontSize: "28px", color: "#333" }}>
        Nuestra Galería
      </h2>

      <p style={{ fontSize: "16px", color: "#444" }}>
        En <strong>Zonafit.com</strong> nos dedicamos a transformar vidas a través del
        entrenamiento físico, la disciplina y una comunidad enfocada en el bienestar.
        Contamos con equipos modernos, entrenadores certificados y un ambiente diseñado
        para ayudarte a alcanzar tus metas.
      </p>

      <p style={{ marginBottom: "30px", fontSize: "12px", color: "#444" }}>
        Nuestro compromiso es ofrecerte una experiencia única en fitness, con rutinas
        personalizadas, clases grupales y atención al cliente de calidad.
        ¡Únete hoy y sé parte del cambio!
      </p>

      <h3 style={{ marginBottom: "28px", fontSize: "20px", color: "#555" }}>
        Galería de nuestro gimnasio
      </h3>

      <div
        style={{
          display: "flex",
          overflowX: "auto",
          gap: "20px",
          paddingBottom: "10px",
          scrollSnapType: "x mandatory",
        }}
      >
        {["gym1.jpg", "gym2.jpg", "gym3.jpg", "gym4.jpg"].map((img, idx) => (
          <img
            key={idx}
            src={`/images/gym/${img}`}
            alt={`Gimnasio ${idx + 1}`}
            style={{
              width: "300px",
              height: "200px",
              objectFit: "cover",
              borderRadius: "12px",
              flexShrink: 0,
              scrollSnapAlign: "center",
              boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
              transition: "transform 0.3s ease",
            }}
            onMouseOver={(e) => {
              (e.currentTarget.style.transform = "scale(1.03)");
            }}
            onMouseOut={(e) => {
              (e.currentTarget.style.transform = "scale(1)");
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default About;
