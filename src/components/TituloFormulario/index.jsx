import './titulo-formulario.style.css';

// props é um objeto

export function TituloFormulario(props) {
	const { children } = props;

	return <h2 className="titulo-form">{children}</h2>;
}
