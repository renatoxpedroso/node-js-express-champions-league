import { HttpResponse } from "../models/http-response-model";

export const ok = async <T>(body: T): Promise<HttpResponse<T>> => ({
  status: 200,
  body,
});

export const noContent = async (): Promise<HttpResponse<null>> => ({
  status: 204,
  body: null,
});

export const badRequest = async (
  message: string
): Promise<HttpResponse<{ message: string }>> => ({
  status: 400,
  body: { message },
});
