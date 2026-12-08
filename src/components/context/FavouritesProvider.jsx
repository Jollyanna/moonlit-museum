/*---------------------------------------------------------------------------------------
  context - FAVOURITES PROVIDER
  --------------------------------------------------------------------------------------- 
  * component for providing data about the user's lists of favourite galleries, artists,
  * and paintings; provider portion of the overall favourites context provider
  * 
  * guided by: https://stackoverflow.com/questions/72222728/why-is-localstorage-getting-cleared-whenever-i-refresh-the-page
  ---------------------------------------------------------------------------------------*/
import { useState, useEffect } from "react";
import { toast } from "@heroui/react";
import { FavouritesContext } from "./FavouritesContext.js";

const FavouritesProvider = (props) => {
  const [faveGalleries, setFaveGalleries] = useState(() => {
    return JSON.parse(localStorage.getItem("faveGalleries")) || []
  });
  const [faveArtists, setFaveArtists] = useState(() => {
    return JSON.parse(localStorage.getItem("faveArtists")) || []
  });
  const [favePaintings, setFavePaintings] = useState(() => {
    return JSON.parse(localStorage.getItem("favePaintings")) || []
  });
  
  // FUNCTIONS
  // addFaveItem(): adds a given item (string) to a given favourites list (array; faveGalleries, faevArtists, or favePaintings)
  const addFaveItem = (item, faveList) => {
    let message;
    if (!faveList.find(f => item == f)) {
      const copy = [...faveList];
      copy.push(item);

      switch (faveList) {
        case faveGalleries:
          setFaveGalleries(copy);
          break;
        case faveArtists:
          setFaveArtists(copy);
          break;
        case favePaintings:
          setFavePaintings(copy);
          break;
      }
      message = <p><span className="text-yellow">{item}</span> has been added to favourites.</p>
    }
    else 
      message = <p><span className="text-yellow">{item}</span> has already been added to favourites.</p>
    toast(message, { indicator: null });
  }

  // deleteFaveItem(): deletes a given item (string) from a given favourites list (array; faveGalleries, faevArtists, or favePaintings)
  const deleteFaveItem = (item, faveList) => {
    const copy = faveList.filter(f => f != item);
    const message = <p><span className="text-yellow">{item}</span> has been deleted from favourites.</p>
    switch (faveList) {
      case faveGalleries:
        setFaveGalleries(copy);
        break;
      case faveArtists:
        setFaveArtists(copy);
        break;
      case favePaintings:
        setFavePaintings(copy);
        break;
    }
    toast(message, { indicator: null });
  }

  // clearFavourites(): clears all of the favourites lists
  const clearFavourites = () => {
    const message = <p>all favourites has been deleted.</p>
    setFaveGalleries([]);
    setFaveArtists([]);
    setFavePaintings([]);
    toast(message, { indicator: null });
  }

  // isFavouritesEmpty(): checks if all of the favourites lists are empty
  const isFavouritesEmpty = () => {
    return (faveArtists.length == 0 && faveGalleries.length == 0 && favePaintings.length == 0)
  }

  // USE EFFECTS
  // stores the favourite galleries list in localStorage at every faveGalleries changes
  useEffect( () => {
    localStorage.setItem("faveGalleries", JSON.stringify(faveGalleries));

  }, [faveGalleries]);

  // stores the favourite artists list in localStorage at every faveArtists changes
  useEffect( () => {
    localStorage.setItem("faveArtists", JSON.stringify(faveArtists));

  }, [faveArtists]);

  // stores the favourite paintings list in localStorage at every favePaintings changes
   useEffect( () => {
    localStorage.setItem("favePaintings", JSON.stringify(favePaintings));

  }, [favePaintings]);
  
  // MARKUP
  return (
    <FavouritesContext.Provider 
      value={{
        faveGalleries,
        faveArtists,
        favePaintings,

        addFaveItem,
        deleteFaveItem,
        clearFavourites,
        isFavouritesEmpty
      }}>
      {props.children}
    </FavouritesContext.Provider>
  );
}

export default FavouritesProvider;