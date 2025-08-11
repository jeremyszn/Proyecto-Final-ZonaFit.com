import React from "react";

interface HomeProps {
    userName: string;
}

const Home: React.FC<HomeProps> = ({ userName }) => {
    return (
        <div className="home-wrapper">
            <div className="home-container">
                <h1 className="home-title">Bienvenido a <span className="zonafit">ZonaFit.com</span></h1>
                <h2 className="home-subtitle">Tu tienda fitness de confianza 💪</h2>

                <p className="home-welcome">
                    ¡Hola, {userName}! Prepárate para llevar tu entrenamiento al siguiente nivel con productos de alto rendimiento.
                </p>
            </div>
        </div>
    );
};

export default Home;


