import { EventResponse } from "@/types";
import { useQuery } from "@tanstack/react-query";
import axios, { AxiosPromise } from "axios";

const API_URL = "https://backend-xvd8.onrender.com";

const fetchData = async (): AxiosPromise<EventResponse> => {
  const response = await axios.get<EventResponse>(API_URL + "/events");
  return response;
};

export function useEventData() {
  const query = useQuery({
    queryKey: ["events-data"],
    queryFn: fetchData
  });

  return {
    ...query,
    data: query.data?.data
  };
}
