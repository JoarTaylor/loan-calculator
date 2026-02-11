import type { AxiosInstance } from "axios";
import { ApiBase } from "../constructors";
import IndustriesEndpoint from "./industries.endpoint";
import LoansEndpoint from "./loans.endpoint";

export default class AppApi extends ApiBase {
  loans: LoansEndpoint;
  industries: IndustriesEndpoint;

  constructor(axiosInstance: AxiosInstance) {
    super(axiosInstance);
    this.loans = new LoansEndpoint(axiosInstance);
    this.industries = new IndustriesEndpoint(axiosInstance);
  }
}
