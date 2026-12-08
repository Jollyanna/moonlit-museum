/*---------------------------------------------------------------------------------------
  misc - HEADER
  ---------------------------------------------------------------------------------------
  * component for the website's header and navigation
  * 
  * guided by: https://heroui.com/en/docs/react/migration/navbar
  * 
  * the general structure of the component is as follows:
  *   <Header>       ---> you are here
  *     logo, title: <Link> to <Galleries> 
  *     artists:     <Link> to <Artists>
  *     paintings:   <Link> to <Paintings>
  *     galleries:   <Link> to <Galleries>
  *     favourites:  trigger for <Favourites>
  *     about:       trigger for <About> 
  *   </Header>
  ---------------------------------------------------------------------------------------*/
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@heroui/react";
import About from "../../modals/About.jsx";
import Favourites from "../../modals/Favourites.jsx";
import { useFavourites } from "../context/FavouritesContext.js";
// guided by: https://www.maazzindani.com/fix/vite-build-images-missing-from-dist/
import logo from "/src/assets/moonlit-museum-logo.svg";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isFavouritesEmpty } = useFavourites();
  const emptyFavourites = isFavouritesEmpty()
  const currentLocation = useLocation().pathname;
  const inactiveClass = "disabled:bg-darkest-blue disabled:hover:bg-dark-blue disabled:text-yellow disabled:border disabled:border-lightest-blue px-4 py-2 rounded-lg";
  const inactiveMobileClass = "w-full text-left disabled:bg-darkest-blue disabled:hover:bg-dark-blue disabled:text-yellow disabled:border disabled:border-lightest-blue px-4 py-2 rounded-lg";
  const triggerClass = "bg-transparent p-0 font-normal text-lg text-off-white";
  const triggerMobileClass = "bg-transparent p-4 font-normal text-lg text-off-white";

  return (
    <nav className="w-full bg-blue/80 px-4 py-3 font-normal text-lg text-off-white">
      <header className="md:grid md:grid-cols-3 items-center gap-2">
        <div className="flex items-center gap-4">
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="sr-only">Menu</span>
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

          <Link to="/galleries" className="justify-items-center md:w-[15%] hidden md:block">
            <img src={logo} alt="moonlit museum's logo. welcome!" />
          </Link>
          <Link to="/galleries" className="justify-items-center">
            <p className="px-4 py-2">moonlit museum</p>
          </Link>

        </div>
        <div className="hidden items-center justify-center gap-4 md:flex">
          <Link to="/artists">
            <button className={inactiveClass} disabled={currentLocation == "/artists"}>artists</button>
          </Link>

          <Link to="/paintings">
            <button className={inactiveClass} disabled={currentLocation == "/paintings"}>paintings</button>
          </Link>

          <Link to="/galleries">
            <button className={inactiveClass} disabled={currentLocation == "/galleries" || currentLocation == "/"}>galleries</button>
          </Link>
        </div>

        <div className="hidden md:flex justify-end gap-4">
          {emptyFavourites &&
            <Favourites trigger={
              <Button isDisabled className={triggerClass}>
                favourites
              </Button>
            } />
          }
          {!emptyFavourites &&
            <Favourites trigger={
              <Button className={triggerClass}>
                favourites
              </Button>
            } />
          }

          <About trigger={
            <Button className={triggerClass}>
              about
            </Button>
          } />
        </div>

      </header>
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="flex flex-col">
            <Link to="/artists">
              <button className={inactiveMobileClass} disabled={currentLocation == "/artists"}>artists</button>
            </Link>

            <Link to="/paintings">
              <button className={inactiveMobileClass} disabled={currentLocation == "/paintings"}>paintings</button>
            </Link>

            <Link to="/galleries">
              <button className={inactiveMobileClass} disabled={currentLocation == "/galleries" || currentLocation == "/"}>galleries</button>
            </Link>

            {emptyFavourites &&
              <Favourites trigger={
                <Button isDisabled className={triggerMobileClass}>
                  favourites
                </Button>
              } />
            }
            {!emptyFavourites &&
              <Favourites trigger={
                <Button className={triggerMobileClass}>
                  favourites
                </Button>
              } />
            }

            <About trigger={
              <Button className={triggerMobileClass}>
                about
              </Button>
            } />
          </div>
        </div>
      )}
    </nav>
  );
}

export default Header;