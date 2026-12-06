import AddCircleOutlined from '@mui/icons-material/AddCircleOutlined';
import EditOutlined from '@mui/icons-material/EditOutlined';
import LibraryBooksOutlined from '@mui/icons-material/LibraryBooksOutlined';
import "../styles/QuemSomos.css";

// array de objects que guarda componentes
const acoes = [
    {
        Icone: AddCircleOutlined,
        titulo: "Cadastre seus livros",
        texto: "Adicione cada titulo à sua estante em poucos cliques",
    },
    {
        Icone: EditOutlined,
        titulo: "Atualize quando quiser",
        texto: "Corrige informações ou remova o que não faz mais sentido",
    },
    {
        Icone: LibraryBooksOutlined,
        titulo: "Tudo em um só lugar",
        texto: "Veja a sua biblioteca completa sempre que precisar",
    },
];

function QuemSomos()
{
    return (
        <main className="App-QuemSomos">
           <div className="containerQuemSomos">
                <header className="quemSomosCabecalho">
                    <h1>Quem somos?</h1>

                    <h2>
                        A Entre Páginas nasceu de uma ideia simples: todo leitor merece ter a sua biblioteca sempre à mão. Aqui você reúne os livros que já leu, os que está lendo e os que ainda quer descobrir, tudo organizado em um só lugar.
                    </h2>
                </header>
                <div className="conteudoQuemSomos">
                    <h2>
                        Cada pessoa tem o seu próprio acervo. Você cadastra os seus livros,
                        atualiza as informações quando quiser e remove o que não faz mais
                        sentido, com total controle sobre a sua estante digital.
                    </h2>

                    <h2>
                        Acreditamos que a leitura é um hábito que se constrói página por
                        página, e a nossa missão é tornar esse caminho mais simples, organizado
                        e agradável.
                    </h2>

                    <ul className="quemSomosCartoes">
                        {acoes.map(({ Icone, titulo, texto }) => {
                            return (
                                <li key={titulo} className="cartao">
                                    <span className="cartao_icone">
                                     <Icone />
                                    </span>
                                    <h2>{titulo}</h2>
                                    <p>{texto}</p>
                                </li>
                            );
                        })}
                    </ul>
                </div>
           </div>
        </main>
    );
}

export default QuemSomos;