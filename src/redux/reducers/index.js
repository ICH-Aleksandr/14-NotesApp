import { ADD_NOTE, UPDATE_NOTE, DELETE_NOTE } from "../actions/index";

const initialState = {
  notes: [],
};

const handlers = {
  [ADD_NOTE]: (state, action) => ({
    ...state,
    notes: [action.payload, ...state.notes],
  }),

  [UPDATE_NOTE]: (state, action) => ({
    ...state,
    notes: state.notes.map((note) =>
      note.id === action.payload.id
        ? { ...note, ...action.payload.updatedNote }
        : note,
    ),
  }),

  [DELETE_NOTE]: (state, action) => ({
    ...state,
    notes: state.notes.filter((note) => note.id !== action.payload),
  }),
};

const todoReducer = (state = initialState, action) => {
  const handler = handlers[action.type];
  return handler ? handler(state, action) : state;
};

export default todoReducer;
