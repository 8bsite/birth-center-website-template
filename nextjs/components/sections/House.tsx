/** house: title tile, three captioned photos that open from a veil, and a row of five facts */
export default function House() {
  return (
    <section id="house" className="house" data-8b-section="house" aria-labelledby="house-title">
      <div className="house__title m-surface">
        <h2 id="house-title" className="m-text-3" data-8b-motion="rise" data-8b-enter="90%">A house, not a ward</h2>
        <p className="m-text" data-8b-motion="rise" data-8b-enter="90%">A stone house on the Water of Leith, with a family kitchen where partners can cook, a walled garden, and a room where older brothers and sisters can wait with their own toys.</p>
      </div>
      <figure className="house__photo house__photo--door" data-8b-motion="veil" data-8b-enter="90%">
        <img src="https://images.unsplash.com/photo-1758284423080-6f8a3a015543?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Z2FyZGVuJTIwZG9vciUyMG9wZW4lMjBwbGFudHN8ZW58MXwwfHx8MTc5MTQ1NDM2NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1100&amp;q=60" width="1200" height="800" alt="A white front door in a stone wall framed by green leaves and red flowers" loading="lazy" />
        <figcaption className="m-pill-5">The front door, Example Walk</figcaption>
      </figure>
      <figure className="house__photo house__photo--kitchen" data-8b-motion="veil" data-8b-enter="90%">
        <img src="https://images.unsplash.com/photo-1787755144917-cbcf31e44f26?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y29zeSUyMGtpdGNoZW4lMjB0YWJsZSUyMG1vcm5pbmd8ZW58MXwwfHx8MTc5MTQ1NTA0OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=740&amp;q=60" width="1200" height="800" alt="A wooden table in a calm kitchen with a glass door to the garden" loading="lazy" />
        <figcaption className="m-pill-5">The family kitchen</figcaption>
      </figure>
      <figure className="house__photo house__photo--garden" data-8b-motion="veil" data-8b-enter="90%">
        <img src="https://images.unsplash.com/photo-1721400413054-b1477bf2ba1c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z2FyZGVuJTIwYmVuY2glMjBmbG93ZXJzfGVufDF8MHx8fDE3OTE0NTUwNTB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=740&amp;q=60" width="1200" height="800" alt="A gravel path between flowering beds in a walled garden" loading="lazy" />
        <figcaption className="m-pill-5">The walled garden</figcaption>
      </figure>
      <ul className="house__facts m-surface-3" data-8b-items=":scope > li">
        <li className="m-pill-6" data-8b-motion="pop" data-8b-enter="90%">Family kitchen</li>
        <li className="m-pill-6" data-8b-motion="pop" data-8b-enter="90%">Walled garden</li>
        <li className="m-pill-6" data-8b-motion="pop" data-8b-enter="90%">Siblings’ room</li>
        <li className="m-pill-6" data-8b-motion="pop" data-8b-enter="90%">Step-free from the street</li>
        <li className="m-pill-6" data-8b-motion="pop" data-8b-enter="90%">Two parking spaces</li>
      </ul>
    </section>
  );
}
