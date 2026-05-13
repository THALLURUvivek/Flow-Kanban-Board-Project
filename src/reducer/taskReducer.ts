export const initialState = {
  tasks: JSON.parse(localStorage.getItem("tasks")) || [],
};

export const taskReducer = (
  state,
  action
) => {

  switch (action.type) {

    case "ADD_TASK":

      return {
        ...state,
        tasks: [
          ...state.tasks,
          action.payload,
        ],
      };

    case "DELETE_TASK":

      return {
        ...state,
        tasks: state.tasks.filter(
          (task) =>
            task.id !== action.payload
        ),
      };

    case "MOVE_TASK":

      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? {
                ...task,
                status:
                  action.payload.status,
              }
            : task
        ),
      };

    default:
      return state;
  }
};