import styled from "styled-components";
import {useState} from 'react';
import { useNavigate } from "react-router-dom";
import axios from "axios";


export default function Forms({ids, title, date, time, seatsName}) {
    
    const URL = "https://mock-api.driven.com.br/api/v7/cineflex/seats/book-many";
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [cpf, setCpf] = useState("");
    
    function handleForm(e) {
        e.preventDefault(); 

        const body = {
            ids,
            name,
            cpf,
        }

        const promise = axios.post(URL, body)
        
        promise.then(res => {
            navigate('/sucesso', {
                state: {
                    title,
                    date,
                    time,
                    seatsName,
                    name,
                    cpf
                }
            }); 
        })

    }



    return (
        <>
            <form onSubmit={handleForm}>
                <Wrapper>
                    <div>
                        <label htmlFor="name">Nome do comprador:</label>
                        <input 
                            type="text" 
                            placeholder="Digite seu nome..."
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)} 
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="name">CPF do comprador:</label>
                        <input 
                            type="text" 
                            placeholder="Digite seu CPF..." 
                            id="cpf"
                            value={cpf}
                            onChange={(e) => setCpf(e.target.value)}
                            required/>
                    </div>
                    <Button>
                        <button type="submit">Reservar assento(s)</button>
                    </Button>
                </Wrapper>
            </form>
        </>
    );
}



const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 40px;

    div {
        display: flex;
        flex-direction: column;
        justify-content: center;
        width: 327px;
    }

    label {
        width: 327px;
        height: 25px;
        font-family: 'Roboto', sans-serif;
        font-weight: 400;
        font-size: 18px;
    }

    input {
        width: 327px;
        height: 51px;
        border-radius: 3px;
        border-width: 1px;
        background-color: #FFFFFF;
        border: 1px solid #D4D4D4;
        display: flex;
        align-items: center;
        font-family: 'Roboto', sans-serif;
        font-weight: 400;
        font-size: 18px;
        color: #AFAFAF;
        font-style: italic;
        padding-left: 10px;
        margin-bottom: 30px;
    }
    
`
const Button = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 327px;
    margin-top: 20px;
    margin-bottom: 30px;

    button {
        width: 225px;
        height: 42px;
        font-family: 'Roboto';
        font-size: 18px;
        background-color: #E8833A;
        color: #FFFFFF;
        border: none;
        border-radius: 3px;
        cursor: pointer;
    }
`