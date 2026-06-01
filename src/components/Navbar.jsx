function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-md z-50 flex justify-between items-center px-8 py-5">

      {/* LEFT */}
      <h1 className="text-2xl font-bold text-gray-800">
        Danish
      </h1>

      {/* RIGHT */}
      <ul className="flex gap-6 text-gray-700">

        <li>
          <a href="#about" className="hover:text-sky-500 transition">
            About
          </a>
        </li>

        <li>
          <a href="#skills" className="hover:text-sky-500 transition">
            Skills
          </a>
        </li>

        <li>
          <a href="#projects" className="hover:text-sky-500 transition">
            Projects
          </a>
        </li>

        <li>
          <a href="#contact" className="hover:text-sky-500 transition">
            Contact
          </a>
        </li>

      </ul>

    </nav>
  )
}

export default Navbar