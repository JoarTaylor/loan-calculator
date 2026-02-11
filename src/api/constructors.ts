import { AxiosError, type AxiosInstance, type AxiosRequestConfig } from "axios";

export class Endpoint {
  constructor(
    protected readonly name: string,
    protected readonly axiosInstance: AxiosInstance
  ) {}

  protected get = async <Response>(
    url?: string,
    config?: AxiosRequestConfig
  ) => {
    const { data } = await this.axiosInstance.get<Response>(
      `${this.name}${url}`,
      config
    );
    if (typeof data === "string" && data.toLowerCase().includes("network"))
      throw new Error(data);

    return data;
  };

  protected post = async <Response>(
    url?: string,
    data?: Record<string, NonNullable<unknown>>,
    config?: AxiosRequestConfig
  ) => {
    try {
      const { data: responseData } = await this.axiosInstance.post<Response>(
        `${this.name}${url}`,
        data,
        config
      );

      return responseData;
    } catch (error) {
      if (error instanceof AxiosError && error.response?.data) {
        throw error.response.data;
      }

      throw error;
    }
  };

  protected delete = <Response>(url?: string, config?: AxiosRequestConfig) => {
    return this.axiosInstance.delete<Response>(`${this.name}${url}`, config);
  };

  protected put = <Response>(
    url?: string,
    data?: Record<string, NonNullable<unknown>>,
    config?: AxiosRequestConfig
  ) => {
    return this.axiosInstance.put<Response>(`${this.name}${url}`, data, config);
  };

  protected patch = <Response>(
    url?: string,
    data?: Record<string, unknown> | FormData,
    config?: AxiosRequestConfig
  ) => {
    return this.axiosInstance.patch<Response>(
      `${this.name}${url}`,
      data,
      config
    );
  };
}

export class ApiBase {
  constructor(protected readonly axiosInstance: AxiosInstance) {}
}
