import styled from "styled-components";


export default function Footer({posterURL, title, weekday, time}) {
    

    return (
        <Poster>

            <div>
                <img src={posterURL} />
            </div>
            
            <span>
                <p>{title}</p>
                {weekday && time && (
                    <p>{weekday} - {time} </p>
                )}
            </span>
        </Poster>
    );
}

const Poster = styled.div`
    display: flex;
    width: 100%;
    height: 117px;
    background-color: rgb(223, 230, 237);
    border: 1px solid rgb(158, 173, 186);
    align-items: center;
    position: fixed;
    bottom: 0;
    gap: 20px;

    div {
        width: 64px;
        height: 89px;
        background: #FFFFFF;
        box-shadow: 0px 2px 4px 0px #0000001A;
        margin-left: 10px; 
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 3px;
    }
    
    img {
        width: 48px;
        height: 72px;
    }

    p {
        font-family: 'Roboto', sans-serif;
        font-weight: 400;
        font-size: 26px;
        line-height: 100%;
        letter-spacing: 0%;
        vertical-align: middle;
        color: #293845;
    }

    span {
        display: flex;
        flex-direction: column;
    }
`