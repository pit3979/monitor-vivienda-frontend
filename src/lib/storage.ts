// Simple mock storage for the demo. In a real app, this would be a database.

export const saveFormData = (data: any) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('monitor_vivienda_temp', JSON.stringify(data));
    
    // Also save to a historical record for the dashboard
    const history = JSON.parse(localStorage.getItem('monitor_vivienda_history') || '[]');
    history.push({
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString()
    });
    localStorage.setItem('monitor_vivienda_history', JSON.stringify(history));
  }
};

export const getTempFormData = () => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem('monitor_vivienda_temp');
    return data ? JSON.parse(data) : null;
  }
  return null;
};

export const clearTempFormData = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('monitor_vivienda_temp');
  }
};

export const getFormDataHistory = () => {
  if (typeof window !== 'undefined') {
    return JSON.parse(localStorage.getItem('monitor_vivienda_history') || '[]');
  }
  return [];
};
