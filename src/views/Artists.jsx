/*---------------------------------------------------------------------------------------
  views - ARTISTS
  --------------------------------------------------------------------------------------- 
  * displays the list of artists, artist details, and artist paintings and handles the 
  * majority of data management (fetching, sorting)
  * 
  * main component for the [artists] view
  * 
  * the general structure of the main and sub-component(s) is as follows:
  *   <Artists>         ---> you are here
  *     <ViewHeader>
  *     <ArtistsList>
  *     <ArtistDetails>
  *     <PaintingsList>
  *   </Artists>
  * 
  * the component receives the following props:
  * - fetch: function for fetching data from the API
  * - data:  fetched data (array of objects) for the artists  
  ---------------------------------------------------------------------------------------*/
import { useState, useEffect } from "react";
import ViewHeader from "../components/misc/ViewHeader.jsx";
import ArtistsList from "../components/artists/ArtistsList.jsx";
import ArtistDetails from "../components/artists/ArtistDetails.jsx";
import PaintingsList from "../components/paintings/PaintingsList.jsx";
// guided by: https://www.maazzindani.com/fix/vite-build-images-missing-from-dist/
import logo from "/src/assets/moonlit-museum-logo.svg";

const Artists = (props) => {
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [artistPaintings, setArtistPaintings] = useState([]);
  const [sortBy, setSortBy] = useState("title");
  const [isLoading, setIsLoading] = useState(true);
  const [isSectionLoading, setIsSectionLoading] = useState(true);

  const artists = props.data;

  // FUNCTIONS
  // fetchArtistPaintings(): fetches all paintings based on the current selectedArtist
  const fetchArtistPaintings = async (artist) => {
    if (artist) {
      setIsSectionLoading(true);
      const endpoint = `paintings/artist/${artist.artistId}`;
      const data = await props.fetch(endpoint);
      data.sort((a, b) => { if (a.title < b.title) return -1 });
      setArtistPaintings(data);
      setIsSectionLoading(false);
      setIsLoading(false);
    }
  }

  // sortArtistPaintings(): sorts artist paintings based on the current sortBy
  const sortArtistPaintings = () => {
    const data = [...artistPaintings];
    switch (sortBy) {
      case "year":
        data.sort((a, b) => { if (a.yearOfWork < b.yearOfWork) return -1 });
        break;
      default:
        data.sort((a, b) => { if (a.title < b.title) return -1 });
    }
    setArtistPaintings(data);
  }

  // USE EFFECTS
  // displays the first artist's details and paintings at the first load
  useEffect( () => {
    if (artists.length > 0) {
      setSelectedArtist(artists[0]);
      fetchArtistPaintings(artists[0]);
      // setIsLoading(false);
    }

  }, [artists]);

  // displays the selected artist's paintings, sorted by title, at every selectedArtist changes
  useEffect(() => {
    fetchArtistPaintings(selectedArtist);
    setSortBy("title"); // reset to default sorter

  }, [selectedArtist]);

  // displays the selected artist's paintings, sorted by current sorter, at every sortBy changes
  useEffect(() => {
    sortArtistPaintings();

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

  let artistsList = artists.length == 0 ? 
    placeholder :
    <ArtistsList
      data={artists}
      selected={selectedArtist}
      setter={setSelectedArtist}
    />

  let artistDetails = !selectedArtist ? 
    placeholder :
    <ArtistDetails data={selectedArtist} />

  let paintingsList = artistPaintings.length == 0 || isSectionLoading ?
    placeholder :
    <PaintingsList
      title={(selectedArtist.firstName ? selectedArtist.firstName : "") + " " + (selectedArtist.lastName ? selectedArtist.lastName : "")}
      data={artistPaintings}
      sort={sortBy}
      setter={setSortBy}
      sorters={
        ["title", "year"]
      }
    />

  // ARTISTS MARKUP
  return (
    <section>
      {isLoading && loading}
      
      {!isLoading && 
      <div>
        <ViewHeader title={"artists"} />

        <div className="grid grid-rows-3 lg:grid-rows-none lg:grid-cols-[1fr_2fr_2fr] gap-8 w-full h-full p-4">
          
          {artistsList}

          {artistDetails}

          {paintingsList}
          
        </div>
      </div>
      }
    </section>
  );
}

export default Artists;