// Vercel serves public/assets/<folder>/index.html only at /assets/<folder>/ and
// returns the site's 404 page for the /index.html URL. The Next dev server is the
// opposite: it only serves the full file path.
export default function productFrameSrc(folder) {
  return process.env.NODE_ENV === "development"
    ? `/assets/${folder}/index.html`
    : `/assets/${folder}/`;
}
