import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import AlertMessage from '../components/AlertMessage';
import InputForms from '../components/InputForms';
import "../styles/FormularioCadastro.css";

function Cadastro() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ nome: '', cpf: '', email: '', senha: ''});
    const [erro, setErro] = useState('');
    
    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
        // console.log('digitou:', e.target.name, e.target.value);
    }

    async function handleSubmit(e) 
    {
        e.preventDefault();
        setErro('');

        try {
            const resposta = await fetch('http://localhost:3001/api/auth/cadastro', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json'},
                body: JSON.stringify(form)
            });

            if(resposta.ok) {
                navigate('/login');
                return;
            } else {
                const dados = await resposta.json();
                setErro(dados.error || `E-mail ou CPF já está cadastrado.`);
                return;
            }

        } catch (error) {
            console.error(error);
            setErro('Não foi possivel conectar ao servidor');
        }
    }

    return (
        <main className="App-Cadastro">
            <div className = "cadastro_container">
                <form className = "formulario_cadastro" onSubmit={handleSubmit} method="post">
                    <h2>Cadastro</h2>

                    <label htmlFor="nome">Nome:</label>
                    <InputForms id="campo_nome" name="nome" type="text" value={form.nome} onChange={handleChange} placeholder="Seu nome..." autoComplete="name" required/>

                    <label htmlFor="cpf">CPF:</label>
                    <InputForms id="campo_cpf" name="cpf" type="text" value={form.cpf} onChange={handleChange} placeholder="Seu CPF..." slotProps={{ input: { inputMode: 'numeric' } }} required/>

                    <label htmlFor="email">E-mail:</label>
                    <InputForms id="campo_email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="Seu e-mail..." autoComplete="email" required/>

                    <label htmlFor="senha">Senha:</label>
                    <InputForms id="campo_senha" name="senha" type="password" value={form.senha} onChange={handleChange} placeholder="Sua senha..." autoComplete="new-password" required/>

                    <Button variant="contained" type="submit">Cadastrar-se</Button>
                    
                    {/* renderizar uma mensagem de erro na tela apenas se a variável erro existir e for verdadeira */}
                    <AlertMessage mensagem={erro} />

                    <div className = "container_lado_a_lado">
                        <a href="#">Esqueceu sua senha?</a>
                        <a href="/login">Já possui login?</a>
                    </div>
                </form>
            </div>
        </main>
    );
}

export default Cadastro;