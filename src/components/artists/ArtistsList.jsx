/*---------------------------------------------------------------------------------------
  artists - ARTISTS LIST
  ---------------------------------------------------------------------------------------  * 
  * displays the list of artists
  * 
  * sub-component for the [artists] view
  * 
  * the general structure of the main and sub-component(s) is as follows:
  *   <Artists>         
  *     <ViewHeader>
  *     <ArtistsList>   ---> you are here
  *     <ArtistDetails>
  *     <PaintingsList>
  *   </Artists>
  * 
  * the component receives the following props:
  * - data:     data (array of objects) for the artists 
  * - selected: value of the selected artist state
  * - setter:   setter for the selected artist state 
  ---------------------------------------------------------------------------------------*/
const ArtistsList = (props) => {
  const a = props.selected;
  const artists = props.data;

  // selectedArtist(): sets the selected artist (object) using the received setter prop
  const selectedArtist = (artist) => {
    props.setter(artist);
  }

  // selectedStyling(): returns different styling/classes based on the given condition (boolean)
  const selectedStyling = (condition) => {
    const defaultClass = "px-4 py-2 cursor-pointer hover:bg-light-blue rounded-xl text-lg text-off-white";
    const activeClass = "px-4 py-2 cursor-pointer bg-darkest-blue hover:bg-dark-blue rounded-xl border border-lightest-blue text-lg text-yellow";

    if (condition) return activeClass;
    else           return defaultClass;
  }

  return (
    <div className="bordered bg-blue/50 justify-self-center max-h-[500px] pr-2 overflow-y-auto rounded-xl border border-lightest-blue">
      <ul>
        { artists.map(artist => 
          <li key={artist.artistId} className={selectedStyling(artist == a)} onClick={() => selectedArtist(artist)}> 
            {artist.lastName} {artist.firstName} 
          </li>) 
        }
      </ul>
    </div>
  );
}

export default ArtistsList;