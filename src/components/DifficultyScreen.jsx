import { quizCategories } from "../data/quizCategories";

export default function DifficultyScreen({ category, dispatch }) {
  // const levels = ["easy", "medium", "hard"]
  const levels = Object.keys(quizCategories[category.category]);
  console.log(levels);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-center">Choose Difficulty</h1>

      <div className="space-y-4">
        {levels.map((lvl) => (
          <button
            key={lvl}
            onClick={() =>
              dispatch({ type: "SELECT_DIFFICULTY", payload: lvl })
            }
            className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition"
          >
            {lvl.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  )
}