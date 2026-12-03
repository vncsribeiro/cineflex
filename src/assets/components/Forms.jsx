import styled from "styled-components";


export default function Forms() {
    return (
        <>
            <form >
                <Wrapper>
                    <div>
                        <label htmlFor="name">Nome do comprador:</label>
                        <input type="text" placeholder="Digite seu nome..."/>
                    </div>
                    <div>
                        <label htmlFor="name">CPF do comprador:</label>
                        <input type="text" placeholder="Digite seu CPF..."/>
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