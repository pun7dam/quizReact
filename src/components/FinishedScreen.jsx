export default function FinishedScreen({ quiz, category, dispatch }) {
  const total = category.questions.length

  return (
    <div className="space-y-6">
      {/* Score */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800">Quiz Completed</h1>
        <p className="text-lg mt-2 text-gray-600">
          You scored{" "}
          <span className="font-semibold text-blue-600">
            {quiz.score}
          </span>{" "}
          out of {total}
        </p>
      </div>

      {/* Review Answers */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">Review</h2>

        <div className="space-y-4">
          {category.questions.map((q, index) => {
            const userAnswer = quiz.answers[index]
            const isCorrect = userAnswer === q.answer

            return (
              <div
                key={q.id}
                className={`p-4 rounded-lg border ${isCorrect
                  ? "bg-green-100 border-green-300"
                  : "bg-red-100 border-red-300"
                  }`}
              >
                <p className="font-medium text-gray-800">
                  {index + 1}. {q.question}
                </p>

                <p className="mt-1">
                  Your answer:{" "}
                  <span
                    className={`font-semibold ${isCorrect ? "text-green-700" : "text-red-700"
                      }`}
                  >
                    {userAnswer || "No answer"}
                  </span>
                </p>

                {!isCorrect && (
                  <p className="mt-1 text-gray-700">
                    Correct answer:{" "}
                    <span className="font-semibold text-green-700">
                      {q.answer}
                    </span>
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Restart Button */}
      <div className="pt-4 text-center">
        <button
          onClick={() => {
            dispatch({ type: "RESTART" })
            dispatch({ type: "RESET_TIMER" })
            dispatch({ type: "RESET_CATEGORY" })
          }}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Restart Quiz
        </button>
      </div>
    </div>
  )
}