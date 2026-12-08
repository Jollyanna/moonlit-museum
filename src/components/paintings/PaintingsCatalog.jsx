/*---------------------------------------------------------------------------------------
  paintings - PAINTINGS CATALOG
  ---------------------------------------------------------------------------------------
  * displays the list of paintings based on the current sorters and filters applied. displays 
  * all paintings, sorted by year, by default
  * 
  * sub-component for the [paintings] view
  * 
  * guided by: https://stackoverflow.com/questions/42761068/paginate-javascript-array
  * 
  * the general structure of the main and sub-component(s) is as follows:
  *   <Paintings>          
  *     ...
  *     <PaintingsCatalog>      ---> you are here
  *       <PaintingCard>  
  *       ... etc ...
  *       <PaintingsPagination>
  *     </PaintingsCatalog>
  *     ...
  *   </Paintings>
  * 
  * the component receives the following props:
  * - data:   filtered/all data (array of objects) for the paintings
  * - sort:   value for the selected sorter state
  * - setter: setter for the selected sorter state 
  ---------------------------------------------------------------------------------------*/
import { useState, useEffect } from "react";
import PaintingCard from "./PaintingCard.jsx";
import PaintingsPagination from "./PaintingsPagination.jsx";

const PaintingsCatalog = (props) => {
  const [paginatedPaintings, setPaginatedPaintings] = useState([]);
  const [page, setPage] = useState(0);
  const s = props.sort;
  const paintings = props.data;
  const pageSize = Math.min(12, paintings.length);
  const totalPages = Math.ceil(paintings.length / pageSize);
  
  // FUNCTIONS
  // selectedSorter(): sets the selected sorter (string) using the received setter prop
  const selectedSorter = (sortBy) => {
    props.setter(sortBy);
  }

  // selectedStyling(): returns different styling/classes based on the given condition (boolean)
  const selectedStyling = (condition) => {
    const defaultClass = "bg-purple hover:bg-light-purple px-4 py-2 rounded-lg";
    const activeClass = "bg-darkest-blue hover:bg-dark-blue border border-lightest-blue text-yellow px-4 py-2 rounded-lg";
    
    if (condition) return activeClass;
    else           return defaultClass;
  }

  // paginate(): paginates the given array (objects); divides the array and returns a subset of size determined by the given page size (integer) for the corresponding page number (integer)
  const paginate = (array, pageSize, pageNumber) => {
    const arr = [...array];
    
    if (arr.length > pageSize) {
      const slice = arr.slice((pageNumber - 1) * pageSize, pageNumber * pageSize);
      return slice;
    }
    else {
      return arr;
    }
  }
  
  // USE EFFECTS
  // displays the first page of the paintings array
  useEffect(() => {
    if (paintings.length > 0) {
      setPage(1);
      setPaginatedPaintings(paginate(paintings, pageSize, page));
    }

  }, [paintings]);

  // displays the corresponding page at every page changes
  useEffect(() => {
    if (paintings.length > 0)
      setPaginatedPaintings(paginate(paintings, pageSize, page));

  }, [page]);

  return (
    <div className="bordered bg-blue/50 grid grid-rows-[auto_1fr_auto] gap-4 md:p-2 text-base text-off-white">
      <div className="flex flex-col gap-2">
        <p className="text-lg">sort by:</p>
        <div className="flex flex-col w-[75%] md:w-auto md:flex-row self-center md:self-auto gap-8">
          {["title", "artist", "year", "gallery"].map((sorter, index) => <button key={index + 1} className={selectedStyling(sorter == s)} onClick={() => selectedSorter(sorter)}>
            {sorter}
          </button>)}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-4 lg:gap-x-12 gap-y-8">
        {paginatedPaintings.map((painting, index) => <PaintingCard key={index + 1} data={painting} />)}
      </div>
            
      <div className="w-full max-w-full overflow-x-auto justify-self-center">
        {totalPages > 1 && 
        <PaintingsPagination 
          page={page}
          setter={setPage}
          total={totalPages}
        />
        }
      </div>
    </div>
  );
}

export default PaintingsCatalog;