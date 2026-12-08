/*---------------------------------------------------------------------------------------
  views - PAINTINGS
  --------------------------------------------------------------------------------------- 
  * displays the list of paintings with sorting and filtering capabilities and handles the 
  * majority of data management (fetching, sorting, filtering)
  * 
  * main component for the [paintings] view
  * 
  * the general structure of the main and sub-component(s) is as follows:
  *   <Paintings>          ---> you are here
  *     <ViewHeader>
  *     <PaintingsFilter>
  *     <PaintingsCatalog>
  *   </Paintings>
  * 
  * the component receives the following props:
  * - fetch:     function for fetching data from the API
  * - galleries: fetched data (array of objects) for the galleries
  * - artists:   fetched data (array of objects) for the artists
  ---------------------------------------------------------------------------------------*/
import { useState, useEffect } from "react";
import ViewHeader from "../components/misc/ViewHeader.jsx";
import PaintingFilters from "../components/paintings/PaintingsFilter.jsx";
import PaintingsCatalog from "../components/paintings/PaintingsCatalog.jsx";
// guided by: https://www.maazzindani.com/fix/vite-build-images-missing-from-dist/
import logo from "/src/assets/moonlit-museum-logo.svg";

const Paintings = (props) => {
  const [paintings, setPaintings] = useState([]);
  const [sortBy, setSortBy] = useState("year");
  const [filterBy, setFilterBy] = useState({
    filter: null, 
    value: null
  });
  const [isLoading, setIsLoading] = useState(true);

  // FUNCTIONS
  // fetchAllPaintings(): fetches all paintings
  const fetchAllPaintings = async () => {
    const key = "paintings";
    const endpoint = "paintings/sort/year/limit/0";
    const browserPaintings = JSON.parse(localStorage.getItem(key));

    if (browserPaintings)
      setPaintings(browserPaintings);
    else {
      const data = await props.fetch(endpoint);
      localStorage.setItem(key, JSON.stringify(data));
      setPaintings(data);
    }
    setIsLoading(false);
  }

  // sortPaintings(): sorts paintings based on the current sortBy
  const sortPaintings = () => {
    const data = [...paintings];

    switch (sortBy) {
      case "title":
        data.sort((a, b) => { if (a.title < b.title) return -1 });
        break;
      case "artist":
        data.sort((a, b) => { if (a.artists.lastName < b.artists.lastName) return -1 });
        break;
      case "gallery":
        data.sort((a, b) => { if (a.galleries.galleryName < b.galleries.galleryName) return -1 });
        break;
      default: // year
        data.sort((a, b) => { if (a.yearOfWork < b.yearOfWork) return -1 });
    }
    setPaintings(data);
  }

  // filterPaintings(): filters paintings based on the current filterBy; filters are mutually exclusive
  const filterPaintings = async () => {
    setIsLoading(true);
    switch (filterBy.filter) {
      case "title":
        if (filterBy.value != "") {
          const t = await props.fetch(`paintings/search/${filterBy.value}`);
          if (t && t.length > 0) setPaintings(t);
          else                   setPaintings([]);
        } else                   setPaintings([]);
        break;
      
      case "gallery":
        if (filterBy.value != "0") {
          const g = await props.fetch(`paintings/galleries/${filterBy.value}`);
          if (g && g.length > 0) setPaintings(g);
          else                   setPaintings([]);
        } else                   setPaintings([]);
        break;
      
      case "artist":
        if (filterBy.value != "0") {
          const a = await props.fetch(`paintings/artist/${filterBy.value}`);
          if (a && a.length > 0) setPaintings(a);
          else                   setPaintings([]);
        } else                   setPaintings([]);
        break;
      
      case "year": // if users clicked the "year" filter, typed nothing, and pressed "filter"
        if (!filterBy.value || filterBy.value == "") setPaintings([]);
        break;

      case "yearLesser":
        if (filterBy.value != "") {
          const yl = await props.fetch(`paintings/years/0/${filterBy.value - 1}`);
          if (yl && yl.length > 0) setPaintings(yl);
          else                     setPaintings([]);
        } else                     setPaintings([]);
        break;
      
      case "yearGreater":
        if (filterBy.value != "") {
          const yg = await props.fetch(`paintings/years/${parseInt(filterBy.value) + 1}/9999`);
          if (yg && yg.length > 0) setPaintings(yg);
          else                     setPaintings([]);
        } else                     setPaintings([]);
        break;

      default:
        fetchAllPaintings();
    }
    setIsLoading(false);
  }

  // USE EFFECTS
  // displays all paintings at the first load
  useEffect( () => {
    fetchAllPaintings();

  }, []);
  
  // displays the paintings, sorted by current sorter, at every sortBy changes
  useEffect(() => {
    sortPaintings();

  }, [sortBy]);

  // displays the paintings, filtered by current filter, at every filterBy changes
  useEffect(() => {
    filterPaintings();
    setSortBy("year"); // reset to default sorter

  }, [filterBy]);

  // CONDITIONAL RENDERING FOR SUB-COMPONENTS  
  const placeholder = 
  <div className="bordered flex flex-col gap-8 justify-center w-full h-full text-center text-grey">
    <p className="text-grey">failed to retrieve record(s)...</p>
    <div><img src={logo} alt="moonlit museum's logo. welcome!" className="m-auto w-[10%] opacity-80" /></div>
    <p className="text-yellow">there are no paintings recorded that match the current filter.</p>
  </div>
  
  const loading = 
  <div className="bordered flex flex-col gap-8 justify-center w-full h-full text-center">
    <p className="text-off-white">loading...</p>
    <div><img src={logo} alt="moonlit museum's logo. welcome!" className="m-auto w-[10%]" /></div>
    <p className="text-yellow">the moon is searching, please wait.</p>
  </div>
  
  // PAINTINGS MARKUP
  return (
    <section className="overflow-y-auto">
      <div>
        <ViewHeader title={"paintings"} />

        <div className="grid grid-rows-[auto_1fr] md:grid-rows-none md:grid-cols-[1fr_4fr] gap-8 p-4">
          <PaintingFilters
            galleries={props.galleries}
            artists={props.artists}
            setter={setFilterBy}
          />

          {isLoading && loading}
          {(!isLoading && paintings.length == 0) && placeholder}
          {(!isLoading && paintings.length > 0) &&
          <PaintingsCatalog 
            data={paintings} 
            sort={sortBy}
            setter={setSortBy}
          />
          }
        </div>
      </div>
    </section>
    
  );
} 

export default Paintings;