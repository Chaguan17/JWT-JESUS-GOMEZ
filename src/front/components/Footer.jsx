export const Footer = () => (
	<footer className="footer mt-auto py-3 bg-dark text-white-50 border-top border-secondary mt-auto py-3 bg-light border-top fixed-bottom">
		<div className="container text-center">
			<small>
				<span className="text-white fw-bold">React + Flask</span>
				<span className="mx-2">|</span>
				<span className="text-white fw-bold">SERGIO BONITO WAPO</span>
				&copy; {new Date().getFullYear()}
				<span className="mx-2">|</span>
				Hecho con <span className="text-danger">♥</span>
			</small>
		</div>
	</footer>
);