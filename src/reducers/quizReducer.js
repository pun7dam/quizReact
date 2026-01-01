export const quizInitial = {
  current: 0,
  selected: null,
  answers: [],
  score: 0,
  finished: false,
};

export function quizReducer(state, action) {
  switch (action.type) {
    case "SELECT":
      return { ...state, selected: action.payload };

    case "NEXT":
      return {
        ...state,
        answers: [...state.answers, state.selected],
        score:
          state.selected === action.correctAnswer
            ? state.score + 1
            : state.score,
        current: state.current + 1,
        selected: null,
      };

    case "PREV":
      return {
        ...state,
        current: state.current - 1,
        selected: state.answers[state.current - 1] || null,
      };

    case "FINISH":
      return { ...state, finished: true };

    case "RESTART":
      return quizInitial;

    default:
      return state;
  }
}
