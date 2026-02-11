import type { AxiosInstance } from "axios";
import { Endpoint } from "../constructors";

export default class IndustriesEndpoint extends Endpoint {
  static readonly endpoint = "/industries";

  constructor(axiosInstance: AxiosInstance) {
    super(IndustriesEndpoint.endpoint, axiosInstance);
  }

  getAll = () => {
    return this.get<IndustriesResponse>("");
  };
}

export interface IndustriesResponse {
  success: boolean;
  data: {
    id: string;
    name: string;
  }[];
}
