import styled from "styled-components";
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Seat from "./Seat";
import Forms from "./Forms";
import Footer from "./Footer";


export default function Seats() {
    const { idSession } = useParams();
    const URL = 'https://mock-api.driven.com.br/api/v7/cineflex/showtimes';
    const [seats, setSeats] = useState([]);
    const [seatsSelected, setSeatsSelected] = useState([]);
    const [poster, setPoster] = useState(null);
    
    const ids = seatsSelected.map(value => value.id);
    const seatsName = seatsSelected.map(value => value.name);

    useEffect(() => {
        const promise = axios.get(`${URL}/${idSession}/seats`)

        promise.then(res => {
            setPoster(res.data)
            setSeats(res.data.seats)
        })

    }, []);


   console.log(poster)

    return (
        <PageContainer>
            <Title>
                <h1>Selecione o(s) assento(s)</h1>
            </Title>
            <List>
                {seats.map((seat, index) => (
                    <Seat
                        seat={seat}
                        key={index}
                        seatsSelected={seatsSelected}
                        setSeatsSelected={setSeatsSelected}
                    />

                ))}
            </List>
            <Wrapper>
                <div>
                    <Selected></Selected>
                    <p>Selecionado</p>
                </div>
                <div>
                    <Available></Available>
                    <p>Disponível</p>
                </div>
                <div>
                    <Unavailable></Unavailable>
                    <p>Indisponível</p>
                </div>
            </Wrapper>

            {poster && (
                <Forms 
                    ids={ids} 
                    title={poster.movie.title}    
                    date={poster.day.date}      
                    time={poster.name}
                    seatsName={seatsName}
                />
            )}

            {poster && (
                <Footer 
                    posterURL={poster.movie.posterURL} 
                    title={poster.movie.title}
                    weekday={poster.day.weekday}
                    time={poster.name}
                />
            )}

        </PageContainer>
    );
}

const PageContainer = styled.div`
    padding-bottom: 140px; 
`;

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
    gap: 40px;
    margin-top: 25px;
    font-size: 13px;
    font-family: 'Roboto', sans-serif;
    font-weight: 400;
    color: #4E5A65;
    
    div {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        margin-bottom: 8px;
    }
`
const Selected = styled.div`
    background-color: #8DD7CF;
    width: 25px;
    height: 25px;
    border: 1px solid #1AAE9E;
    border-radius: 50%;
`
const Available = styled.div`
    background-color: #808F9D;
    width: 25px;
    height: 25px;
    border: 1px solid #7B8B99;
    border-radius: 50%;
`
const Unavailable = styled.div`
    background-color: #FBE192;
    width: 25px;
    height: 25px;
    border: 1px solid #F7C52B;
    border-radius: 50%;
`