export const APP_CONFIG = {
  name: import.meta.env.VITE_APP_NAME || 'CHOPS Operations',
  version: import.meta.env.VITE_APP_VERSION || '1.0.0',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
  enableDevTools: import.meta.env.VITE_ENABLE_DEVTOOLS === 'true',
  
  // Pagination
  defaultPageSize: 20,
  pageSizeOptions: [10, 20, 50, 100],
  
  // Date formats
  dateFormat: 'dd MMM yyyy',
  dateTimeFormat: 'dd MMM yyyy hh:mm a',
  
  // API timeouts
  apiTimeout: 30000, // 30 seconds
  
  // Polling intervals
  schedulerPollingInterval: 30000, // 30 seconds
  notificationPollingInterval: 60000, // 1 minute
  
  // File upload
  maxFileSize: 10 * 1024 * 1024, // 10MB
  allowedFileTypes: [
    'image/jpeg',
    'image/png',
    'image/gif',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ],
};
