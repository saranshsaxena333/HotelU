export interface Hotel {
  id: number;
  name: string;
  price: string;
  thumbnail: string;
  rating: number;
  location: string;
  description: string;
  photos: string[];
}

export interface HotelListResponse {
  status: number;
  count: number;
  returned: number;
  message: string;
  data: Hotel[];
}

export interface HotelDetailResponse {
  status: number;
  message: string;
  data: Hotel;
}
