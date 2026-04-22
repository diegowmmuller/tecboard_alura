import './App.css';
import { Banner } from './components/Banner';
import { FormularioDeEvento } from './components/FormularioDeEvento';
import { CardEvento } from './components/CardEvento';
import { Tema } from './components/Tema';
import { useState } from 'react';
function App() {
	const temas = [
		{
			id: 1,
			nome: 'front-end',
		},
		{
			id: 2,
			nome: 'back-end',
		},
		{
			id: 3,
			nome: 'devops',
		},
		{
			id: 4,
			nome: 'inteligência artificial',
		},
		{
			id: 5,
			nome: 'data science',
		},
		{
			id: 6,
			nome: 'cloud',
		},
	];

	const [eventos, setEventos] = useState([
		{
			capa: 'https://github.com/viniciosneves/tecboard-assets/blob/main/imagem_1.png?raw=true',
			tema: temas[0],
			data: new Date(),
			titulo: 'Mulheres no front',
		},
	]);

	function adicionarEvento(evento) {
		console.log(eventos);
		setEventos([...eventos, evento]);
	}

	return (
		<>
			<main>
				<header>
					<img src="/Logo.png" alt="" />
				</header>
				<Banner />
				<FormularioDeEvento temas={temas} aoSubmeter={adicionarEvento} />
				<section className="container">
					{temas.map(function (tema) {
						if (
							!eventos.some((evento) => {
								return evento.tema.id == tema.id;
							})
						) {
							return null;
						}
						return (
							<section key={tema.id}>
								<Tema tema={tema} />
								<div className="eventos">
									{eventos
										.filter((evento) => {
											return evento.tema.id == tema.id;
										})
										.map((evento, index) => {
											return <CardEvento evento={evento} key={index} />;
										})}
								</div>
							</section>
						);
					})}
				</section>
			</main>
		</>
	);
}

export default App;
