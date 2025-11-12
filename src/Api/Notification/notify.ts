import api from '../BaseApi';
export interface statusNotificationRequest {
  isNotificationEnabled: boolean;
}

export const getNotification = async () => {
  try {
    const response = await api.get('notification/list', {
      headers: { 'Content-Type': 'application/json' },
    });
    return response.data; // return data directly
  } catch (error) {
    console.error('get notification failed:', error);
    throw error;
  }
};

export const statusNotification = async (
  data: statusNotificationRequest,
): Promise<{ message: string }> => {
  try {
    const response = await api.put('notification/status', data, {
      headers: { 'Content-Type': 'application/json' },
    });
    return response.data;
  } catch (error: any) {
    console.error('Resend OTP failed:', error);
    throw error;
  }
};
