import { useQuery } from "@tanstack/react-query";
import api from "..";

const useIndustries = () => {
  return useQuery({
    queryKey: ["api", "industries", "get"],
    queryFn: api.industries.getAll,
  });
};

export default useIndustries;
