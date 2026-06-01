function Card({ title, description }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-xl hover:scale-105 transition duration-300">
      
      <h3 className="text-2xl font-bold text-white mb-4">
        {title}
      </h3>

      <p className="text-gray-400 leading-relaxed">
        {description}
      </p>

    </div>
  )
}

export default Card