import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import About from "./pages/About";
import Movie from "./pages/Movie";
import Contact, { contactData } from "./pages/Contact";
import Applayout from "./components/layout/Applayout";
import ErrorPage from "./pages/ErrorPage";
import GetAPIData from "./api/GetAPIData";
import MovieDetails from "./components/UI/MovieDetails";
import GetMovieDetails from "./api/GetMovieDetails";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Applayout />,
      // errorElement:<ErrorPage/>,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/about",
          element: <About />,
        },
        {
          path: "/movie",
          element: <Movie />,
          loader: GetAPIData,
        },
        {
          path: "/movie/:movieID",
          element: <MovieDetails />,
          loader: GetMovieDetails,
        },
        {
          path: "/contact",
          element: <Contact />,
          action: contactData,
        },
        {
          path: "*",
          element: <ErrorPage />,
        },
      ],
    },
  ]);

  // const router = createBrowserRouter(
  //   createRoutesFromElements(
  //     <Route>
  //       <Route path="/" element= {<Home/>}/>
  //       <Route path="/about" element= {<About/>}/>
  //       <Route path="/movie" element= {<Movie/>}/>
  //       <Route path="/contact" element= {<Contact/>}/>
  //     </Route>
  //   )
  // );
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
