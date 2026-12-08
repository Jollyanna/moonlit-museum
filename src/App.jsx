/*---------------------------------------------------------------------------------------
  COMP 4513 - Assignment 2 (Alternate 2)
  Single-Page App in React

  Juliana Tafalla
/*---------------------------------------------------------------------------------------
  APP
  --------------------------------------------------------------------------------------- 
  * main component that displays the implemented views and modals, handles routing,
  * and handles some data management
  * 
  * the general structure of the main and sub-component(s) is as follows:
  *   <main>                  ---> you are here
  *     <Toast.Provider>
  *     <FavouritesProvider>
    *     <Header>
    *     <Routes>
  *     </FavouritesProvider>
  *     <Footer>
  *   </main>
  * 
  * miscellaneous note(s):
  * - data for galleries and artists are fetched here since they're used in 
  *   multiple components
  ---------------------------------------------------------------------------------------*/
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom"; 
import { Toast } from "@heroui/react";
import "./App.css"
import Header from "./components/misc/Header.jsx";
import Footer from "./components/misc/Footer.jsx";
import Galleries from "./views/Galleries.jsx";
import Artists from "./views/Artists.jsx";
import Paintings from "./views/Paintings.jsx";
import FavouritesProvider from "./components/context/FavouritesProvider.jsx";

function App() {
  const [galleries, setGalleries] = useState([]);
  const [artists, setArtists] = useState([]);

  // FUNCTIONS
  // fetchFromAPI(): fetches JSON data with the given endpoint from the art API
  const fetchFromAPI = async (endpoint) => {
    const domain = "https://comp4513-assignment-1-60wg.onrender.com/api/";
    try {
      const resp = await fetch(domain + endpoint);
      if (!resp.ok) {
        const message = `uh oh, an error occured: ${resp.status}`
        throw new Error(message);
      }  
      const data = await resp.json();
      return data;
    } 
    catch (err) {
      console.error(err.message);
    }
  }

  // fetchGalleries(): fetches data for galleries from the browser (localStorage) or the API
  const fetchGalleries = async () => {
    const endpoint = "galleries";
    const browserGalleries = JSON.parse(localStorage.getItem(endpoint));

    if (browserGalleries)
      setGalleries(browserGalleries);
    else {
      const data = await fetchFromAPI(endpoint);
      const sortedGalleries = data.sort((a, b) => { if (a.galleryName < b.galleryName) return -1 });

      localStorage.setItem(endpoint, JSON.stringify(sortedGalleries));
      setGalleries(sortedGalleries);
    }
  }

  // fetchArtists(): fetches data for artists from the browser (localStorage) or the API
  const fetchArtists = async () => {
    const endpoint = "artists";
    const browserArtists = JSON.parse(localStorage.getItem(endpoint));

    if (browserArtists)
      setArtists(browserArtists);
    else {
      const data = await fetchFromAPI(endpoint);
      const sortedArtists = data.sort((a, b) => { if (a.lastName < b.lastName) return -1 });

      localStorage.setItem(endpoint, JSON.stringify(sortedArtists));
      setArtists(sortedArtists);
    }
  }

  // USE EFFECTS
  // fetches and stores all the necessary data at the first load
  useEffect( () => {
    fetchGalleries();
    fetchArtists();
    
  }, []);
  
  // MARKUP
  return (
    <main>
      <Toast.Provider placement="top" />
      <FavouritesProvider>

        <Header />

        <Routes>
          <Route path="/"          element={<Galleries fetch={fetchFromAPI} data={galleries} />} />
          <Route path="/galleries" element={<Galleries fetch={fetchFromAPI} data={galleries} />} />
          <Route path="/artists"   element={<Artists   fetch={fetchFromAPI} data={artists}  />} />
          <Route path="/paintings" element={<Paintings fetch={fetchFromAPI} galleries={galleries} artists={artists} />} />
        </Routes>

      </FavouritesProvider>

      <Footer />
    </main>
  );
}

export default App;
