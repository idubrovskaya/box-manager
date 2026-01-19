export const API_URL = "http://localhost:3000";

const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.message || `HTTP error! status: ${response.status}`,
    );
  }
  return response.json();
};

// Products API
export const productsApi = {
  getAll: () => fetch(`${API_URL}/products`).then(handleResponse),

  create: (name: string) =>
    fetch(`${API_URL}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    }).then(handleResponse),

  deleteById: (id: number) =>
    fetch(`${API_URL}/products/${id}`, {
      method: "DELETE",
    }).then(handleResponse),
};

// Boxes API
export const boxesApi = {
  getAll: () => fetch(`${API_URL}/boxes`).then(handleResponse),

  delete: (id: number) =>
    fetch(`${API_URL}/boxes/${id}`, {
      method: "DELETE",
    }).then(handleResponse),

  getStatistics: () =>
    fetch(`${API_URL}/boxes/statistics`).then(handleResponse),

  getCurrent: () => fetch(`${API_URL}/boxes/current`).then(handleResponse),
};

// Statistics API
export const statisticsApi = {
  get: () => fetch(`${API_URL}/statistics`).then(handleResponse),
};

// Reports API
export const reportsApi = {
  get: () => fetch(`${API_URL}/reports`).then(handleResponse),

  download: () =>
    fetch(`${API_URL}/reports/download`).then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.blob();
    }),
};
