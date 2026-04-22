import './botao.style.css';

export function Botao({ children }) {
	return (
		<button type="submit" className="botao">
			{children}
		</button>
	);
}
