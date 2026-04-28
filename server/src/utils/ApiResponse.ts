export class ApiResponse<T = unknown> {
  public success: boolean;
  public statusCode: number;
  public message: string;
  public data?: T;
  public errors?: string[];
  public pagination?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };

  constructor(
    statusCode: number,
    message: string,
    data?: T,
    pagination?: ApiResponse['pagination'],
  ) {
    this.success = statusCode < 400;
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
    this.pagination = pagination;
  }

  static success<T>(message: string, data?: T, pagination?: ApiResponse['pagination']) {
    return new ApiResponse(200, message, data, pagination);
  }

  static created<T>(message: string, data?: T) {
    return new ApiResponse(201, message, data);
  }

  static error(statusCode: number, message: string, errors?: string[]) {
    const res = new ApiResponse(statusCode, message);
    res.success = false;
    res.errors = errors;
    return res;
  }
}
