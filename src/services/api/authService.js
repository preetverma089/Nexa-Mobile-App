import { resolveMock } from './mockUtils';
import { currentUser } from '../../constants/mockData';

const MOCK_TOKEN = 'mock-jwt-token-nexachat';

export const authService = {
  async login({ identifier, password }) {
    // Real backend call (kept for reference / easy swap-in):
    // const { data } = await apiClient.post('/auth/login', { identifier, password });
    if (!identifier || !password) {
      return resolveMock(null, { shouldFail: true, errorMessage: 'Please enter your email/phone and password.' });
    }
    return resolveMock({ user: currentUser, token: MOCK_TOKEN });
  },

  async loginWithProvider(provider) {
    // const { data } = await apiClient.post('/auth/social', { provider });
    return resolveMock({ user: currentUser, token: MOCK_TOKEN }, { delay: 900 });
  },

  async signup(payload) {
    // const { data } = await apiClient.post('/auth/signup', payload);
    return resolveMock({
      user: { ...currentUser, ...payload, id: 'u0' },
      token: MOCK_TOKEN,
    });
  },

  async requestOtp(identifier) {
    // const { data } = await apiClient.post('/auth/otp/request', { identifier });
    return resolveMock({ sent: true, identifier });
  },

  async verifyOtp({ identifier, code }) {
    // const { data } = await apiClient.post('/auth/otp/verify', { identifier, code });
    if (code?.length !== 4) {
      return resolveMock(null, { shouldFail: true, errorMessage: 'Invalid verification code.' });
    }
    return resolveMock({ verified: true });
  },

  async resetPassword({ identifier, password }) {
    // const { data } = await apiClient.post('/auth/reset-password', { identifier, password });
    return resolveMock({ success: true });
  },

  async logout() {
    // await apiClient.post('/auth/logout');
    return resolveMock({ success: true }, { delay: 200 });
  },
};

export default authService;
