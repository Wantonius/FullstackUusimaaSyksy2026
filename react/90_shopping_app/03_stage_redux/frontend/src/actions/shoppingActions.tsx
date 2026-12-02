import {loading,stopLoading,logoutFailed} from './loginActions';
import ShoppingItem from '../models/ShoppingItem';
import type {ThunkDispatch} from 'redux-thunk';
import type {AppState,Action} from '../types/states';
import * as actionConstants from '../types/actionConstants';

//ASYNC THUNKS

export const getList = (token:string) => {
	return (dispatch:ThunkDispatch<AppState,any,Action>) => {
		const request = new Request("/api/shopping",{
			"headers":{
				"token":token
			}
		})
		handleFetch(request,"getlist",dispatch,token);
	}
}

export const addItem = (token:string,item:ShoppingItem) => {
	return (dispatch:ThunkDispatch<AppState,any,Action>) => {
		const request = new RequesT("/api/shopping",{
			"method":"POST",
			"headers": {
				"Content-Type":"application/json",
				"token":token
			},
			"body":JSON.stringify(item)
		})
		handleFetch(request,"additem",dispatch,token);
	}
}

export const removeItem = (token:string,id:string) => {
	return (dispatch:ThunkDispatch<AppState,any,Action>) => {
		const request = new Request("/api/shopping/"+id,{
			"method":"DELETE",
			"headers":{
				"token":token
			}
		})
		handleFetch(request,"removeitem",dispatch,token);
	}
}

export const editItem = (token:string,item:ShoppingItem) => {
	return (dispatch:ThunkDispatch<AppState,any,Action>) => {
		const request = new Request("/api/shopping/"+item._id,{
			"method":"POST",
			"headers":{
				"Content-Type":"application/json",
				"token":token
			},
			"body":JSON.stringify(item)
		})
		handleFetch(request,"edititem",dispatch,token);
	}
}
const handleFetch = async (request:Request,act:string,dispatch:ThunkDispatch<AppState,any,Action>,token:string) => {
	
}

//ACTION CREATORS

const fetchListSuccess = (list:ShoppingItem[]) => {
	return {
		type:actionConstants.FETCH_LIST_SUCCESS,
		payload:list
	}
}

const fetchListFailed = (error:string) => {
	return {
		type:actionConstants.FETCH_LIST_FAILED;
		payload:error
	}
}

const fetchItemSuccess = (type:string) => {
	return {
		type:type
	}
}

const fetchItemFailed = (type:string,error:string) => {
	return {
		type:type,
		payload:error
	}
}