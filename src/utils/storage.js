export const loadState = (key, defaultValue) => {
  try {
    const saved = localStorage.getItem(`electionGuide_${key}`);
    return saved ? JSON.parse(saved) : defaultValue;
  } catch {
    return defaultValue;
  }
};

export const saveState = (key, value) => {
  try {
    localStorage.setItem(`electionGuide_${key}`, JSON.stringify(value));
  } catch {
    // Ignore write errors
  }
};

export const clearState = (keys) => {
  keys.forEach(key => {
    localStorage.removeItem(`electionGuide_${key}`);
  });
};

export const hasState = (key) => {
  return !!localStorage.getItem(`electionGuide_${key}`);
};
