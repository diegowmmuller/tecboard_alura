import { CampoDeFormulario } from '../CampoDeFormulario';
import { TituloFormulario } from '../TituloFormulario';
import { Label } from '../Label';
import { Input } from '../Input';
import { Select } from '../Select';
import './formulario-de-evento.style.css';
import { Botao } from '../Botao';

// No react componentes são funções!
export function FormularioDeEvento({ temas, aoSubmeter }) {
	function handleForm(formData) {
		console.log('Opa, ta na hora de criar um novo evento', formData);
		const evento = {
			capa: formData.get('capa'),
			tema: temas.find(function (item) {
				return item.id === Number(formData.get('tema'));
			}),
			data: new Date(formData.get('dataEvento')),
			titulo: formData.get('nomeEvento'),
		};
		aoSubmeter(evento);
	}

	return (
		<form className="form-evento" action={handleForm}>
			<TituloFormulario>Preencha para criar um evento:</TituloFormulario>
			<div className="campos">
				<CampoDeFormulario>
					<Label htmlFor="nomeEvento" className="label">
						Qual o nome do evento?
					</Label>
					<Input
						type="text"
						id="nomeEvento"
						name="nomeEvento"
						placeholder="Summer dev hits"
					/>
				</CampoDeFormulario>
				<CampoDeFormulario>
					<Label htmlFor="capa" className="label">
						Qual o endereço da imagem de capa?
					</Label>
					<Input type="text" id="capa" name="capa" placeholder="http://...." />
				</CampoDeFormulario>
				<CampoDeFormulario>
					<Label htmlFor="dataEvento" className="label">
						Data do evento
					</Label>
					<Input
						type="date"
						id="dataEvento"
						name="dataEvento"
						placeholder="Summer dev hits"
					/>
				</CampoDeFormulario>

				<CampoDeFormulario>
					<Label htmlFor="tema" className="label">
						Tema do evento
					</Label>
					<Select temas={temas} id="tema" name="tema" />
				</CampoDeFormulario>
				<div className="botoes">
					<Botao>Criar evento</Botao>
				</div>
			</div>
		</form>
	);
}
