/*---------------------------------------------------------------------------------------
  modals - FAVOURITES
  --------------------------------------------------------------------------------------- 
  * displays the lists of favourited galleries, artists, and paintings. users can delete
  * individual or all items.
  * 
  * main component for the [favourites] modal; opened with "favourites" button in the 
  * <Header> component
  * 
  * the general structure of the main and sub-component(s) is as follows:
  *   <Favourites>        ---> you are here
  *     <FavouriteList>   sub-component of <Favourites>; ARTISTS LIST
  *       <FavouriteItem> sub-component of <Favourites>
  *       ... etc ...
  *     </FavouriteList>
  * 
  *     <FavouriteList>   sub-component of <Favourites>; PAINTINGS LIST
  *       <FavouriteItem> sub-component of <Favourites>
  *       ... etc ...
  *     </FavouriteList>
  * 
  *     <FavouriteList>   sub-component of <Favourites>; GALLERIES LIST
  *       <FavouriteItem> sub-component of <Favourites>
  *       ... etc ...
  *     </FavouriteList>
  *   </Favourites>
  * 
  * the component receives the following props:
  * - trigger: Button (heroUI) to trigger/open the modal
  ---------------------------------------------------------------------------------------*/
import { Button, Modal } from "@heroui/react";
import { useFavourites } from "../components/context/FavouritesContext.js";

const buttonClass = "bg-purple hover:bg-light-purple px-4 py-2 rounded-lg p-0 font-normal text-base";

// <FavouriteList>: displays a given favourites list
const FavouriteList = (props) => {
  const title = props.title;   // "galleries", "artists", or "paintings" (string)
  const faveList = props.data; // faveGalleries, faveArtists, or favePaintings (array of strings)

  return (
    <div className="bordered h-[400px] lg:h-full overflow-y-auto flex flex-col gap-2 p-2 text-base text-off-white">
      <div className="border-dashed border-light-yellow border-b-1 pb-2">
        <Modal.Heading className="font-medium text-center text-xl text-yellow">{title}</Modal.Heading>
        { faveList.length > 0 && <p className="text-center text-base text-grey">{faveList.length} {title}</p> }
      </div>

      <ul>
        { faveList.length == 0 && <li className="text-center text-grey">browse through the museum's archives and curate your catalog of favourite {title}.</li>}
        { faveList.length > 0 &&
          faveList.map((item, index) => <FavouriteItem key={index + 1} data={faveList} name={item} />) 
        }
      </ul>
    </div>
  );
}

// <FavouriteList>: displays an individual list item and a button to delete the item
const FavouriteItem = (props) => {
  const name = props.name;     // gallery name, artist full name, or painting title (string)
  const faveList = props.data; // faveGalleries, faveArtists, or favePaintings (array of strings)
  const { deleteFaveItem } = useFavourites();

  return (
    <li className="grid grid-cols-[auto_1fr] gap-8 p-2 cursor-pointer hover:bg-light-blue rounded-xl text-off-white">
      <div className="self-center">{name}</div>
      <button className={buttonClass + " max-w-fit max-h-fit justify-self-end self-center"} onClick={() => deleteFaveItem(name, faveList)}>delete</button>
    </li>
  );
}

// <Favourites>: displays all the favourites list; users can browse or delete single/all item(s)
const Favourites = (props) => {
  const trigger = props.trigger;
  const { faveGalleries, faveArtists, favePaintings, clearFavourites } = useFavourites();
  
  return (
    <Modal>
      {trigger}
      <Modal.Backdrop>
        <Modal.Container size="cover" scroll="inside" className="h-[90%]">
          <Modal.Dialog className="w-5/6">
            <Modal.CloseTrigger />

            <Modal.Header className="text-center gap-0">
              <Modal.Heading className="font-medium text-center text-2xl text-yellow">favourites</Modal.Heading>
              <p className="text-lg text-light-yellow">
                welcome to your personal archives of favourite galleries, artists, and paintings.
              </p>
            </Modal.Header>

            <Modal.Body>
              <div className="lg:h-full grid grid-rows-3 lg:grid-rows-none lg:grid-cols-3 gap-8 lg:gap-4 px-2 justify-center">
                <FavouriteList title={"artists"} data={faveArtists} />

                <FavouriteList title={"paintings"} data={favePaintings} />

                <FavouriteList title={"galleries"} data={faveGalleries} />
              </div>
            </Modal.Body>

            <Modal.Footer>
              <Button className={buttonClass} onPress={() => clearFavourites()}>
                empty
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

export default Favourites;