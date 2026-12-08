/*---------------------------------------------------------------------------------------
  artists - ARTIST DETAILS
  ---------------------------------------------------------------------------------------
  * displays the details of the selected artist, which includes the artist's full name,
  * death and birth years, nationality, gender, description, and url. users can
  * add the selected artist to their favourites list
  *
  * sub-component for the [artists] view
  * 
  * the general structure of the main and sub-component(s) is as follows:
  *   <Artists>         
  *     <ViewHeader>
  *     <ArtistsList>   
  *     <ArtistDetails> ---> you are here
  *     <PaintingsList>
  *   </Artists>
  *
  * the component receives the following props:
  * - data: data (object) for the selected artist 
  ---------------------------------------------------------------------------------------*/
import { useFavourites } from "../context/FavouritesContext.js";

const ArtistDetails = (props) => {
  const artist = props.data;
  const imageFile = artist.artistId + ".jpg";
  const imageSize = "w_250";
  const url = `https://res.cloudinary.com/funwebdev/image/upload/${imageSize}/art/artists/${imageFile}`;
  const { faveArtists, addFaveItem } = useFavourites();
  const name = (artist.firstName ? artist.firstName : "") + " " + (artist.lastName ? artist.lastName : "");
  const wiki = artist.artistLink ? "Visit the wiki to learn more." : "wiki link n/a";

  return (
    <div className="bordered bg-blue/50 max-h-[500px] overflow-y-auto flex flex-col gap-2 p-2 rounded-xl text-base text-off-white">
      <div>
        <h1 className="font-medium text-2xl text-yellow">{artist.firstName} {artist.lastName}</h1>
        <p>{artist.yearOfBirth} - {artist.yearOfDeath}</p>
        <p>{artist.nationality}</p>
        <p>{artist.gender == "F" ? "Female": "Male"}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 pr-2 overflow-y-auto">
        <div>
          <img src={url} alt={artist.firstName + " " + artist.lastName} className="bg-dark-blue p-1 rounded-lg" />
        </div>
        <div className="flex flex-col gap-4">
          <p>{artist.details}</p>
          <button className="self-start"><a href={artist.artistLink}>{wiki}</a></button>
        </div>
      </div>

      <div className="self-center">
        <button className="bg-purple hover:bg-light-purple px-4 py-2 rounded-lg" onClick={() => addFaveItem(name, faveArtists)}>
          add
        </button>
      </div>

    </div>
  )
}

export default ArtistDetails;