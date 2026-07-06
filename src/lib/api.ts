import { Hotel, HotelDetailResponse, HotelListResponse } from "./types";

const API_BASE = "https://demohotelsapi.pythonanywhere.com";

export async function getHotels(): Promise<Hotel[]> {
  const res = await fetch(`${API_BASE}/hotels/`, {
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch hotels: ${res.status}`);
  }

  const json: HotelListResponse = await res.json();
  return json.data;
}

export async function getHotelById(id: string | number): Promise<Hotel | null> {
  const res = await fetch(`${API_BASE}/hotels/${id}/`, {
    next: { revalidate: 300 },
  });

  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`Failed to fetch hotel ${id}: ${res.status}`);
  }

  const json: HotelDetailResponse = await res.json();
  return json.data;
}
