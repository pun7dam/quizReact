import { quizCategories } from '../data/quizCategories'

export default function CategoryScreen({ dispatch }) {
  //const categories = ["general", "tech"]
  const categories = Object.keys(quizCategories);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-center">Choose Category</h1>

      <div className="space-y-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() =>
              dispatch({ type: "SELECT_CATEGORY", payload: cat })
            }
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  )
}