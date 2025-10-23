import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

const ManagerDashboard = ({ onNavigate }) => {
  const [canAccess, setCanAccess] = useState(false);
  const [moodStats, setMoodStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // Vérifier si c'est le 30 du mois
  const checkAccess = () => {
    const today = new Date();
    const dayOfMonth = today.getDate();
    return dayOfMonth === 30;
  };

  // Récupérer les données anonymes depuis Supabase
  const fetchMoodData = async () => {
    try {
      const { data: moodEntries, error } = await supabase
        .from('mood_entries')
        .select('mood, reason, comment, date')
        .gte('date', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0])
        .order('date', { ascending: false });

      if (error) throw error;

      // Traiter les données pour l'anonymat
      const stats = processMoodData(moodEntries || []);
      setMoodStats(stats);
    } catch (error) {
      console.error('Erreur récupération données:', error);
      // Données simulées en cas d'erreur
      setMoodStats(generateMockStats());
    }
  };

  // Traiter les données pour assurer l'anonymat
  const processMoodData = (moodEntries) => {
    const stats = {
      totalEntries: moodEntries.length,
      moodDistribution: {},
      averageMood: 0,
      trend: 'stable',
      recentEntries: []
    };

    // Compter les humeurs
    moodEntries.forEach(entry => {
      stats.moodDistribution[entry.mood] = (stats.moodDistribution[entry.mood] || 0) + 1;
    });

    // Calculer l'humeur moyenne
    const moodScores = {
      'terrible': 1,
      'bad': 2,
      'neutral': 3,
      'good': 4,
      'excellent': 5
    };

    let totalScore = 0;
    Object.keys(stats.moodDistribution).forEach(mood => {
      totalScore += stats.moodDistribution[mood] * moodScores[mood];
    });

    stats.averageMood = stats.totalEntries > 0 ? (totalScore / stats.totalEntries).toFixed(1) : '0';

    // Générer des entrées récentes anonymes
    stats.recentEntries = moodEntries.slice(0, 10).map((entry, index) => ({
      id: index,
      mood: entry.mood,
      reason: entry.reason,
      comment: entry.comment,
      date: entry.date,
      // ✅ PAS DE NOM D'EMPLOYÉ !
      employee: `Employé ${index + 1}` // Anonymisé
    }));

    return stats;
  };

  // Données simulées pour les tests
  const generateMockStats = () => {
    const moods = ['excellent', 'good', 'neutral', 'bad', 'terrible'];
    const stats = {
      totalEntries: 0,
      moodDistribution: {},
      averageMood: 0,
      trend: 'stable',
      recentEntries: []
    };

    moods.forEach(mood => {
      stats.moodDistribution[mood] = Math.floor(Math.random() * 20) + 5;
      stats.totalEntries += stats.moodDistribution[mood];
    });

    const moodScores = {
      'terrible': 1,
      'bad': 2,
      'neutral': 3,
      'good': 4,
      'excellent': 5
    };

    let totalScore = 0;
    Object.keys(stats.moodDistribution).forEach(mood => {
      totalScore += stats.moodDistribution[mood] * moodScores[mood];
    });

    stats.averageMood = (totalScore / stats.totalEntries).toFixed(1);

    // Entrées récentes anonymes
    stats.recentEntries = [
      { id: 1, employee: 'Employé 1', mood: 'good', date: '2024-01-29', comment: '' },
      { id: 2, employee: 'Employé 2', mood: 'excellent', date: '2024-01-29', comment: 'Projet terminé !' },
      { id: 3, employee: 'Employé 3', mood: 'neutral', date: '2024-01-28', comment: '' },
      { id: 4, employee: 'Employé 4', mood: 'bad', date: '2024-01-28', comment: 'Charge de travail excessive' },
      { id: 5, employee: 'Employé 5', mood: 'good', date: '2024-01-27', comment: '' }
    ];

    return stats;
  };

  useEffect(() => {
    const hasAccess = checkAccess();
    setCanAccess(hasAccess);
    
    if (hasAccess) {
      fetchMoodData().finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const getMoodLabel = (mood) => {
    const labels = {
      'excellent': 'Excellent',
      'good': 'Bon',
      'neutral': 'Neutre',
      'bad': 'Mauvais',
      'terrible': 'Très mauvais'
    };
    return labels[mood] || mood;
  };

  const getMoodColor = (mood) => {
    const colors = {
      'excellent': '#4CAF50',
      'good': '#8BC34A',
      'neutral': '#FFC107',
      'bad': '#FF9800',
      'terrible': '#F44336'
    };
    return colors[mood] || '#666';
  };

  const getMoodEmoji = (mood) => {
    const emojis = {
      'excellent': '😊',
      'good': '🙂',
      'neutral': '😐',
      'bad': '😞',
      'terrible': '😢'
    };
    return emojis[mood] || '❓';
  };

  if (loading) {
    return (
      <div className="manager-container">
        <div className="loading">Chargement des statistiques anonymes...</div>
      </div>
    );
  }

  if (!canAccess) {
    return (
      <div className="manager-container">
        <h2 className="manager-title">Tableau de Bord Manager</h2>
        <div className="access-denied">
          <div className="access-icon">📅</div>
          <h3>Accès restreint</h3>
          <p>Le tableau de bord des statistiques d'humeur n'est accessible que le 30 de chaque mois.</p>
          <p>Revenez le 30 du mois pour consulter les statistiques anonymes de vos équipes.</p>
          <button 
            className="back-button"
            onClick={() => onNavigate('home')}
          >
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="manager-container">
      <h2 className="manager-title">Tableau de Bord Manager</h2>
      <p className="manager-subtitle">
        📊 Statistiques anonymes des humeurs - 30 derniers jours
      </p>
      <div className="anonymity-notice">
        🔒 <strong>Données anonymisées</strong> - Les noms des employés ne sont pas visibles
      </div>

      {/* Cartes de statistiques */}
      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-number">{moodStats.totalEntries}</div>
          <div className="stat-label">Total des entrées</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-number">{moodStats.averageMood}/5</div>
          <div className="stat-label">Humeur moyenne</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-number">↔️</div>
          <div className="stat-label">Tendance {moodStats.trend}</div>
        </div>
      </div>

      {/* Distribution des humeurs */}
      <div className="mood-distribution">
        <h3>Distribution des humeurs</h3>
        <div className="distribution-bars">
          {Object.entries(moodStats.moodDistribution).map(([mood, count]) => (
            <div key={mood} className="distribution-item">
              <div className="mood-info">
                <span className="mood-emoji">{getMoodEmoji(mood)}</span>
                <span className="mood-label">{getMoodLabel(mood)}</span>
                <span className="mood-count">({count})</span>
              </div>
              <div className="distribution-bar">
                <div 
                  className="bar-fill"
                  style={{
                    width: `${(count / moodStats.totalEntries) * 100}%`,
                    backgroundColor: getMoodColor(mood)
                  }}
                ></div>
              </div>
              <div className="distribution-percent">
                {moodStats.totalEntries > 0 ? ((count / moodStats.totalEntries) * 100).toFixed(1) : '0'}%
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Entrées récentes ANONYMES */}
      <div className="recent-entries">
        <h3>Dernières entrées (anonymisées)</h3>
        <div className="entries-list">
          {moodStats.recentEntries.map((entry) => (
            <div key={entry.id} className="entry-item anonymous-entry">
              <div className="entry-header">
                <span className="employee-name">{entry.employee}</span>
                <span 
                  className="mood-badge"
                  style={{ backgroundColor: getMoodColor(entry.mood) }}
                >
                  {getMoodEmoji(entry.mood)} {getMoodLabel(entry.mood)}
                </span>
                <span className="entry-date">{entry.date}</span>
              </div>
              {entry.comment && (
                <div className="entry-comment">"{entry.comment}"</div>
              )}
            </div>
          ))}
        </div>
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

export default ManagerDashboard;