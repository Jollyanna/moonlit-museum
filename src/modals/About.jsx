/*---------------------------------------------------------------------------------------
  modals - ABOUT
  --------------------------------------------------------------------------------------- 
  * displays details about the assignment, which includes an overview, technologies used, 
  * references, and GitHub links
  * 
  * main component for the [about] modal; opened with "about" button in the 
  * <Header> component
  * 
  * the component receives the following props:
  * - trigger: Button (heroUI) to trigger/open the modal
  ---------------------------------------------------------------------------------------*/
import { Button, Modal } from "@heroui/react";
// guided by: https://www.maazzindani.com/fix/vite-build-images-missing-from-dist/
import logo from "/src/assets/moonlit-museum-logo.svg"; 

const About = (props) => {
  const trigger = props.trigger;
  const technologies = [
    ["React JS", "JS framework for the website's functionality"],
    ["React Router", "React library for the navigation between views"],
    ["React Leaflet", "React library for the interactive map in Galleries"],
    ["HeroUI", "React component library for the modals, toasts, pagination, and buttons"],
    ["CSS, Tailwind CSS", "vanilla CSS and CSS framework for the website's styling"],
    ["Supabase", "cloud database for fetching data from the first assignment"],
    ["miscellaneous", "ibisPaint X (assets drawn by me)"]
  ];
  const references = [
    ["https://react.dev", "referenced for conditional rendering and useEffects's dependencies property"],
    ["https://heroui.com/en/docs/react/components", "used and modified given templates for Modal, Toast, and Pagination components"],
    ["https://heroui.com/en/docs/react/migration/navbar", "used and modified sample implementation of a responsive menu for the Header"],
    ["https://dev.to/ttibbs/fixing-vite-hmr-issues-in-react-by-splitting-your-auth-context-56mo", "used and modified to address fast refresh issues with the implemented favourites context provider"],
    ["https://dev.to/collegewap/react-router-get-the-current-route-2e12", "used and modified to get the current active route"],
    ["https://blog.openreplay.com/how-to-customize-checkboxes-with-css/", "referenced for styling PaintingsFilter's sub-components"],
    ["https://stackoverflow.com/questions/64665827/react-leaflet-center-attribute-does-not-change-when-the-center-state-changes", "used and modified Pedram's answer to recenter the GalleryMap every time the selected gallery changes"],
    ["https://stackoverflow.com/questions/42761068/paginate-javascript-array", "used casraf's answer with the Pagination component to paginate the paintings data"],
    ["https://stackoverflow.com/questions/72222728/why-is-localstorage-getting-cleared-whenever-i-refresh-the-page", "used and modified Drew Reese's answer to ensure the Favourites lists are always loaded from localStorage"],
    ["https://stackoverflow.com/questions/69051667/map-markers-in-react-leaflet-not-showing-image-correctly?rq=2", "used and modified Ruben99's question to render the Marker's icon in GalleryMap for the production build"]
  ];

  return (
    <Modal>
      {trigger}
      <Modal.Backdrop>
        <Modal.Container size="cover" scroll="inside" className="h-[90%]">
          <Modal.Dialog className="bordered w-5/6">
            <Modal.CloseTrigger />

            <Modal.Header className="gap-2">
              <p className="text-center text-xs text-grey">the moon is always watching...</p>
              <img src={logo} alt="moonlit museum's logo. welcome!" className="w-[20%] md:w-[10%] self-center "/>
              <Modal.Heading className="font-medium text-center text-2xl text-yellow">moonlit museum</Modal.Heading>
            </Modal.Header>

            <Modal.Body className="p-0 px-8">
              <div className="text-center">
                <details className="text-base text-grey">
                  <summary>...</summary>
                  <div>
                    <p>initializing [ Matrix Of Organized kNowledge ] ...</p>
                    <p>alias: [ MOON, moon, Moonlit Museum, moonlit museum ]</p>
                    <p>current database: [ ART DATABASE ]</p>
                    <p>archivist: [ Juliana Tafalla ]</p>
                    <p>pending tasks: [ REMEMBER and RECORD ]</p>
                    <p>status: [ online ]</p>
                    <p>...</p>
                    <p>initialization complete.</p>
                    <p>commencing interface: [ ABOUT ] </p>
                    <p>...</p>
                  </div>
                </details>

                <p className="text-lg text-light-yellow">
                  welcome to the moonlit museum. muse upon the museum's archives of galleries, artists, and paintings. curate your personal archives under the moon's gentle gaze, eternally preserved just for you.
                </p>
              </div>
              

              <div id="ASSIGNMENT-DETAILS" className="py-2 text-base text-off-white">
                <Modal.Heading className="text-xl text-yellow">assignment details</Modal.Heading>
                <div className="flex flex-col gap-2">
                  <p>moonlit museum is a single-page art gallery application created for COMP 4513's second assignment at Mount Royal University. the assignment was designed and developed by me, Juliana!</p>
                  <p>users can browse, sort, and filter through galleries, artists, and paintings. users can also edit their favourites by adding or deleting galleries, artists, and paintings of their choosing, which will be saved every session.</p>
                  <p>
                    regarding the data source, the assignment works with the first assignment's database-driven API on Supabase, in which the data was provided by Randy Connolly. 
                    images for the artists and paintings are provided by the given Cloudinary CDN urls. 
                    the rest of the assets (background, border, and logo) are drawn by me.
                  </p>
                </div>
              </div>

              <div id="TECHNOLOGIES" className="py-2 text-base text-off-white">
                <Modal.Heading className="text-xl text-yellow">technologies used</Modal.Heading>
                <ul className="list-disc pl-4">
                  {technologies.map((item, index) => <li key={index + 1}><span className="text-light-yellow">{item[0]}</span>: {item[1]}</li>)}
                </ul>
              </div>

              <div id="REFERENCES" className="py-2 text-base text-off-white">
                <Modal.Heading className="text-xl text-yellow">references</Modal.Heading>
                <p>the following links are code and information that i've  used, modified, or referenced as a guide for implementing certain features throughout the assignment:</p>
                <div className="grid grid-rows-2 lg:grid-rows-none lg:grid-cols-2 gap-y-4 gap-x-8 pt-2 break-all md:break-normal">
                  {references.map((item, index) => 
                    <div key={index + 1} className="flex flex-col border-dashed border-light-yellow border-b-1 pb-2">
                      <a href={item[0]} className="text-light-yellow">{item[0]}</a>
                      <p>{item[1]}</p>
                    </div>)}
                </div>
              </div>

              <div id="REPOSITORY" className="py-2 text-base text-off-white">
                <Modal.Heading className="text-xl text-yellow">github repository</Modal.Heading>
                <ul className="list-disc pl-4">
                  <li><span className="text-light-yellow">dev: </span><a href="https://github.com/Jollyanna/moonlit-museum">https://github.com/Jollyanna/moonlit-museum</a></li>
                </ul>
              </div>

              <p className="text-center text-xs text-grey">... zzz ...</p>
            </Modal.Body>

            

            <Modal.Footer>
              <Button className="bg-purple hover:bg-light-purple px-4 py-2 rounded-lg p-0 font-normal text-base" slot="close">
                close
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}

export default About;