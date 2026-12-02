import * as actionConstants from '../types/actionConstants';
import User from '../models/User';
import type {ThunkDispatch} from 'redux-thunk';
import type {AppState,Action} from '../types/states';
//import {getList} from './shoppingActions';

interface Token {
	token:string;
}

//ASYNC  THUNKS


//ACTION CREATORS

export onst loading = () => {
	return {
		type:actionConstants.LOADING
	}
}

export const stopLoading = () => {
	return {
		type:actionConstants.STOP_LOADING
	}
}

const registerSuccess = () => {
	return {
		type:actionConstants.REGISTER_SUCCESS
	}
}

export const registerFailed = (error:string) => {
	return {
		type:actionConstants.REGISTER_FAILED,
		payload:error
	}
}

const loginSuccess = (token:string) => {
	return {
		type:actionConstants.LOGIN_SUCCESS,
		payload:token
	}
}

const loginFailed = (error:string) => {
	return {
		type:actionConstants.LOGIN_FAILED,
		payload:error
	}
}

const logoutSuccess = () => {
	return {
		type:actionConstants.LOGOUT_SUCCESS
	}
}

export const logoutFailed = (error:string) => {
	return {
		type:actionConstants.LOGOUT_FAILED,
		payload:error
	}
}

const setUser = (user:string) => {
	return {
		type:actionConstants.SET_USER,
		payload:user
	}
}