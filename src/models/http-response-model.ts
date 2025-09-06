interface HttpResponse<T> {
  status: number;
  body: T;
}

export { HttpResponse };
