// localStorage utility functions for ShopDash

const USERS_KEY = 'shopdash_users';
const SESSION_KEY = 'shopdash_session';
const CART_KEY = 'shopdash_cart';

// --- User management ---

export const saveUser = (user) => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const getUsers = () => {
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
};

// --- Session management ---

export const saveSession = (user) => {
  const session = {
    ...user,
    sessionExpiry: Date.now() + 5 * 60 * 1000, // 5 minutes
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
};

export const getSession = () => {
  const data = localStorage.getItem(SESSION_KEY);
  if (!data) return null;

  const session = JSON.parse(data);
  if (Date.now() > session.sessionExpiry) {
    clearSession();
    return null;
  }
  return session;
};

export const clearSession = () => {
  localStorage.removeItem(SESSION_KEY);
};

// --- Cart persistence ---

export const saveCart = (cartItems) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
};

export const getCart = () => {
  const data = localStorage.getItem(CART_KEY);
  return data ? JSON.parse(data) : [];
};

// --- Update user in storage ---

export const updateUserInStorage = (updatedUser) => {
  // Update in users list
  const users = getUsers();
  const index = users.findIndex((u) => u.email === updatedUser.email);
  if (index !== -1) {
    users[index] = { ...users[index], ...updatedUser };
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  // Update session
  const session = getSession();
  if (session && session.email === updatedUser.email) {
    const updated = { ...session, ...updatedUser, sessionExpiry: session.sessionExpiry };
    localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
  }
};
