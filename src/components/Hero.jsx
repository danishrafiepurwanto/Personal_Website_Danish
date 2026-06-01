import profile from "../assets/Pas Foto Jas.jpeg"
import { Link } from "react-router-dom"

function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-sky-50 via-white to-sky-100 text-gray-900 flex flex-col justify-center items-center px-6 overflow-hidden">

      {/* BACKGROUND BLOBS */}
      <div className="absolute top-[-80px] left-[-80px] w-96 h-96 bg-sky-200 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-[-80px] right-[-80px] w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-cyan-200 rounded-full blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>

      {/* CONTENT */}
      <div className="relative z-10 text-center">

        <p className="text-sky-500 font-semibold tracking-[0.3em] uppercase mb-4">
          Personal Portfolio
        </p>

        {/* FOTO + NAMA */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-6">

          <img
            src={profile}
            alt="Profile"
            className="
              w-24 h-24 md:w-32 md:h-32
              rounded-full
              object-cover
              border-4 border-sky-300
              shadow-lg
              hover:scale-105
              transition duration-300
            "
          />

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-center md:text-left">

            <span className="text-sky-600">
              Danish
            </span>

            <br />

            <span className="text-gray-800">
              Rafie Purwanto
            </span>

          </h1>

        </div>

        <p className="max-w-3xl text-gray-600 text-lg md:text-2xl leading-relaxed text-center">
          Undergraduate Industrial Engineering Student at Gadjah Mada University
          passionate in Supply Chain, Production Systems, and Data Analytics.
        </p>

        <Link
          to="/gallery"
          className="
            mt-10
            inline-block
            bg-sky-400
            hover:bg-sky-500
            transition
            duration-300
            px-8
            py-4
            rounded-full
            font-semibold
            text-white
            shadow-lg
            hover:scale-105
          "
        >
          View My Gallery
        </Link>

      </div>

    </section>
  )
}

export default Hero