import { restService } from './api';

export const authService = {
  async login(email, password) {
    const users = await restService.getAll('users');
    const user = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!user) {
      throw new Error('Invalid email or password');
    }
    // Omit sensitive password in returned session
    const { password: _, ...userSession } = user;
    return userSession;
  },

  async register(userData) {
    const users = await restService.getAll('users');
    const existing = users.find(u => u.email.toLowerCase() === userData.email.toLowerCase());
    if (existing) {
      throw new Error('Email is already registered');
    }
    const newUser = await restService.create('users', {
      ...userData,
      role: userData.role || 'Sales Executive',
      avatar: userData.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
    });
    const { password: _, ...userSession } = newUser;
    return userSession;
  },

  async resetPassword(email) {
    const users = await restService.getAll('users');
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      throw new Error('No user found with this email address');
    }
    return { success: true, message: 'Password reset link sent to your email.' };
  },

  async updateProfile(userId, profileData) {
    const updated = await restService.update('users', userId, profileData);
    const { password: _, ...userSession } = updated;
    return userSession;
  }
};
