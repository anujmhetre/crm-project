import axios from 'axios';
import { MOCK_API_BASE_URL } from '../utils/constants';
import { getItem, setItem, STORAGE_KEYS } from '../utils/storage';

// Initial fallback mock data seed if json-server is not accessible
import initialDb from '../../db.json';

const api = axios.create({
  baseURL: MOCK_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 4000
});

// Helper for local storage mock backend fallback
const getLocalStorageDb = () => {
  let db = getItem(STORAGE_KEYS.DB_FALLBACK);
  if (!db) {
    db = initialDb;
    setItem(STORAGE_KEYS.DB_FALLBACK, db);
  }
  return db;
};

const saveLocalStorageDb = (db) => {
  setItem(STORAGE_KEYS.DB_FALLBACK, db);
};

// Generic REST Service wrapper
export const restService = {
  async getAll(resource) {
    try {
      const response = await api.get(`/${resource}`);
      return response.data;
    } catch (error) {
      console.warn(`API Server offline. Falling back to local storage for /${resource}`);
      const db = getLocalStorageDb();
      return db[resource] || [];
    }
  },

  async getById(resource, id) {
    try {
      const response = await api.get(`/${resource}/${id}`);
      return response.data;
    } catch (error) {
      const db = getLocalStorageDb();
      const item = (db[resource] || []).find(i => i.id === String(id));
      if (item) return item;
      throw new Error(`Item ${id} not found in ${resource}`);
    }
  },

  async create(resource, data) {
    const newItem = {
      id: `${resource[0]}${Date.now()}`,
      ...data,
      createdDate: data.createdDate || new Date().toISOString().split('T')[0]
    };
    try {
      const response = await api.post(`/${resource}`, newItem);
      return response.data;
    } catch (error) {
      const db = getLocalStorageDb();
      if (!db[resource]) db[resource] = [];
      db[resource].unshift(newItem);
      saveLocalStorageDb(db);
      return newItem;
    }
  },

  async update(resource, id, data) {
    try {
      const response = await api.put(`/${resource}/${id}`, data);
      return response.data;
    } catch (error) {
      const db = getLocalStorageDb();
      if (db[resource]) {
        const index = db[resource].findIndex(i => i.id === String(id));
        if (index !== -1) {
          db[resource][index] = { ...db[resource][index], ...data };
          saveLocalStorageDb(db);
          return db[resource][index];
        }
      }
      throw error;
    }
  },

  async delete(resource, id) {
    try {
      await api.delete(`/${resource}/${id}`);
      return id;
    } catch (error) {
      const db = getLocalStorageDb();
      if (db[resource]) {
        db[resource] = db[resource].filter(i => i.id !== String(id));
        saveLocalStorageDb(db);
      }
      return id;
    }
  }
};

export default api;
