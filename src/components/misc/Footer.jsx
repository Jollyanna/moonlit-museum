/*---------------------------------------------------------------------------------------
  misc - FOOTER
  ---------------------------------------------------------------------------------------
  * component for the website's footer
  ---------------------------------------------------------------------------------------*/
const Footer = () => {
  return (
    <footer className="bg-blue/80 grid grid-cols-3 items-center gap-2 px-4 py-2 text-lg text-off-white">
      <p className="justify-self-start">moonlit museum</p>
      <a href="https://github.com/Jollyanna/moonlit-museum" className="justify-self-center">github</a>
      <p className="justify-self-end">© 2026 ~ juliana tafalla</p>
    </footer>
  );
}

export default Footer;