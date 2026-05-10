import type { ApiError } from "@/types/api";

export interface FeatureApiResponse<TData> {
  data: TData;
  message?: string;
}

export interface FeatureApiListResponse<TData> {
  items: TData[];
  message?: string;
}

export type FeatureApiResult<TData> =
  | {
      ok: true;
      value: TData;
    }
  | {
      ok: false;
      error: ApiError;
    };
