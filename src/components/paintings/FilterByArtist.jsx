/*---------------------------------------------------------------------------------------
  paintings - FILTER BY ARTIST
  --------------------------------------------------------------------------------------- 
  * displays the artist filter and its select input. when the artist filter is selected, the 
  * select input becomes visible, allowing users to filter by artist
  * 
  * sub-component for the <PaintingsFilter> component
  * 
  * the general structure of the main and sub-component(s) is as follows:          
  *   ...
  *   <PaintingsFilter>   
  *     <FilterByTitle>   
  *     <FilterByGallery> 
  *     <FilterByArtist>  ---> you are here
  *     <FilterByYear>
  *   </PaintingsFilter>
  *   ...
  * 
  * the component receives the following props:
  * - styling: function that returns a certain styling based on a given condition
  * - check:   function that checks if a given filter is the current active filter
  * - toggle:  function that toggles the selected filter
  * - filter:  function that sets the value of the current filter state
  * - data:    data (array of objects) for the artists
  ---------------------------------------------------------------------------------------*/
const FilterByArtist = (props) => {
  return (
    <label id="ARTIST" className={props.styling(props.check("artist"))}>
      <div className="w-full grid grid-cols-2 gap-2">
        <p className="text-xl">artist</p>
        <p className="justify-self-end">{props.check("artist") ? "-" : "✧"}</p>
      </div>

      <input type="checkbox" checked={props.check("artist")} onChange={() => props.toggle("artist")} />

      {props.check("artist") &&
        <div>
          <select className="bg-blue w-full p-2 text-base text-off-white rounded-lg" onChange={(e) => props.filter(e.target.value, null)}>
            <option value="0" className="text-grey">select an artist</option>
            {props.data.map((artist, index) => <option key={index + 1} value={artist.artistId}>{artist.firstName} {artist.lastName}</option>)}
          </select>
        </div>
      }
    </label>
  );
}
export default FilterByArtist;