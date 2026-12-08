/*---------------------------------------------------------------------------------------
  paintings - FILTER BY YEAR
  --------------------------------------------------------------------------------------- 
  * displays the year filter and its text inputs. when the year filter is selected, the 
  * text inputs becomes visible, allowing users to filter by year (less than OR greater than)
  * 
  * sub-component for the <PaintingsFilter> component
  * 
  * the general structure of the main and sub-component(s) is as follows:          
  *   ...
  *   <PaintingsFilter>   
  *     <FilterByTitle>   
  *     <FilterByGallery> 
  *     <FilterByArtist>
  *     <FilterByYear>    ---> you are here
  *   </PaintingsFilter>
  *   ...
  * 
  * the component receives the following props:
  * - styling:       function that returns a certain styling based on a given condition
  * - check:         function that checks if a given filter is the current active filter
  * - toggle:        function that toggles the selected filter
  * - filter:        function that sets the value of the current filter state
  * - currentFilter: value of the current filter state
  ---------------------------------------------------------------------------------------*/
const FilterByYear = (props) => {
  return (
    <label id="YEAR" className={props.styling((props.check("year") || props.check("yearLesser") || props.check("yearGreater")))}>
      <div className="w-full grid grid-cols-2 gap-2">
        <p className="text-xl">year</p>
        <p className="justify-self-end">{(props.check("year") || props.check("yearLesser") || props.check("yearGreater")) ? "-" : "✧"}</p>
      </div>

      <input
        type="checkbox"
        checked={(props.check("year") || props.check("yearLesser") || props.check("yearGreater"))}
        onChange={() => props.toggle("year")} />

      {props.currentFilter.filter && (props.currentFilter.filter).includes("year") &&
        <div className="grid grid-rows-2 gap-4 text-base text-off-white">

          <div className="grid grid-cols-[1fr_2fr] gap-4">
            <label>lesser</label>
            <input type="number" placeholder="yyyy"
              min="0" max="9999"
              disabled={props.check("yearGreater") && props.currentFilter.value != ""}
              className="bg-blue w-full p-1 placeholder:text-grey rounded-lg" onChange={(e) => props.filter(e.target.value, "lesser")}></input>
          </div>

          <div className="grid grid-cols-[1fr_2fr] gap-4">
            <label>greater</label>
            <input type="number" placeholder="yyyy"
              min="0" max="9999"
              disabled={props.check("yearLesser") && props.currentFilter.value != ""}
              className="bg-blue w-full p-1 placeholder:text-grey rounded-lg" onChange={(e) => props.filter(e.target.value, "greater")}></input>
          </div>

        </div>
      }
    </label>
  );
}

export default FilterByYear;