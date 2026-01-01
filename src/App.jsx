import { useReducer, useEffect } from "react"
import { rootReducer, initialState } from "./reducers/rootReducer"
import QuizLayout from "./components/QuizLayout"
import DifficultyScreen from "./components/DifficultyScreen"
import CategoryScreen from "./components/CategoryScreen"
import QuestionScreen from "./components/QuestionScreen"
import FinishedScreen from "./components/FinishedScreen"

export default function App() {
  const [state, dispatch] = useReducer(rootReducer, initialState)
  const { quiz, timer, category } = state

  // Start/reset timer when both difficulty & category are chosen and quiz is not finished
  useEffect(() => {
    if (category.difficulty && category.category && !quiz.finished) {
      dispatch({
        type: "RESET_TIMER",
        difficulty: category.difficulty,
      })
      dispatch({ type: "START_TIMER" })
    }
  }, [category.difficulty, category.category, quiz.finished])

  // Timer ticking effect
  useEffect(() => {
    if (!timer.running || quiz.finished) return

    const interval = setInterval(() => {
      dispatch({ type: "TICK" })
    }, 1000)

    return () => clearInterval(interval)
  }, [timer.running, quiz.finished])

  return (
    <QuizLayout>

      {/* Step 1: Category */}
      {!category.category && (
        <CategoryScreen dispatch={dispatch} />
      )}

      {/* Step 2: Difficulty */}
      {category.category && !category.difficulty && (
        <DifficultyScreen category={category} dispatch={dispatch} />
      )}

      {/* Step 3: Questions */}
      {category.difficulty && category.category && !quiz.finished && (
        <QuestionScreen
          quiz={quiz}
          timer={timer}
          category={category}
          dispatch={dispatch}
        />
      )}

      {/* Step 4: Finished */}
      {quiz.finished && (
        <FinishedScreen
          quiz={quiz}
          category={category}
          dispatch={dispatch}
        />
      )}
    </QuizLayout>
  )
}