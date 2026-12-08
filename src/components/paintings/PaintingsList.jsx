/*---------------------------------------------------------------------------------------
  paintings - PAINTINGS LIST
  ---------------------------------------------------------------------------------------
  * displays the list of paintings for the current view

  * sub-component for the <Galleries> and <Artists> components
  * 
  * the general structure of the main and sub-component(s) is as follows:    
  *   <Galleries> | <Artists>       
  *     ...    
  *     <PaintingsList>      ---> you are here
  *       <PaintingLongCard>
  *       ... etc ...
  *     </PaintingsList>
  *     ...
  *   </Galleries> | </Artists>
  *
  * the component receives the following props:
  * - title:   title (string) for the given paintings list
  * - data:    data (array of objects) for the selected gallery's/artist's paintings
  * - sort:    current sorter (string) applied on the paintings list
  * - sorters: available sorters (array) for the paintings lists
  ---------------------------------------------------------------------------------------*/
import PaintingLongCard from "./PaintingLongCard.jsx";

const PaintingsList = (props) => {
  const s = props.sort;
  const title = props.title;
  const paintings = props.data;
  const sorters = props.sorters;

  // selectedSorter(): sets the selected sorter (string) using the received setter prop
  const selectedSorter = (sortBy) => {
    props.setter(sortBy);
  }

  // selectedStyling(): returns different Tailwind styling based on the given condition (boolean)
  const selectedStyling = (condition) => {
    const defaultClass = "bg-purple hover:bg-light-purple px-4 py-2 rounded-lg";
    const activeClass = "bg-darkest-blue hover:bg-dark-blue border border-lightest-blue text-yellow px-4 py-2 rounded-lg";
    
    if (condition) return activeClass;
    else           return defaultClass;
  }

  return (
    <div className="bordered bg-blue/50 grow-1 shrink-1 basis-auto max-h-[500px] overflow-y-auto flex flex-col gap-2 p-2 text-base text-off-white">

      <div>
        <h1 className="font-medium text-2xl text-yellow">{title}</h1>
        <p className="text-lg text-light-yellow">{paintings.length} paintings</p>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-lg">sort by:</p>
        <div className="flex flex-row gap-8">
          {sorters.map((sorter, index) => <button key={index + 1} className={selectedStyling(sorter == s)} onClick={() => selectedSorter(sorter)}>
            {sorter}
          </button>)}
        </div>
      </div>

      <div className="flex flex-col gap-4 p-2">
        {paintings.map(painting => <PaintingLongCard key={painting.paintingID} data={painting} />)}
      </div>

    </div>
  );
}

export default PaintingsList;