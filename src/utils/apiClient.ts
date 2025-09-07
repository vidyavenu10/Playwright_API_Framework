import { APIRequestContext, request, APIResponse } from '@playwright/test';

export class ApiClient {
  private context!: APIRequestContext;

  constructor(private baseUrl: string, private headers?: Record<string, string>) {}

  public getBaseUrl(): string {
    return this.baseUrl;
  }

  async init() {
    this.context = await request.newContext({
      baseURL: this.baseUrl,
      extraHTTPHeaders: this.headers,
    });
  }

  async get(path: string): Promise<APIResponse> {
    return this.context.get(path);
  }

  async post(path: string, data: any): Promise<APIResponse> {
    return this.context.post(path, { data });
  }

  async dispose() {
    await this.context.dispose();
  }
}
