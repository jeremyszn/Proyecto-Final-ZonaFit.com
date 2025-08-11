import React from "react";

const About: React.FC = () => {
  return (
    <div className="bg-gradient-to-b from-gray-900 to-black text-white py-16 px-6 md:px-20 min-h-screen flex flex-col justify-center items-center text-center">
      <h2 className="text-4xl font-extrabold text-yellow-400 mb-6 tracking-wider uppercase">
        🏋️ Sobre Nosotros 🏋️‍♀️
      </h2>
      <p className="text-lg md:text-xl leading-relaxed max-w-3xl text-gray-300">
        En <span className="text-yellow-400 font-semibold">ZonaFit.com</span> estamos comprometidos con tu <span className="font-bold text-white">bienestar</span> y <span className="font-bold text-white">rendimiento físico</span>. 💪
        <br /><br />
        Ofrecemos artículos de gimnasio de alta calidad para ayudarte a alcanzar tus metas <span className="text-yellow-400 font-semibold">fitness</span> desde casa o en el gym. 🔥  
        <br /><br />
        Nuestro objetivo es brindarte equipos confiables, funcionales y al mejor precio, porque <span className="text-yellow-400">tu salud es nuestra prioridad</span>. 🧠❤️
      </p>
    </div>
  );
};

export default About;


