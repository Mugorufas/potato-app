import React, { useState, useEffect } from 'react';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import './CropCalendar.css';

export const MATURITY_TYPES = {
  early: { label: 'Early Maturing (80-90 days)', duration: 85, id: 'early' },
  medium: { label: 'Medium Maturing (90-110 days)', duration: 100, id: 'medium' },
  late: { label: 'Late Maturing (110-130 days)', duration: 120, id: 'late' }
};

const CropCalendar = () => {
  const { currentUser, userData } = useAuth();
  const [plantingDate, setPlantingDate] = useState('');
  const [maturityType, setMaturityType] = useState('medium');
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (userData?.farmData) {
      // Only set initial values if current state is empty to avoid overwriting 
      // unsaved changes while the user is typing
      setPlantingDate(prev => prev || userData.farmData.plantingDate || '');
      setMaturityType(prev => (prev === 'medium' && userData.farmData.maturityType) ? userData.farmData.maturityType : prev);
    }
  }, [userData]);

  const handleSave = async () => {
    if (!currentUser) return;
    setIsSaving(true);
    try {
      await updateDoc(doc(db, 'users', currentUser.uid), {
        farmData: {
          plantingDate,
          maturityType,
          lastUpdated: new Date().toISOString()
        }
      });
      setMessage('✅ Farm configuration saved!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error(err);
      setMessage('❌ Error saving data.');
    }
    setIsSaving(false);
  };

  const calculateMilestones = () => {
    if (!plantingDate) return [];
    
    const start = new Date(plantingDate);
    const totalDays = MATURITY_TYPES[maturityType].duration;
    
    // Scale milestones based on total duration
    // Standardizing relative to a 100-day potato crop
    const scale = totalDays / 100;

    const milestones = [
      { name: 'Sprout Emergence', day: 20 * scale, icon: '🌱', advice: 'Roots establish and sprouts emerge. Monitor soil moisture and control early weeds.' },
      { name: 'Vegetative Growth', day: 40 * scale, icon: '🌿', advice: 'Rapid leaf and stem development. Time for first hilling (earthing up) and top-dressing.' },
      { name: 'Tuber Initiation', day: 55 * scale, icon: '🥔', advice: 'Tubers begin forming. Critical water period—avoid drought to prevent malformation.' },
      { name: 'Tuber Bulking', day: 75 * scale, icon: '📈', advice: 'Rapid tuber growth. Maintain consistent moisture and scout for Late Blight.' },
      { name: 'Maturation & Skin Set', day: 90 * scale, icon: '🍂', advice: 'Vines turn yellow and die back. Stop watering to let skins harden (cure).' },
      { name: 'Harvest Ready', day: totalDays, icon: '🚜', advice: 'Tubers are fully mature. Harvest carefully to avoid bruising and store in a cool, dark place.' }
    ];

    return milestones.map(m => {
      const milestoneDate = new Date(start);
      milestoneDate.setDate(start.getDate() + m.day);
      
      const today = new Date();
      const status = today > milestoneDate ? 'past' : 
                     (today.toDateString() === milestoneDate.toDateString() ? 'today' : 'future');

      return { ...m, date: milestoneDate, status };
    });
  };

  const milestones = calculateMilestones();
  const today = new Date();
  
  // Find current stage
  const currentStage = [...milestones].reverse().find(m => today >= m.date) || { name: 'Pre-planting', advice: 'Prepare your land and select certified seeds.' };

  return (
    <div className="crop-calendar-container" data-readable="true">
      <div className="calendar-header-glass">
        <h1>My Personalized Crop Calendar</h1>
        <p>Expert-guided milestones based on your specific planting timeline.</p>
      </div>

      <div className="calendar-setup-grid">
        <div className="glass-card setup-card">
          <h3>Farm Configuration</h3>
          <div className="form-group">
            <label>Planting Date</label>
            <input 
              type="date" 
              value={plantingDate} 
              onChange={(e) => setPlantingDate(e.target.value)}
              className="calendar-input"
            />
          </div>
          <div className="form-group">
            <label>Potato Variety Type</label>
            <select 
              value={maturityType} 
              onChange={(e) => setMaturityType(e.target.value)}
              className="calendar-select"
            >
              {Object.values(MATURITY_TYPES).map(t => (
                <option key={t.id} value={t.id}>{t.label}</option>
              ))}
            </select>
          </div>
          <button 
            className="save-btn" 
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? 'Saving...' : 'Save Configuration'}
          </button>
          {message && <p className="status-msg">{message}</p>}
        </div>

        <div className="glass-card status-card">
          <h3>Current Status</h3>
          <div className="current-badge">
            <span className="badge-icon">{currentStage.icon || '📍'}</span>
            <div className="badge-text">
              <h4>{currentStage.name}</h4>
              <p>{currentStage.advice}</p>
            </div>
          </div>
        </div>
      </div>

      {!plantingDate ? (
        <div className="empty-state">
          <p>Please enter your planting date to view your personalized timeline.</p>
        </div>
      ) : (
        <div className="timeline-wrapper">
          <div className="timeline-track"></div>
          {milestones.map((m, idx) => (
            <div key={idx} className={`timeline-item ${m.status}`}>
              <div className="timeline-marker">
                <span className="marker-icon">{m.icon}</span>
              </div>
              <div className="timeline-content glass-card">
                <span className="milestone-date">{m.date.toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                <h4>{m.name}</h4>
                <p>{m.advice}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CropCalendar;
