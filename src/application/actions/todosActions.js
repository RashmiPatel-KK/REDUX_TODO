import axios from 'axios';

const API_URL = 'http://localhost:5000/api/todos';


export const FETCH_TODOS_REQUEST = 'FETCH_TODOS_REQUEST';
export const FETCH_TODOS_SUCCESS = 'FETCH_TODOS_SUCCESS';
export const FETCH_TODOS_FAILURE = 'FETCH_TODOS_FAILURE';

export const ADD_TODOS_REQUEST = 'ADD_TODOS_REQUEST';
export const ADD_TODOS_SUCCESS = 'ADD_TODOS_SUCCESS';
export const ADD_TODO_FAILURE = 'ADD_TODO_FAILURE';

const fetchTodosRequest = () => ({ type: FETCH_TODOS_REQUEST });
const fetchTodosSuccess = (todos) => ({ type: FETCH_TODOS_SUCCESS, payload: todos });
const fetchTodosFailure = (error) => ({ type: FETCH_TODOS_FAILURE, payload: error });


const addTodosRequest = () => ({ type: ADD_TODOS_REQUEST });
const addTodosSuccess = (todos) => ({ type: ADD_TODOS_SUCCESS, payload: todos });
const addTodosFailure = (error) => ({ type: ADD_TODO_FAILURE, payload: error });

export const fetchTodos = () => {
  return async (dispatch) => {
    dispatch(fetchTodosRequest());
    try {
      const res = await axios.get(`${API_URL}`);
      dispatch(fetchTodosSuccess(res.data));
    } catch (err) {
      dispatch(fetchTodosFailure(err.message));
    }
  };
};

export const addTodo = (title) => {
  return async (dispatch) => {
    dispatch(addTodosRequest());
    try {
      const res = await  axios.post(API_URL, {
        title,
        completed: false, // default value
      });
      dispatch(addTodosSuccess(res.data));
    } catch (err) {
      dispatch(addTodosFailure(err.message));
    }
  };
};
