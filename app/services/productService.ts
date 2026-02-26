import { Product, ProductResponse } from "../types/product";

const API_URL = "https://dummyjson.com/products"

export async function FetchProducts(): Promise<ProductResponse | null> {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error('Gagal mengambil produk');
    }
    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}

export async function FetchProductsPagination(search: string, skip: number, limit: number): Promise<ProductResponse | null> {
  try {
    if (search) {
      const response = await fetch(`${API_URL}/search?q=${search}&limit=${limit}&skip=${skip}`);
      if (!response.ok) {
        if (response.status === 404) return null;
        throw new Error('Gagal mengambil produk');
      }
      return await response.json();
    } else {
      const response = await fetch(`${API_URL}?limit=${limit}&skip=${skip}`);
      if (!response.ok) {
        if (response.status === 404) return null;
        throw new Error('Gagal mengambil produk');
      }
      return await response.json();
    }
  } catch (error) {
    console.error(error);
    return null;
  }
}

export async function FetchProductById(id: number): Promise<Product | null> {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error('Gagal mengambil detail produk');
    }
    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}


