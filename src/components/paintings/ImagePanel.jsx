/*---------------------------------------------------------------------------------------
  paintings - IMAGE PANEL
  ---------------------------------------------------------------------------------------
  * displays the image and dominant colours of the selected painting; left panel of 
  * <PaintingDetails>
  *
  * sub-component for the <PaintingDetails> component
  * 
  * the general structure of the main and sub-component(s) is as follows:    
  *   ...
  *   <PaintingDetails>
  *     <ImagePanel>     ---> you are here
  *       <Colour>       sub-component of <ImagePanel>
  *     </ImagePanel>
  *     <InfoPanel>
  *   </PaintingDetails>
  *   ...
  *
  * the component receives the following props:
  * - data: data (object) for the selected painting
  ---------------------------------------------------------------------------------------*/

// <Colour>: displays square boxes of the selected painting's dominant colours
const Colour = (props) => {
  const colour = props.colour.web;
  const name = props.colour.name;
  return (
    <div className="w-8 h-8 rounded-sm" title={name} style={{backgroundColor: colour}}></div>
  );
}

// <ImagePanel>: displays the image of the selected painting
const ImagePanel = (props) => {
  const painting = props.data;
  const colours = painting.jsonAnnotations.dominantColors;
  const partialImageFile = (painting.imageFileName).toString();
  const max_chars = 6;
  const imageSize = "w_370";
  let imageFile = ""; // max 6 characters
  for (let i = 0; i < (max_chars - partialImageFile.length); i++) {
    imageFile += "0";
  }
  imageFile = imageFile + partialImageFile + ".jpg";

  const url = `https://res.cloudinary.com/funwebdev/image/upload/${imageSize}/art/paintings/square/${imageFile}`;

  return (
    <div className="flex flex-col gap-4 px-4">
      <div className="bg-dark-blue w-full self-center px-2 pt-2 rounded-lg rounded-b-none">
        <img src={url} alt={painting.title} className="bordered m-auto rounded-lg rounded-b-none"/>
      </div>

      <div className="bg-off-white w-full flex flex-row justify-evenly gap-2 py-1 rounded-lg rounded-t-none">
        {colours.map((colour, index) => <Colour key={index + 1} colour={colour} />)}
      </div>
    </div>
  );
}

export default ImagePanel;