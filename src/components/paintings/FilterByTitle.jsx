/*---------------------------------------------------------------------------------------
  paintings - FILTER BY TITLE
  --------------------------------------------------------------------------------------- 
  * displays the title filter and its text input. when the title filter is selected, the 
  * text input becomes visible, allowing users to filter by the painting's title
  * 
  * sub-component for the <PaintingsFilter> component
  * 
  * the general structure of the main and sub-component(s) is as follows:          
  *   ...
  *   <PaintingsFilter>   
  *     <FilterByTitle>   ---> you are here
  *     <FilterByGallery>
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
  ---------------------------------------------------------------------------------------*/
const FilterByTitle = (props) => {
  return (
    <label id="TITLE" className={props.styling(props.check("title"))}>
      <div className="w-full grid grid-cols-2 gap-2">
        <p className="text-xl">title</p>
        <p className="justify-self-end">{props.check("title") ? "-" : "✧"}</p>
      </div>

      <input type="checkbox" checked={props.check("title")} onChange={() => props.toggle("title")} />

      {props.check("title") &&
        <input type="text" placeholder="enter a painting title..." 
          className="bg-blue w-full p-2 text-base text-off-white placeholder:text-grey rounded-lg" 
          onChange={(e) => props.filter(e.target.value, null)} 
        />
      }
    </label>
  );
}

export default FilterByTitle;