import {useReducer} from 'react';
import Hotel from '../models/Hotel';

interface Action {
	type:string;
	payload: number | Hotel;
}

interface State {
	list:Hotel[];
	id:number;
}

const hotelReducer = (state:State,action:Action):State => {
	return state;
}

const initialState:State = {
	list:[],
	id:100
}

const useAction = ():{list:Hotel[],
						addHotel:(hotel:Hotel) => void,
						removeHotel:(id:number) => void} => {
		
	const [state.dispatch] = useReducer(hotelReducer,initialState);
		
	const addHotel = (hotel:Hotel) => {
		dispatch({
			type:"ADD_HOTEL",
			payload:hotel
		})
	}		
	
	const removeHotel = (id:number) => {
		dispatch({
			type:"REMOVE_HOTEL",
			payload:id
		})
	}

	return {list:state.list,addHotel,removeHotel}
}