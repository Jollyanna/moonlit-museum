/*---------------------------------------------------------------------------------------
  galleries - GALLERY LIST
  ---------------------------------------------------------------------------------------
  * displays the list of galleries
  *
  * sub-component for the [galleries] view
  *
  * the general structure of the main and sub-component(s) is as follows:
  *   <Galleries>        
  *     <ViewHeader>
  *     <GalleryList>    ---> you are here
  *     <GalleryDetails>
  *     <PaintingsList>
  *   </Galleries>
  *
  * the component receives the following props:
  * - data:     data (array of objects) for the galleries 
  * - selected: value of the selected gallery state
  * - setter:   setter for the selected gallery state 
  ---------------------------------------------------------------------------------------*/
const GalleryList = (props) => {
  const g = props.selected;
  const galleries = props.data;

  // selectedGallery(): sets the selected gallery (object) using the received setter prop
  const selectedGallery = (gallery) => {
    props.setter(gallery);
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
        { galleries.map(gallery =>  
          <li key={gallery.galleryId} className={selectedStyling(gallery == g)} onClick={() => selectedGallery(gallery)}> 
            {gallery.galleryName} 
          </li>
          ) 
        }
      </ul>
    </div>
  );
}

export default GalleryList;