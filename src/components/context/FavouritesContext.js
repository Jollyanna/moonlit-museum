/*---------------------------------------------------------------------------------------
  context - FAVOURITES CONTEXT
  ---------------------------------------------------------------------------------------  
  * component for providing data about the user's lists of favourite galleries, artists,
  * and paintings; context portion of the overall favourites context provider
  * 
  * guided by: https://dev.to/ttibbs/fixing-vite-hmr-issues-in-react-by-splitting-your-auth-context-56mo
  ---------------------------------------------------------------------------------------*/
import { useContext, createContext } from "react";

export const FavouritesContext = createContext();

// useFavourites(): custom hook for the FavouritesContext 
export const useFavourites = () => {
  const context = useContext(FavouritesContext);

  if (!context)
    throw new Error("uh oh, an error occured!");

  return context;
} 