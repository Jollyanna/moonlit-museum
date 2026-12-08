/*---------------------------------------------------------------------------------------
  paintings - FILTER BY GALLERY
  --------------------------------------------------------------------------------------- 
  * displays the gallery filter and its select input. when the gallery filter is selected, the 
  * select input becomes visible, allowing users to filter by gallery
  * 
  * sub-component for the <PaintingsFilter> component
  * 
  * the general structure of the main and sub-component(s) is as follows:          
  *   ...
  *   <PaintingsFilter>   
  *     <FilterByTitle>   
  *     <FilterByGallery> ---> you are here
  *     <FilterByArtist>
  *     <FilterByYear>
  *   </PaintingsFilter>
  *   ...
  * 
  * the component receives the following props:
  * - styling: function that returns a certain styling based on a given condition
  * - check:   function that checks if a given filter is the current active filter
  * - toggle:  function that toggles the selected filter
  * - filter:  function that sets the value of the current filter state
  * - data:    data (array of objects) for the galleries
  ---------------------------------------------------------------------------------------*/
const FilterByGallery = (props) => {
  return (
    <label id="GALLERY" className={props.styling(props.check("gallery"))}>
      <div className="w-full grid grid-cols-2 gap-2">
        <p className="text-xl">gallery</p>
        <p className="justify-self-end">{props.check("gallery") ? "-" : "✧"}</p>
      </div>

      <input type="checkbox" checked={props.check("gallery")} onChange={() => props.toggle("gallery")} />

      {props.check("gallery") &&
        <select className="bg-blue w-full p-2 text-base text-off-white rounded-lg " onChange={(e) => props.filter(e.target.value, null)}>
          <option value="0" className="text-grey">select a gallery</option>
          {props.data.map((gallery, index) => <option key={index + 1} value={gallery.galleryId}>{gallery.galleryName}</option>)}
        </select>
      }
    </label>
  );
}

export default FilterByGallery;