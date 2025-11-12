import api from '../BaseApi';

// ---------------- Interfaces ----------------
export interface ISignupRequest {
  type: string; // e.g., "create"
  name: string;
  email: string;
  number: string;
}

export interface IVerifyOtpRequest {
  email: string;
  otp: number;
}

export interface IResendOtpRequest {
  email: string;
}

interface ILoginRequest {
  email: string;
  fcmToken: string;
}

// ---------------- Auth APIs ----------------

// ✅ Signup
export const signupUser = async (
  data: ISignupRequest,
): Promise<{ message: string; user?: any }> => {
  try {
    const response = await api.post('/signup', data, {
      headers: { 'Content-Type': 'application/json' },
    });
    return response.data;
  } catch (error: any) {
    console.error('Signup failed:', error);
    throw error;
  }
};

// ✅ Verify OTP
export const verifyOtp = async (
  data: IVerifyOtpRequest,
): Promise<{ token: string; user: any }> => {
  try {
    const response = await api.post('/verify-otp', data);
    return response.data;
  } catch (error: any) {
    console.error('Verify OTP failed:', error);
    throw error;
  }
};

// ✅ Resend OTP
export const resendOtp = async (
  data: IResendOtpRequest,
): Promise<{ message: string }> => {
  try {
    const response = await api.post('/resend-otp', data, {
      headers: { 'Content-Type': 'application/json' },
    });
    return response.data;
  } catch (error: any) {
    console.error('Resend OTP failed:', error);
    throw error;
  }
};

// ✅ Login
export const loginUser = async (
  data: ILoginRequest,
): Promise<{ token: string; user: any }> => {
  try {
    const response = await api.post('/login', data, {
      headers: { 'Content-Type': 'application/json' },
    });
    return response;
  } catch (error: any) {
    console.error('Login failed:', error);
    throw error;
  }
};

export const createUser = async (data: any) => {
  try {
    const response = await api.post('/application/create', data, {
      headers: { 'Content-Type': 'application/json' },
    });
    return response;
  } catch (error) {
    console.error('Create user failed:', error);
    throw error;
  }
};
export const getUser = async () => {
  try {
    const response = await api.get('/application/all', {
      headers: { 'Content-Type': 'application/json' },
    });
    return response;
  } catch (error) {
    console.error('get user failed:', error);
    throw error;
  }
};
