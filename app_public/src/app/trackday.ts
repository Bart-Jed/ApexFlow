export interface Trackday {
  _id: string;
  trackName: string;
  date: string;
  organiser?: string;
  price: number;
  spaces: number;
  address?: string;
  coords?: number[];
  image?: string;
}

export interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
}
