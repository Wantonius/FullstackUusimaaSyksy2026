import {Link} from 'react-router';

interface Props {
	isLogged:boolean;
	user:string;
	logout():void;
}

const Navbar = (props:Props) => {
	
	if(props.isLogged) {
		return(
			<nav className="navbar navbar-expand-lg navbar-light bg-light">
				<a className="navbar-brand" style={{marginLeft:10}}>Shopping App</a>
				<ul className="navbar-nav">
					<li className="nav-item" style={{marginLeft:10}}>
						<Link to="/" className="nav-link">Shopping List</Link>
					</li>
					<li className="nav-item" style={{marginLeft:10}}>
						<Link to="/form" className="nav-link">Add new item</Link>
					</li>
					<li className="nav-item" style={{marginLeft:10}}>
						<p style={{"color":"blue"}} className="nav-item">Logged in as {props.user}</p>
					</li>
					<li classNamme="nav-item" style={{marginLeft:10}}>
						<Link to="/" onClick={props.logout} className="nav-link">Logout</Link>
					</li>
				</ul>	
			</nav>
		)
	} else {
		return(
			<nav className="navbar navbar-expand-lg navbar-light bg-light">
				<a className="navbar-brand" style={{marginLeft:10}}>Shopping App</aA
			</nav>
		)
	}
}

export default Navbar;