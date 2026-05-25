import { apiClient } from '../client';
import { API_ENDPOINTS } from '../endpoints';

export const authService = {
  login: (username, password, isRemember = false) => {
    return apiClient.post(API_ENDPOINTS.AUTH.LOGIN, null, {
      params: {
        username,
        password,
        isrember: isRemember.toString(),
      },
    });
  },
};
