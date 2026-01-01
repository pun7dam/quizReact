export default function QuestionScreen({ quiz, timer, category, dispatch }) {
  const question = category.questions[quiz.current]
  const total = category.questions.length

  const handleNext = () => {
    dispatch({
      type: "NEXT",
      correctAnswer: question.answer,
    })

    // If last question, finish quiz
    if (quiz.current + 1 === total) {
      dispatch({ type: "FINISH" })
      dispatch({ type: "STOP_TIMER" })
    }
  }

  const handlePrev = () => {
    if (quiz.current > 0) {
      dispatch({ type: "PREV" })
    }
  }

  return (
    <div className="space-y-6">
      {/* Timer */}
      <div className="text-right text-sm font-medium text-gray-700">
        Time Left:{" "}
        <span className="text-red-600 font-semibold">{timer.timeLeft}s</span>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 h-2 rounded-full">
        <div
          className="bg-blue-600 h-2 rounded-full transition-all"
          style={{ width: `${((quiz.current + 1) / total) * 100}%` }}
        ></div>
      </div>

      {/* Question */}
      <h2 className="text-xl font-semibold">
        {quiz.current + 1}. {question.question}
      </h2>

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((opt) => (
          <button
            key={opt}
            onClick={() => dispatch({ type: "SELECT", payload: opt })}
            className={`w-full text-left px-4 py-3 rounded-lg border transition
              ${quiz.selected === opt
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-gray-100 hover:bg-gray-200 border-gray-300"
              }
            `}
          >
            {opt}
          </button>
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-4">
        <button
          onClick={handlePrev}
          disabled={quiz.current === 0}
          className={`px-4 py-2 rounded-lg border ${quiz.current === 0
            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
            : "bg-gray-100 hover:bg-gray-200"
            }`}
        >
          Previous
        </button>

        <button
          onClick={handleNext}
          disabled={!quiz.selected}
          className={`px-4 py-2 rounded-lg text-white ${quiz.selected
            ? "bg-blue-600 hover:bg-blue-700"
            : "bg-blue-300 cursor-not-allowed"
            }`}
        >
          {quiz.current + 1 === total ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  )
}