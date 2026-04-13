const API_URL =
  "https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/lieux-de-tournage-a-paris/records?limit=20";

export async function fetchData() {
  const response = await fetch(API_URL);
  const data = await response.json();
  return data;
}
