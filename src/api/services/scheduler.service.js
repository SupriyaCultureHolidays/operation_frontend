import { apiClient } from '../client';
import { API_ENDPOINTS } from '../endpoints';

export const schedulerService = {
  /**
   * Get scheduler status
   */
  getStatus: () => {
    return apiClient.get(API_ENDPOINTS.SCHEDULER.GET_STATUS);
  },

  /**
   * Run scheduler now (manual trigger)
   */
  runNow: () => {
    return apiClient.post(API_ENDPOINTS.SCHEDULER.RUN_NOW);
  },

  /**
   * Get summary
   */
  getSummary: (dateFrom, dateTo) => {
    return apiClient.get(API_ENDPOINTS.SCHEDULER.GET_SUMMARY, {
      params: { dateFrom, dateTo },
    });
  },

  /**
   * Get error log with pagination
   */
  getErrorLog: (params) => {
    return apiClient.get(API_ENDPOINTS.SCHEDULER.GET_ERROR_LOG, { params });
  },

  /**
   * Get OPS performance
   */
  getOpsPerformance: (dateFrom, dateTo) => {
    return apiClient.get(API_ENDPOINTS.SCHEDULER.GET_OPS_PERFORMANCE, {
      params: { dateFrom, dateTo },
    });
  },

  /**
   * Get error categories
   */
  getErrorCategories: (dateFrom, dateTo) => {
    return apiClient.get(API_ENDPOINTS.SCHEDULER.GET_ERROR_CATEGORIES, {
      params: { dateFrom, dateTo },
    });
  },

  /**
   * Trigger check for specific tour
   */
  triggerCheck: (data) => {
    return apiClient.post(API_ENDPOINTS.SCHEDULER.TRIGGER_CHECK, data);
  },

  /**
   * Resolve error
   */
  resolveError: (aiErrorId) => {
    return apiClient.post(API_ENDPOINTS.SCHEDULER.RESOLVE_ERROR, null, {
      params: { aiErrorId },
    });
  },
};
