const GetMovieDetails = async ({ params }) => {
  console.log("params", params);

  const id = params.movieID;
  try {
    const response = await fetch(
      `https://www.omdbapi.com/?i=${id}&apiKey=${import.meta.env.VITE_API_KEY}`
    );
    const data = response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

export default GetMovieDetails;
