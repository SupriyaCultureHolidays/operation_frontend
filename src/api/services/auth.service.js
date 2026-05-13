import { apiClient } from '../client';
import { API_ENDPOINTS } from '../endpoints';

export const authService = {
  /**
   * Login user
   * @param {string} username
   * @param {string} password
   * @param {boolean} isRemember
   */
  login: (username, password, isRemember = false) => {
    return apiClient.post(API_ENDPOINTS.AUTH.LOGIN, null, {
      params: {
        username,
        password,
        isrember: isRemember.toString(),
      },
    });
  },

  /**
   * Logout user
   */
  logout: () => {
    return apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
  },

  /**
   * Insert staff use details
   * @param {string} value
   */
  insertStaffUseDetails: (value) => {
    return apiClient.post(API_ENDPOINTS.AUTH.INSERT_STAFF_USE, null, {
      params: { value },
    });
  },
};
