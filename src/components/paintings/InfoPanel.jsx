/*---------------------------------------------------------------------------------------
  paintings - INFO PANEL
  ---------------------------------------------------------------------------------------
  * displays the information of the selected painting; right panel of <PaintingDetails>
  *
  * sub-component for the <PaintingDetails> component
  * 
  * the general structure of the main and sub-component(s) is as follows:    
  *   ...
  *   <PaintingDetails>
  *     <ImagePanel>
  *     <InfoPanel>      ---> you are here
  *   </PaintingDetails>
  *   ...
  *
  * the component receives the following props:
  * - data: data (object) for the selected painting
  ---------------------------------------------------------------------------------------*/
import { Modal } from "@heroui/react";

const InfoPanel = (props) => {
  const painting = props.data;
  const medium = painting.medium ? painting.medium : "medium n/a";
  const dimensions = painting.width || painting.height ? `${painting.width} x ${painting.height}` : "dimensions n/a";
  const description = painting.description ? painting.description : "There is no description recorded for this painting.";
  const copyright = `This painting has the following copyright: ${painting.copyrightText ? painting.copyrightText : "n/a"}.`;
  const museum = painting.museumLink ? "visit the museum" : "museum link n/a";
  const wiki = painting.wikiLink ? "visit the wiki" : "wiki link n/a";

  return (
    <div className="flex flex-col gap-3.5 text-base text-off-white">
      <div>
        <Modal.Heading className="font-medium text-2xl text-yellow">{painting.title}</Modal.Heading>
        <div className="text-lg text-light-yellow">{painting.artists.firstName} {painting.artists.lastName}</div>
        <div>{painting.yearOfWork}</div>
        <div>{medium}, {dimensions}</div>
      </div>

      <div className="flex flex-col gap-2">
        <div>{description}</div>
        <div>{copyright}</div>
      </div>

      <div>
        <Modal.Heading className="text-lg text-light-yellow">gallery</Modal.Heading>
        <div>{painting.galleries.galleryName}</div>
        <div>{painting.galleries.galleryCity}, {painting.galleries.galleryCountry}</div>
      </div>

      <div className="flex flex-col">
        <Modal.Heading className="text-lg text-light-yellow">learn more</Modal.Heading>
        <button className={!painting.museumLink ? "self-start text-grey" : "self-start"}><a href={painting.museumLink}>{museum}</a></button>
        <button className={!painting.wikiLink ? "self-start text-grey" : "self-start"}><a href={painting.wikiLink}>{wiki}</a></button>
      </div>
    </div>
  );
}

export default InfoPanel;