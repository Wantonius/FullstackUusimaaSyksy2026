import React,{useState} from 'react';
import ShoppingItem from '../models/ShoppingItem';
import {useDispatch,useSelector} from 'react-redux';
import type {AppState,Action} from '../types/states';
import type {ThunkDispatch} from 'redux-thunk';
import {addItem} from '../actions/shoppingActions';

interface State {
	type:string;
	count:number;
	price:number;
}


const ShoppingForm = () => {
	
	const dispatch:ThunkDispatch<AppState,any,Action> = useDispatch();
	
	const tokenSelector = (state:AppState) => state.login.token;
	
	const token = useSelector(tokenSelector);
	
	const [state,setState] = useState<State>({
		type:"",
		count:0,
		price:0
	})
	
	const onChange = (event:React.ChangeEvent<HTMLInputElement>) => {
		setState((state) => {
			return {
				...state,
				[event.target.name]:event.target.value
			}
		})
	}
	
	const onSubmit = (event:React.SyntheticEvent) => {
		event.preventDefault();
		const item = new ShoppingItem(state.type,state.count,state.price,"");
		dispatch(addItem(token,item));
		setState({
			type:"",
			count:0,
			price:0
		})
	}
	
	return(
		<div style={{"width":"40%","backgroundColor":"lightgreen","margin":"auto","textAlign":"center"}}>
			<form onSubmit={onSubmit}>
				<label htmlFor="type" className="form-label">Type</label>
				<input type="text"
						name="type"
						id="type"
						onChange={onChange}
						className="form-control"
						value={state.type}/>
				<label htmlFor="count" className="form-label">Count</label>
				<input type="number"
						name="count"
						id="count"
						onChange={onChange}
						className="form-control"
						value={state.count}/>
				<label htmlFor="price" className="form-label">Price</label>
				<input type="number"
						name="price"
						id="price"
						step="0.01"
						onChange={onChange}
						className="form-control"
						value={state.price}/>
				<input type="submit" className="btn btn-primary" value="Add"/>
			</form>
		</div>
	)
}

export default ShoppingForm;