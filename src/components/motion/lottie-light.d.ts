// The "light" build of lottie-web (SVG renderer only, about half the size of the full player).
// Same API as the main entry, which is the one that ships type definitions.
declare module "lottie-web/build/player/esm/lottie_light.min.js" {
  import Lottie from "lottie-web";
  export default Lottie;
}
