import { Link, useLocation } from "react-router-dom";
import styled from "styled-components";


export default function Success() {
   const location = useLocation();
   

    return (
       <Container>
            <Title>
                Pedido feito com sucesso!
            </Title>

            <Wrapper>
                <h6>Filme e sessão</h6>
                <p>{location.state.title}</p>
                <p>{location.state.date} {location.state.time}</p>
            </Wrapper>
            <Wrapper>
                <h6>Ingressos</h6>
                <p>{location.state.seatsName.map(value => <p>Assento {value}</p>)}</p>
            </Wrapper>
            <Wrapper>
                <h6>Comprador</h6>
                <p>{location.state.name}</p>
                <p>{location.state.cpf}</p>
            </Wrapper>

            <Link to='/'>
                <Button>
                    <button>Voltar pra Home</button>
                </Button>
            </Link>
       </Container>
    );
}

const Title = styled.span`
    height: 110px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: 'Roboto';
    font-weight: 700;
    font-size: 24px;
    color: #247A6B;
`
const Button = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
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
const Wrapper = styled.div`
    height: auto;
    margin-left: 28px;
    margin-bottom: 24px;

    h6 {
        font-family: 'Roboto', sans-serif;
        font-weight: 700;
        font-size: 24px;
        color: #293845;
        margin-bottom: 10px;
    }

    p {
        font-family: 'Roboto', sans-serif;
        font-weight: 400;
        font-size: 22px;
        color: #293845;
        line-height: 1.5;
        margin: 4px 0;
    }
`

const Container = styled.div`
    height: 100%;
    width: 100%;
`