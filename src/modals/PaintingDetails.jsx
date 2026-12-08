/*---------------------------------------------------------------------------------------
  modals - PAINTING DETAILS
  --------------------------------------------------------------------------------------- 
  * displays the details of the selected painting, which includes the painting's image, 
  * dominant colours, title, artist full name, year of work, medium, dimensions (width x height), 
  * description, copyright text, gallery name, city and country, and museum and wiki links. 
  * users can add the selected painting to their favourites list
  * 
  * main component for the [painting details] modal; opened with "view" buttons in
  * [galleries], [artists], and [paintings] views
  * 
  * the general structure of the main and sub-component(s) is as follows:
  *   <PaintingDetails>  ---> you are here
  *     <ImagePanel>
  *     <InfoPanel>
  *   </PaintingDetails>
  * 
  * the component receives the following props:
  * - trigger: Button (heroUI) to trigger/open the modal
  * - data:    data (object) for the selected painting
  ---------------------------------------------------------------------------------------*/
import { Button, Modal } from "@heroui/react";
import ImagePanel from "../components/paintings/ImagePanel.jsx";
import InfoPanel from "../components/paintings/InfoPanel.jsx";
import { useFavourites } from "../components/context/FavouritesContext.js";

const PaintingDetails = (props) => {
  const trigger = props.trigger;
  const painting = props.data;
  const { favePaintings, addFaveItem } = useFavourites();
  const buttonClass = "bg-purple hover:bg-light-purple px-4 py-2 rounded-lg p-0 font-normal text-base";

  return (
    <Modal>
      {trigger}
      <Modal.Backdrop>
        <Modal.Container size="cover" scroll="inside" className="h-[90%]">
          <Modal.Dialog className="w-5/6 lg:w-2/3">
          <Modal.CloseTrigger/>

            <Modal.Body>
              <div className="grid grid-rows-[auto_auto] lg:grid-rows-none lg:grid-cols-2 gap-2">

                <ImagePanel data={painting} />

                <InfoPanel data={painting} />

              </div>
            </Modal.Body>

            <Modal.Footer>
              <Button className={buttonClass} onPress={() => addFaveItem(painting.title, favePaintings)}>
                add
              </Button>
              <Button className={buttonClass} slot="close">
                close
              </Button>
            </Modal.Footer>

          </Modal.Dialog>

        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );

}

export default PaintingDetails;