import axios from 'axios';

const API_URL = 'http://localhost:5000/api/todos';


export const FETCH_TODOS_REQUEST = 'FETCH_TODOS_REQUEST';
export const FETCH_TODOS_SUCCESS = 'FETCH_TODOS_SUCCESS';
export const FETCH_TODOS_FAILURE = 'FETCH_TODOS_FAILURE';

const fetchTodosRequest = () => ({ type: FETCH_TODOS_REQUEST });
const fetchTodosSuccess = (todos) => ({ type: FETCH_TODOS_SUCCESS, payload: todos });
const fetchTodosFailure = (error) => ({ type: FETCH_TODOS_FAILURE, payload: error });

export const fetchTodos = () => {
  return async (dispatch) => {
    dispatch(fetchTodosRequest());
    try {
      const res = await axios.get(`${API_URL}`);
      console.log("reso=>",res)
      dispatch(fetchTodosSuccess(res.data));
    } catch (err) {
      dispatch(fetchTodosFailure(err.message));
    }
  };
};
