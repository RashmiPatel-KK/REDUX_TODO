import { FETCH_TODOS_REQUEST, FETCH_TODOS_SUCCESS, FETCH_TODOS_FAILURE,ADD_TODOS_REQUEST,ADD_TODOS_SUCCESS,ADD_TODO_FAILURE } from '../actions/todosActions';

const initialState = {
  loading: false,
  todos: [],
  error: ''
};

export default function todosReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_TODOS_REQUEST:
      return { ...state, loading: true };
    case FETCH_TODOS_SUCCESS:
      return { loading: false, todos: action.payload, error: '' };
    case FETCH_TODOS_FAILURE:
      return { loading: false, todos: [], error: action.payload };

    case ADD_TODOS_REQUEST:
      return { ...state, loading: true };
    case ADD_TODOS_SUCCESS:
      return { loading: false, todos: [...state.todos, action.payload], error: '' };
    case ADD_TODO_FAILURE:
      return { loading: false, todos: [], error: action.payload };
    default:
      return state;
  }
}
