export interface CatalogItem {
  id: string;
  title: string;
  price: number;
  description: string;
  image: string;
}

interface DummyProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  thumbnail: string;
}

interface DummyResponse {
  products: DummyProduct[];
}

/**
 * Fetches the products from the remote public mock API and maps them to standard CatalogItem format.
 * Throws an error on non-ok HTTP responses or network failures.
 */
export async function fetchCatalogItems(): Promise<CatalogItem[]> {
  try {
    const response = await fetch("https://dummyjson.com/products?limit=30");

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: DummyResponse = await response.json();

    if (!data || !Array.isArray(data.products)) {
      throw new Error("Invalid response format");
    }

    // Map remote response to strict CatalogItem interface
    return data.products.map((item) => ({
      id: String(item.id),
      title: item.title,
      price: item.price,
      description: item.description,
      image: item.thumbnail || "",
    }));
  } catch (error) {
    // Surface descriptive error messages for presentation layer retry mechanism
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("An unknown error occurred while fetching the catalog");
  }
}
