import './select.style.css';

export function Select({ temas, name, id }) {
	return (
		<select className="select-input" name={name} id={id}>
			<option value="">Selecione um tema</option>
			{temas.map((tema) => (
				<option key={tema.id} value={tema.id}>
					{tema.nome}
				</option>
			))}
		</select>
	);
}
