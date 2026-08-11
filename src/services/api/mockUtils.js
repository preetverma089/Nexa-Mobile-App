// Simulates network latency for mock service calls so loading/skeleton states
// have something real to show. Swap resolveMock(...) for an apiClient.get/post
// call once a real backend is available - callers won't need to change.
export const resolveMock = (data, { delay = 600, shouldFail = false, errorMessage = 'Something went wrong' } = {}) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error(errorMessage));
      } else {
        resolve(data);
      }
    }, delay);
  });

export default resolveMock;
