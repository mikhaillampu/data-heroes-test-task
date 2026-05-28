export const ERR = {
  USER_EXISTS: 'User already exists, please log in',
  SERVER_ERROR: 'Internal server error occured. Please try again later...',
  USER_NOT_FOUND: 'User not found',
  INVALID_CREDENTIALS: 'Invalid credentials',
  PREFS_INVALID: 'You must specify whether (channelTitle+notificationType+allowed) properties, or quietHours property, or both',
  CHANNEL_OR_NOTIFICATION_TYPE_NOT_FOUND: 'Channel or notification type not found',
} as const;