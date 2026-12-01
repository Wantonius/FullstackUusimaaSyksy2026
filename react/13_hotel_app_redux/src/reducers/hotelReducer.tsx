import type {AppState,Action} from '../types/states';
import * as actionConstants from '../types/actionConstants';
import Hotel from '../models/Hotel';
import type {Reducer} from 'redux';

const initialState:AppState = {
	list:[],
	id:100
}

//ACTION CREATORS

export const addHotel = (hotel:Hotel) => {
	return {
		type:actionConstants.ADD_HOTEL,
		payload:hotel
	}
}

export const removeHotel = (id:number) => {
	return {
		type:actionConstants.REMOVE_HOTEL,
		payload:id
	}
}

const hotelReducer:Reducer<AppState,Action> = (state = initialState,action):AppState => {
	switch(action.type) {
		case actionConstants.ADD_HOTEL: {
			const temp = action.payload as Hotel;
			temp.id = state.id;
			return {
				list:state.list.concat(temp),
				id:state.id+1
			}
		}
		case actionConstants.REMOVE_HOTEL: {
			const temp_id = action.payload as number;
			const tempList = state.list.filter(hotel => hotel.id !== temp_id);
			return {
				...state,
				list:tempList
			}
		}
		default: {
			return state;
		}
	}
}

export default hotelReducer;