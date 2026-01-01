import { quizReducer, quizInitial } from "./quizReducer";
import { timerReducer, timerInitial } from "./timerReducer";
import { categoryReducer, categoryInitial } from "./categoryReducer";

export const initialState = {
  quiz: quizInitial,
  timer: timerInitial,
  category: categoryInitial,
};

export function rootReducer(state, action) {
  return {
    quiz: quizReducer(state.quiz, action),
    timer: timerReducer(state.timer, action),
    category: categoryReducer(state.category, action),
  };
}
