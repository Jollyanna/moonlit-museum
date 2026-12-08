/*---------------------------------------------------------------------------------------
  paintings - PAINTING CARD
  ---------------------------------------------------------------------------------------  * 
  * displays an overview of a painting; version 2
  * 
  * sub-component for the <PaintingsCatalog> component
  * 
  * the general structure of the main and sub-component(s) is as follows:
  *    ...
  *    <PaintingsCatalog> 
  *     <PaintingCard>                        ---> you are here
  *       view: trigger for <PaintingDetails>
  *     ... etc ... 
  *     <PaintingsPagination> 
  *    </PaintingsCatalog>
  *    ...
  * 
  * the component receives the following props:
  * - data: data (object) for a painting
  ---------------------------------------------------------------------------------------*/
import { Button } from "@heroui/react";
import PaintingDetails from "../../modals/PaintingDetails.jsx";

const PaintingCard = (props) => {
  const painting = props.data;
  const medium = painting.medium ? painting.medium : "medium n/a";
  const dimensions = painting.width || painting.height ? `${painting.width} x ${painting.height}` : "dimensions n/a";
  
  const partialImageFile = (painting.imageFileName).toString();
  const max_chars = 6;
  const imageSize = "w_300";
  let imageFile = ""; // max 6 characters

  for (let i = 0; i < (max_chars - partialImageFile.length); i++) {
    imageFile += "0";
  }
  imageFile += partialImageFile + ".jpg";

  const url = `https://res.cloudinary.com/funwebdev/image/upload/${imageSize}/art/paintings/square/${imageFile}`;

  return (
    <div className="bg-dark-blue grid grid-rows-[auto_1fr] gap-2 p-3 text-base text-off-white rounded-xl">
      <div>
        <img src={url} alt={painting.title} className="m-auto rounded-xl rounded-b-none" />
      </div>
      
      <div className="grid grid-rows-[auto_1fr_auto] gap-2">
        <div>
          <div className="grid grid-cols-[3fr_1fr]">
            <h1 className="text-lg text-light-yellow">{painting.title}</h1>
            <p className="justify-self-end justify-center">{painting.yearOfWork}</p>
          </div>

          <p>{painting.artists.firstName} {painting.artists.lastName}</p>
        </div>
        
        <div>
          <p>{medium}, {dimensions}</p>
          <p>{painting.galleries.galleryName}</p>
        </div>
        
        <PaintingDetails trigger={
          <Button className="self-end bg-purple hover:bg-light-purple px-4 py-2 rounded-lg p-0 font-normal text-base">
            view
          </Button>} 
          data={painting}/>
      </div>
    </div>
  );
}

export default PaintingCard;