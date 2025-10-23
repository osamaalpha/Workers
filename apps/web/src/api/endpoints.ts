export const endpoints = {
  createJob: '/jobs',
  jobStream: (jobId: string, token?: string) => `/jobs/${jobId}/stream${token ? `?token=${encodeURIComponent(token)}` : ''}`
};
