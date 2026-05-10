export interface ApiErrorDetails {
  [key: string]: unknown;
}

export interface ApiError {
  status: number;
  message: string;
  details?: ApiErrorDetails;
}

export interface ApiSuccessResponse<TData> {
  data: TData;
  message?: string;
}
