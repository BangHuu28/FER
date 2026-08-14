export const ATTENDANCE_ACTIONS = {
  TOGGLE_STATUS: 'TOGGLE_STATUS',
  DELETE_RECORD: 'DELETE_RECORD',
  SET_ATTENDANCES: 'SET_ATTENDANCES',
};

export const attendanceReducer = (state, action) => {
  switch (action.type) {
    case ATTENDANCE_ACTIONS.TOGGLE_STATUS:
      return state.map((item) =>
        item.id === action.payload
          ? {
              ...item,
              status: item.status === 'PRESENT' ? 'ABSENT' : 'PRESENT',
            }
          : item
      );
    case ATTENDANCE_ACTIONS.DELETE_RECORD:
      return state.filter((item) => item.id !== action.payload);
    case ATTENDANCE_ACTIONS.SET_ATTENDANCES:
      return action.payload;
    default:
      return state;
  }
};
