import React, { useState } from 'react';

const Signup = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prevErrors => ({
        ...prevErrors,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Le nom est requis';
    }

    if (!formData.email.trim()) {
      newErrors.email = "L'adresse email est requise";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "L'adresse email n'est pas valide";
    }

    if (!formData.role) {
      newErrors.role = 'Veuillez sélectionner un rôle';
    }

    if (!formData.password) {
      newErrors.password = 'Le mot de passe est requis';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Le mot de passe doit contenir au moins 6 caractères';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Veuillez confirmer votre mot de passe';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      console.log('Formulaire soumis:', formData);
      alert('Inscription réussie !');
      // Redirection automatique vers la page d'humeur après inscription
      onNavigate('mood');
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="signup-container">
      <h2 className="signup-title">MINDSET</h2>
      <p className="signup-subtitle">Créez votre compte</p>
      
      <form onSubmit={handleSubmit}>
        {/* ... (le reste du formulaire reste identique) ... */}
        
        <button type="submit" className="submit-button">
          S'inscrire
        </button>
      </form>

      <div className="signup-links">
        <p className="login-link">
          Déjà un compte ?{' '}
          <span 
            className="link-text"
            onClick={() => onNavigate('login')}
          >
            Se connecter
          </span>
        </p>
      </div>

      <button 
        className="back-button"
        onClick={() => onNavigate('home')}
      >
        Retour à l'accueil
      </button>
    </div>
  );
};

export default Signup;