/*
 * The opening sequence: paper, blurred print, developing photo, name.
 *
 * The hero print (a Photo with reveal="load") calls markHeroReady() once its
 * image has decoded. Copy with reveal="load" waits for that, so the name never
 * arrives before the photo does.
 */
const MAX_WAIT = 3000; // on a very slow connection, start anyway

let markHeroReady;
const heroReady = new Promise((resolve) => {
  markHeroReady = resolve;
});

export { markHeroReady };

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const whenHeroReady = () => Promise.race([heroReady, wait(MAX_WAIT)]);

// Resolves when the image can be painted without a stutter
export function loadImage(src) {
  const img = new Image();
  img.src = src;
  return img.decode().catch(() => {}); // show the print even if it fails
}
