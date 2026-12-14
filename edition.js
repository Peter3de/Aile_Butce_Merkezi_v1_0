// Edition settings: the family budget app is Turkish first, has no baseline/setup screens, and three levels.
window.EDITION = {
  id: 'family',
  defaultLang: 'tr',
  groups: [
    { id: 'dashboard', views: ['dashboard'], names: { dashboard: 'Dashboard' } },
    { id: 'money', views: ['expenses', 'deposit', 'economy'], names: { expenses: 'Expenses', deposit: 'Income & savings', economy: 'Inflation & rates' } },
    { id: 'plan', views: ['projection'], names: { projection: 'Plan' } },
    { id: 'settings', views: ['settings'], names: { settings: 'Settings' } }
  ]
};
