/*---------------------------------------------------------------------------------------
  views - GALLERIES
  --------------------------------------------------------------------------------------- 
  * displays the list of galleries, gallery details, and gallery paintings and handles the 
  * majority of data management (fetching, sorting)
  * 
  * main component for the [galleries] view
  * 
  * the general structure of the main and sub-component(s) is as follows:
  *   <Galleries>        ---> you are here
  *     <ViewHeader>
  *     <GalleryList>
  *     <GalleryDetails>
  *     <PaintingsList>
  *   </Galleries>
  * 
  * the component receives the following props:
  * - fetch: function for fetching data from the API
  * - data:  fetched data (array of objects) for the galleries  
  ---------------------------------------------------------------------------------------*/
import { useState, useEffect } from "react";
import ViewHeader from "../components/misc/ViewHeader.jsx";
import GalleryList from "../components/galleries/GalleryList.jsx";
import GalleryDetails from "../components/galleries/GalleryDetails.jsx";
import PaintingsList from "../components/paintings/PaintingsList.jsx";
// guided by: https://www.maazzindani.com/fix/vite-build-images-missing-from-dist/
import logo from "/src/assets/moonlit-museum-logo.svg";

const Galleries = (props) => {
  const [selectedGallery, setSelectedGallery] = useState(null);
  const [galleryPaintings, setGalleryPaintings] = useState([]);
  const [sortBy, setSortBy] = useState("title");
  const [isLoading, setIsLoading] = useState(true);
  const [isSectionLoading, setIsSectionLoading] = useState(true);

  const galleries = props.data;

  // FUNCTIONS
  // fetchGalleryPaintings(): fetches all paintings based on the current selectedGallery
  const fetchGalleryPaintings = async (gallery) => {
    if (gallery) {
      setIsSectionLoading(true);
      const endpoint = `paintings/galleries/${gallery.galleryId}`;
      const data = await props.fetch(endpoint);
      data.sort((a, b) => { if (a.title < b.title) return -1 });
      setGalleryPaintings(data);
      setIsSectionLoading(false);
      setIsLoading(false);
    }
  }

  // sortGalleryPaintings(): sorts gallery paintings based on the current sortBy
  const sortGalleryPaintings = () => {
    const data = [...galleryPaintings];
    switch (sortBy) {
      case "artist":
        data.sort((a, b) => { if (a.artists.lastName < b.artists.lastName) return -1 });
        break;
      case "year":
        data.sort((a, b) => { if (a.yearOfWork < b.yearOfWork) return -1 });
        break;
      default: // title
        data.sort((a, b) => { if (a.title < b.title) return -1 });
    }
    setGalleryPaintings(data);
  }

  // USE EFFECTS
  // displays the first gallery's details and paintings at the first load
  useEffect( () => {
    if (galleries.length > 0) {
      setSelectedGallery(galleries[0]);
      fetchGalleryPaintings(galleries[0]);
      // setIsLoading(false);
    }

  }, [galleries]);

  // displays the selected gallery's paintings, sorted by title, at every selectedGallery changes
  useEffect(() => {
    fetchGalleryPaintings(selectedGallery);
    setSortBy("title"); // reset to default sorter

  }, [selectedGallery]);

  // displays the selected gallery's paintings, sorted by current sorter, at every sortBy changes
  useEffect(() => {
    sortGalleryPaintings();

  }, [sortBy]);

  // CONDITIONAL RENDERING FOR SUB-COMPONENTS
  const placeholder = 
  <div className="bordered flex flex-col gap-8 justify-center w-full h-full text-center text-grey">
    <p>loading...</p>
    <div><img src={logo} alt="moonlit museum's logo. welcome!" className="m-auto w-1/4 opacity-80" /></div>
    <p>the moon is searching, please wait.</p>
  </div>

  const loading = 
  <div className="bordered flex flex-col gap-8 justify-center w-full h-full text-center">
    <p className="text-off-white">loading...</p>
    <div><img src={logo} alt="moonlit museum's logo. welcome!" className="m-auto w-[10%]" /></div>
    <p className="text-yellow">the moon is searching, please wait.</p>
  </div>

  let galleryList = galleries.length == 0 ?
    placeholder :
    <GalleryList
      data={galleries}
      selected={selectedGallery}
      setter={setSelectedGallery}
    />

  let galleryDetails = !selectedGallery ? 
    placeholder :
    <GalleryDetails data={selectedGallery} />

  let paintingsList = galleryPaintings.length == 0 || isSectionLoading ?
    placeholder :
    <PaintingsList
      title={selectedGallery.galleryName}
      data={galleryPaintings}
      sort={sortBy}
      setter={setSortBy}
      sorters={
        ["title", "artist", "year"]
      }
    />

  // GALLERIES MARKUP
  return (
    <section>
      {isLoading && loading}
      
      {!isLoading &&
      <div>
        <ViewHeader title={"galleries"} />

        <div className="grid grid-rows-3 lg:grid-rows-none lg:grid-cols-[1fr_2fr_2fr] gap-8 w-full h-full p-4">

          {galleryList}

          {galleryDetails}

          {paintingsList}

        </div>
      </div>
      }

    </section>
  );
}

export default Galleries;