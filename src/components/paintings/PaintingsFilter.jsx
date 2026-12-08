/*---------------------------------------------------------------------------------------
  paintings - PAINTINGS FILTER
  --------------------------------------------------------------------------------------- 
  * displays the list of available filters that can be applied to the list of paintings, which
  * includes filtering by the painting's title, artist, gallery, and year of work
  * 
  * sub-component for the [paintings] view
  * 
  * guided by: https://blog.openreplay.com/how-to-customize-checkboxes-with-css/
  * 
  * the general structure of the main and sub-component(s) is as follows:
  *   <Paintings>          
  *     ...
  *     <PaintingsFilter>   ---> you are here
  *       <FilterByTitle>
  *       <FilterByGallery>
  *       <FilterByArtist>
  *       <FilterByYear>
  *     </PaintingsFilter>
  *     ...
  *   </Paintings>
  * 
  * the component receives the following props:
  * - galleries: fetched data (array of objects) for the galleries
  * - artists:   fetched data (array of objects) for the artists
  * - setter:    setter for the selected filter state 
  ---------------------------------------------------------------------------------------*/
import { useState } from "react";
import FilterByTitle from "./FilterByTitle.jsx";
import FilterByGallery from "./FilterByGallery.jsx";
import FilterByArtist from "./FilterByArtist.jsx";
import FilterByYear from "./FilterByYear.jsx";

const PaintingFilters = (props) => {
  const [currentFilter, setCurrentFilter] = useState({
    filter: null,
    value: null
  });
  const galleries = props.galleries;
  const artists = props.artists;
  const buttonClass = "bg-purple hover:bg-light-purple px-4 py-2 text-base rounded-lg";

  // toggleSelected(): toggles the selected filter
  const toggleSelected = (filter) => {
    if (filter == currentFilter.filter)
      setCurrentFilter({filter: null, value: null}); 
    else
      setCurrentFilter({filter: filter, value: null}); 
  }

  // filterValue(): sets the value of the current filter
  const filterValue = (input, yearRange) => {
    if (!yearRange)
      setCurrentFilter({filter: currentFilter.filter, value: input});
    else {
      switch (yearRange) {
        case "lesser":
          setCurrentFilter({filter: "yearLesser", value: input});
          break;
        default:
          setCurrentFilter({filter: "yearGreater", value: input});
      }
    }
  }

  // clearFilter(): clears the current filter
  const clearFilter = () => {
    setCurrentFilter({filter: null, value: null});

    return {filter: null, value: null};
  }

  // checkFilter(): checks if the given filter is the current active filter
  const checkFilter = (filter) => {
    return filter == currentFilter.filter;
  }
  
  // findValue(): finds the value of the current filter
  const findValue = () => {
    let input;
    switch (currentFilter.filter) {
      case "title":
        input = currentFilter.value;
        break;
      
      case "gallery":
        if (currentFilter.value != "0")
          input = galleries.find(g => g.galleryId == currentFilter.value).galleryName;
        else input = "n/a";
        break;
      
      case "artist":
        if (currentFilter.value != "0") {
          input = artists.find(a => a.artistId == currentFilter.value);
          input = `${input.firstName ? input.firstName : ""} ${input.lastName ? input.lastName : ""}`;
        }
        else input = "n/a";
        break;
      default:
        input = currentFilter.value;
    }

    return input;
  }
  
  // selectedStyling(): returns different styling/classes based on the given condition (boolean)
  const selectedStyling = (condition) => {
    const all = "checkbox flex flex-col gap-2";
    const defaultClass = "p-2 cursor-pointer hover:bg-light-blue rounded-xl text-lg text-off-white";
    const activeClass = "p-2 cursor-pointer bg-darkest-blue hover:bg-dark-blue rounded-xl border border-lightest-blue text-lg text-yellow";

    if (condition) return (all + " " + activeClass);
    else           return (all + " " + defaultClass);
  }
  
  // CONDITIONAL RENDERING
  const header = 
    <div id="HEADER" className="flex flex-col gap-2">
      <p>filter by:</p>
      {(currentFilter.filter && currentFilter.value) &&
      <div className="flex flex-row gap-2">
        <div className="bg-darkest-blue max-w-fit max-h-fit text-yellow px-4 py-2 rounded-lg">{currentFilter.filter.includes("year") ? "year" : currentFilter.filter}</div>
        
        <div className="self-center break-all">{ 
          checkFilter("yearLesser") ? "< " + findValue() :
          checkFilter("yearGreater") ? "> " + findValue() :
          findValue()}
        </div>
      </div>
      }
    </div>

  return (
    <div className="bordered lg:sticky lg:top-0 bg-blue/50 w-[75%] md:w-full max-h-min flex flex-col justify-self-center gap-4 md:p-2 text-lg text-off-white">

      {header}
      
      <div id="FILTERS" className="flex flex-col gap-2">
        <FilterByTitle 
          styling={selectedStyling}
          check={checkFilter}
          toggle={toggleSelected}
          filter={filterValue}
        />

        <FilterByGallery 
          styling={selectedStyling}
          check={checkFilter}
          toggle={toggleSelected}
          filter={filterValue}
          data={galleries}
        />

        <FilterByArtist 
          styling={selectedStyling}
          check={checkFilter}
          toggle={toggleSelected}
          filter={filterValue}
          data={artists}
        />

        <FilterByYear 
          styling={selectedStyling}
          check={checkFilter}
          toggle={toggleSelected}
          filter={filterValue}
          currentFilter={currentFilter}
        />
      </div>

      <div id="BUTTONS" className="flex flex-row gap-8 justify-center">
        <button className={buttonClass} onClick={() => props.setter(clearFilter())}>clear</button>
        <button className={buttonClass} onClick={() => props.setter(currentFilter)}>filter</button>
      </div>
      
    </div>   
  );
}

export default PaintingFilters;