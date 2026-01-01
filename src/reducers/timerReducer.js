export const timerInitial = {
  timeLeft: 60,
  running: false,
};

export function timerReducer(state, action) {
  switch (action.type) {
    case "START_TIMER":
      return { ...state, running: true };

    case "TICK":
      return {
        ...state,
        timeLeft: state.timeLeft > 0 ? state.timeLeft - 1 : 0,
      };

    case "STOP_TIMER":
      return { ...state, running: false };

    case "RESET_TIMER": {
      const difficulty = action?.difficulty;
      const baseTime =
        difficulty === "easy"
          ? 60
          : difficulty === "medium"
          ? 45
          : difficulty === "hard"
          ? 30
          : 60; // default
      return { timeLeft: baseTime, running: false };
    }

    default:
      return state;
  }
}
