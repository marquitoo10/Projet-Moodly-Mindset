import React, { useState } from 'react';

const MoodEntry = ({ onNavigate }) => {
  const [moodData, setMoodData] = useState({
    mood: '',
    reason: '',
    comment: ''
  });

  const [errors, setErrors] = useState({});

  const moods = [
    { value: 'excellent', label: '😊 Excellent', color: '#4CAF50' },
    { value: 'good', label: '🙂 Bon', color: '#8BC34A' },
    { value: 'neutral', label: '😐 Neutre', color: '#FFC107' },
    { value: 'bad', label: '😞 Mauvais', color: '#FF9800' },
    { value: 'terrible', label: '😢 Très mauvais', color: '#F44336' }
  ];

  const badMoodReasons = [
    'Charge de travail excessive',
    'Problèmes avec les collègues',
    'Manque de reconnaissance',
    'Stress',
    'Fatigue',
    'Problèmes personnels',
    'Manque de motivation',
    'Autre'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMoodData(prevState => ({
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

  const handleMoodSelect = (moodValue) => {
    setMoodData(prevState => ({
      ...prevState,
      mood: moodValue,
      // Réinitialiser la raison si l'humeur n'est pas négative
      reason: moodValue !== 'bad' && moodValue !== 'terrible' ? '' : prevState.reason
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!moodData.mood) {
      newErrors.mood = 'Veuillez sélectionner votre humeur';
    }

    // Si l'humeur est mauvaise, la raison est obligatoire
    if ((moodData.mood === 'bad' || moodData.mood === 'terrible') && !moodData.reason) {
      newErrors.reason = 'Veuillez indiquer la raison de votre mauvaise humeur';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      console.log('Humeur enregistrée:', moodData);
      alert('Merci d\'avoir partagé votre humeur !');
      // Réinitialiser le formulaire après soumission
      setMoodData({
        mood: '',
        reason: '',
        comment: ''
      });
    } else {
      setErrors(newErrors);
    }
  };

  const isBadMood = moodData.mood === 'bad' || moodData.mood === 'terrible';

  return (
    <div className="mood-container">
      <h2 className="mood-title">Partagez votre humeur</h2>
      <p className="mood-subtitle">Comment vous sentez-vous aujourd'hui ?</p>
      
      <form onSubmit={handleSubmit}>
        {/* Sélection de l'humeur */}
        <div className="form-group">
          <label className="mood-label">Votre humeur actuelle</label>
          <div className="mood-options">
            {moods.map((mood) => (
              <button
                key={mood.value}
                type="button"
                className={`mood-option ${moodData.mood === mood.value ? 'selected' : ''}`}
                style={{
                  borderColor: moodData.mood === mood.value ? mood.color : '#e1e5e9',
                  backgroundColor: moodData.mood === mood.value ? `${mood.color}15` : 'white'
                }}
                onClick={() => handleMoodSelect(mood.value)}
              >
                <span className="mood-emoji">{mood.label.split(' ')[0]}</span>
                <span className="mood-text">{mood.label.split(' ')[1]}</span>
              </button>
            ))}
          </div>
          {errors.mood && <span className="error-message">{errors.mood}</span>}
        </div>

        {/* Raison de la mauvaise humeur (seulement si humeur négative) */}
        {isBadMood && (
          <div className="form-group">
            <label htmlFor="reason" className="mood-label">
              Quelle est la raison de votre mauvaise humeur ?
            </label>
            <select
              id="reason"
              name="reason"
              value={moodData.reason}
              onChange={handleChange}
            >
              <option value="">Sélectionnez une raison</option>
              {badMoodReasons.map((reason) => (
                <option key={reason} value={reason}>
                  {reason}
                </option>
              ))}
            </select>
            {errors.reason && <span className="error-message">{errors.reason}</span>}
          </div>
        )}

        {/* Commentaire (optionnel) */}
        <div className="form-group">
          <label htmlFor="comment" className="mood-label">
            Commentaire (optionnel)
          </label>
          <textarea
            id="comment"
            name="comment"
            value={moodData.comment}
            onChange={handleChange}
            placeholder="Vous pouvez partager plus de détails sur votre humeur..."
            rows="4"
            className="comment-textarea"
          />
        </div>

        <button type="submit" className="submit-button mood-submit">
          Enregistrer mon humeur
        </button>
      </form>

      <div className="mood-links">
        <button 
          className="back-button"
          onClick={() => onNavigate('home')}
        >
          Retour à l'accueil
        </button>
      </div>
    </div>
  );
};

export default MoodEntry;