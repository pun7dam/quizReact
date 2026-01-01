import { quizCategories } from "../data/quizCategories";
import { shuffleArray } from "../utils/shuffle";

export const categoryInitial = {
  category: null,
  difficulty: null,
  questions: [],
};

export function categoryReducer(state, action) {
  switch (action.type) {
    case "SELECT_DIFFICULTY": {
      // return { ...state, difficulty: action.payload };
      const questionsForSelection =
        quizCategories[state.category][action.payload];

      const shuffledQuestions = shuffleArray(questionsForSelection).map(
        (q) => ({
          ...q,
          options: shuffleArray(q.options),
        })
      );

      return {
        ...state,
        difficulty: action.payload,
        questions: shuffledQuestions,
      };
    }

    case "SELECT_CATEGORY": {
      return { ...state, category: action.payload };
      // const questionsForSelection =
      //   quizCategories[action.payload][state.difficulty];
      // const shuffledQuestions = shuffleArray(questionsForSelection).map(
      //   (q) => ({
      //     ...q,
      //     options: shuffleArray(q.options),
      //   })
      // );
      // return {
      //   ...state,
      //   category: action.payload,
      //   questions: shuffledQuestions,
      // };
    }

    case "RESET_CATEGORY":
      return categoryInitial;

    default:
      return state;
  }
}
