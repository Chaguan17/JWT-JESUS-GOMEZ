import { Link } from "react-router-dom";

export const Navbar = () => {

	return (
		<nav className="navbar navbar-light bg-dark ">
			<div className="container">
				<Link to="/">
					<span className="navbar-brand mb-0 h1 text-white">REACT + FLASK</span>
				</Link>
			</div>
		</nav>
	);
};