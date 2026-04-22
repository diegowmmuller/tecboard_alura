import './card-evento.style.css';

export function CardEvento({ evento }) {
	return (
		<div className="card-evento">
			<img src={evento.capa} alt={evento.titulo} />
			<div className="card-body">
				<p className="card-tag">{evento.tema.nome}</p>
				<p className="card-data">{evento.data.toLocaleDateString('pt-BR')}</p>
				<h4 className="card-title">{evento.titulo}</h4>
			</div>
		</div>
	);
}
