import { Response } from "./types";

const baseUrl = "https://api.themoviedb.org/3/movie";

const popularUrl = "/popular?language=en-US&page=1";
const upcomingUrl = "/upcoming?language=en-US&page=1";

const token = process.env.token;

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${token}`,
  },
};

export const getPopularMovies = async (): Promise<Response> => {
  const respose = await fetch(`${baseUrl}${popularUrl}`, options);
  const data = await respose.json();

  return data;
};

export const getUpcomingMovies = async (): Promise<Response> => {
  const respose = await fetch(`${baseUrl}${upcomingUrl}`, options);
  const data = await respose.json();

  return data;
};
