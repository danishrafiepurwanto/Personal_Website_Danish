import img1 from "../assets/foto1.jpeg"
import img2 from "../assets/foto2.jpeg"
import img3 from "../assets/foto3.jpeg"
import img4 from "../assets/foto4.jpeg"

function Gallery() {
  const photos = [img1, img2, img3, img4]

  return (
    <section className="min-h-screen bg-black text-white py-24 px-6">

      <div className="max-w-6xl mx-auto text-center">

        {/* TITLE */}
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          My Gallery
        </h1>

        {/* DESCRIPTION */}
        <p className="text-gray-400 mb-12">
          Collection of my travel, nature, and daily life moments.
        </p>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {photos.map((photo, index) => (
            <img
              key={index}
              src={photo}
              alt={`gallery-${index}`}
              className="
                w-full
                aspect-[3/4]
                object-cover
                object-center
                rounded-xl
                hover:scale-105
                transition
                duration-300
                shadow-lg
              "
            />
          ))}

        </div>

      </div>

    </section>
  )
}

export default Gallery