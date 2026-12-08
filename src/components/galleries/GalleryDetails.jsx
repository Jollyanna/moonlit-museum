/*---------------------------------------------------------------------------------------
  galleries - GALLERY DETAILS
  ---------------------------------------------------------------------------------------
  * displays the details of the selected gallery, which includes the gallery's name, 
  * native name, url, address, city, country, and map. users can add the selected gallery 
  * to their favourites list
  *
  * sub-component for the [galleries] view
  * 
  * the general structure of the main and sub-component(s) is as follows:
  *   <Galleries>        
  *     ...    
  *     <GalleryDetails> ---> you are here
  *       <GalleryMap>
  *     </GalleryDetails>
  *     ...
  *   </Galleries>
  *
  * the component receives the following props:
  * - data: data (object) for the selected gallery 
  ---------------------------------------------------------------------------------------*/
import "leaflet/dist/leaflet.css";
import GalleryMap from "./GalleryMap.jsx";
import { useFavourites } from "../context/FavouritesContext.js";

const GalleryDetails = (props) => {
  const gallery = props.data;
  const latitude = gallery.latitude;
  const longitude = gallery.longitude;
  const position = [latitude, longitude];
  const { faveGalleries, addFaveItem } = useFavourites();

  return (
    <div className="bordered bg-blue/50 max-h-[500px] overflow-y-auto flex flex-col gap-2 p-2 rounded-xl text-base text-off-white">
      <div>
        <h1 className="font-medium text-2xl text-yellow">{gallery.galleryName}</h1>
        <p className="text-lg text-light-yellow">{gallery.galleryNativeName}</p>
        <a href={gallery.galleryWebSite}>{gallery.galleryWebSite}</a>
      </div>

      <div>
        <p>{gallery.galleryAddress}</p>
        <p>{gallery.galleryCity}, {gallery.galleryCountry}</p>
      </div>
      
      <div className="w-full h-full place-items-center">
        <GalleryMap 
          coordinates={position}
          address={gallery.galleryAddress}
        />
      </div>
      
      <div className="self-center">
        <button className="bg-purple hover:bg-light-purple px-4 py-2 rounded-lg" onClick={() => addFaveItem(gallery.galleryName, faveGalleries)}>
          add
        </button>
      </div>
    </div>
  );
}

export default GalleryDetails;