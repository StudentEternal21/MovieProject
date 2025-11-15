
export const TMDB_CONFIG = {
  BASE_URL: 'https://api.themoviedb.org/3',
  API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
  headers: {
     accept: 'application/json',
     authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
  }
}

export const fetchMovies = async ({query }:{query: string}) => {
  const endpoint = query 
  ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}` 
  : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`
  const response = await fetch(endpoint, {
    method: 'GET',
    headers: TMDB_CONFIG.headers,
  });

  if(!response.ok) {
    //@ts-ignore
      throw new Error('Failed to fetch movies', response.statusText);
  }

  const data = await response.json();

  return data.results;
} 


// const url = 'https://api.themoviedb.org/3/authentication';
// const options = {
//   method: 'GET',
//   headers: {
//     accept: 'application/json',
//     Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxMTIyZmM0ODc2ODU5NTEyMGQ3ODMxZTU5YmMzZGE1NiIsIm5iZiI6MTc2MzIxNjM3My42NjUsInN1YiI6IjY5MTg4YmY1MGVhZmFjYzgzNjljNWQ5NSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.JqdfDZ0_qS_i8ogKKjOnnw0yMSZsiag70aVozwieUdE'
//   }
// };

// fetch(url, options)
//   .then(res => res.json())
//   .then(json => console.log(json))
//   .catch(err => console.error(err));