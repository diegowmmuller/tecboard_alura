import './input.style.css';

export function Input({ type, id, placeholder, name }) {
	return (
		<input
			type={type}
			id={id}
			placeholder={placeholder}
			name={name}
			className="campo-entrada-formulario"
		/>
	);
}
