/*---------------------------------------------------------------------------------------
  misc - VIEW HEADER
  ---------------------------------------------------------------------------------------
  * displays the title and description of the current view
  * 
  * sub-component for [galleries], [artists], and [paintings] views
  * 
  * the component receives the following props:
  * - title: title (string) of the current view  
  ---------------------------------------------------------------------------------------*/
import { useState } from "react";
const ViewHeader = (props) => {
  const adjectives = ["gentle", "ominous", "lonely", "quiet", "mysterious", "warm"];
  const i = Math.floor(Math.random() * adjectives.length);
  const [gaze, setGaze] = useState(adjectives[i]);

  return (
    <div className="px-4 py-2 text-center">
      <h1 className="font-medium text-2xl text-yellow">{props.title} archive</h1>
      <p className="text-lg text-light-yellow">muse upon the museum's archive of {props.title}, eternally preserved under the moon's {gaze} gaze.</p>
    </div>
  );
}

export default ViewHeader;