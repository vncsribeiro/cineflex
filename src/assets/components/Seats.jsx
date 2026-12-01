import styled from "styled-components";
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Seat from "./Seat";


export default function Seats() {
    const { idSession } = useParams();
    const URL = 'https://mock-api.driven.com.br/api/v7/cineflex/showtimes';
    const [seats, setSeats] = useState([]);
    const [seatsSelected, setSeatsSelected] = useState([]);


    useEffect(() => {
        const promise = axios.get(`${URL}/${idSession}/seats`)

        promise.then(res => {

            setSeats(res.data.seats)
        })

    }, []);


    function handleSelect(selectedSeat) {
        setSeatsSelected([...seatsSelected, selectedSeat])
        console.log(seatsSelected)
    }


    return (
        <>
            <Title>
                <h1>Selecione o(s) assento(s)</h1>
            </Title>
            <List>
                {seats.map((seat, index) => (
                    <Seat
                        seat={seat}
                        key={index}
                        $available={seat.isAvailable}
                        handleSelect={handleSelect}
                        $selected={seatsSelected}
                        seatsSelected={seatsSelected}
                    />

                ))}
            </List>
            <Wrapper>
                <div>
                    <div>0</div>
                    <p>Selecionado</p>
                </div>
                <div>
                    <div></div>
                    <p>Disponível</p>
                </div>
                <div>
                    <div></div>
                    <p>Indisponível</p>
                </div>
            </Wrapper>
        </>
    );
}


const Title = styled.div`
    width: 100%;
    height: 110px;
    display: flex;
    justify-content: center;
    align-items: center;

    h1 {
        font-family: 'Roboto', sans-serif;
        font-weight: 400;
        font-size: 24px;
        line-height: 100%;
        letter-spacing: 4%;
       color: #293845;
    }
`

const List = styled.ul`
    display: flex;
    flex-wrap: wrap;
    list-style: none;
    width: 100%;
    max-width: 325px;
    margin: 0 auto;
    row-gap: 20px;
    column-gap: 7px;
    padding: 0; 
`

const Wrapper = styled.div`
    display: flex;
    justify-content: center;
    width: 100%;
    gap: 7px;
    font-size: 13px;
    font-family: 'Roboto', sans-serif;
    font-weight: 400;
    color: #4E5A65;
    
    div {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }
`