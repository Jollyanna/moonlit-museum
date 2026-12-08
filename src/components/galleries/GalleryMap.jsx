/*---------------------------------------------------------------------------------------
  galleries - GALLERY DETAILS
  ---------------------------------------------------------------------------------------
  * displays the map of the selected gallery

  * sub-component for the <GalleryDetails> component
  * 
  * guided by: 
  * - https://stackoverflow.com/questions/64665827/react-leaflet-center-attribute-does-not-change-when-the-center-state-changes
  * - https://stackoverflow.com/questions/69051667/map-markers-in-react-leaflet-not-showing-image-correctly?rq=2
  * 
  * the general structure of the main and sub-component(s) is as follows:    
  *   ...
  *   <GalleryDetails>
  *     <GalleryMap>   ---> you are here
  *       <CenterMap>       sub-component of <GalleryMap>
  *     </GalleryMap>
  *   </GalleryDetails>
  *   ...
  *
  * the component receives the following props:
  * - coordinates: position (array) of the selected gallery 
  * - address:     address (string) of the selected gallery
  ---------------------------------------------------------------------------------------*/
import { useEffect } from "react";
import L from "leaflet";
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";

/* <CenterMap>: redirects and recenters the view of the map */
const CenterMap = ({ lat, lng }) => {
  const map = useMap();
  
  useEffect(() => {
    map.setView([lat, lng]);
  }, [lat, lng]);
  
  return null;
}

/* <GalleryMap>: displays the map of the selected gallery */
const GalleryMap = (props) => {
  const icon = L.icon({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon,
  });

  return (
    <MapContainer center={props.coordinates} zoom={5} scrollWheelZoom={false} style={{ width: "100%", height: "100%" }}>
      <CenterMap lat={props.coordinates[0]} lng={props.coordinates[1]} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={props.coordinates} icon={icon}>
        <Popup>
          {props.address}
        </Popup>
      </Marker>
    </MapContainer>
  );
}

export default GalleryMap;