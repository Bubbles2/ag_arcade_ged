export const handleApiError = (error: any) => {
    if (error.response) {
      // Server response with error (e.g., 400, 500)
      return error.response.data.message || 'Something went wrong.';
    } else if (error.request) {
      // No response from server
      return 'No response from server. Please try again later.';
    } else {
      // Something else happened
      return error.message || 'Unknown error occurred.';
    }
  };
  