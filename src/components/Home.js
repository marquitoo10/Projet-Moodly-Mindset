import React from 'react';

const Home = ({ onNavigate }) => {
  return (
    <div className="home-container">
      <h1 className="app-name">MINDSET</h1>
      <p className="welcome-message">
        Partagez votre humeur avec nous et aidez à créer un meilleur environnement de travail !
      </p>
      
      <div className="home-buttons">
        <button 
          className="start-button primary"
          onClick={() => onNavigate('signup')}
        >
          Créer un compte
        </button>
        
        <button 
          className="start-button secondary"
          onClick={() => onNavigate('login')}
        >
          Se connecter
        </button>

        <button 
  className="start-button manager-btn"
  onClick={() => onNavigate('manager-login')}
>
  Espace Manager
</button>
      </div>
    </div>
  );
};

export default Home;