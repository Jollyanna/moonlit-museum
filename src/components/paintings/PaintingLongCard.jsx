/*---------------------------------------------------------------------------------------
  paintings - PAINTING LONG CARD
  ---------------------------------------------------------------------------------------
  * displays an overview of a painting; version 1
  *
  * sub-component for the <PaintingsList> component
  * 
  * the general structure of the main and sub-component(s) is as follows:    
  *   ...    
  *   <PaintingsList>
  *     <PaintingLongCard>                    ---> you are here
  *       view: trigger for <PaintingDetails>  
  *     ... etc ...  
  *   </PaintingsList>
  *   ...
  *
  * the component receives the following props:
  * - data: data (object) for a painting
  ---------------------------------------------------------------------------------------*/
import { Button } from "@heroui/react";
import PaintingDetails from "../../modals/PaintingDetails.jsx";

const PaintingLongCard = (props) => {
  const painting = props.data;
  const partialImageFile = (painting.imageFileName).toString();
  const max_chars = 6;
  const imageSize = "w_250";
  let imageFile = ""; // max 6 characters

  for (let i = 0; i < (max_chars - partialImageFile.length); i++) {
    imageFile += "0";
  }
  imageFile += partialImageFile + ".jpg";

  const url = `https://res.cloudinary.com/funwebdev/image/upload/${imageSize}/art/paintings/square/${imageFile}`;

  return (
    <div className="bg-dark-blue grid grid-cols-[1fr_2fr] gap-4 p-4 items-center rounded-lg">
      <div>
        <img src={url} alt={painting.title} className="rounded-lg" />
      </div>

      <div className="flex flex-col gap-3 text-base text-off-white">
        <div className="flex flex-col gap-1">
          <h1 className="text-lg text-light-yellow">{painting.title}</h1>
          <p>{painting.artists.firstName} {painting.artists.lastName}</p>
          <p>{painting.yearOfWork}</p>
        </div>
        
        <PaintingDetails trigger={
          <Button className="self-start bg-purple hover:bg-light-purple px-4 py-2 rounded-lg p-0 font-normal text-base">
            view
          </Button>} 
          data={painting} />
      </div>
    </div>
  )
}

export default PaintingLongCard;