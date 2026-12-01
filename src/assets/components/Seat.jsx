import styled from "styled-components";


export default function Seat({ seat, $available, handleSelect, $selected, seatsSelected}) {
   const isSelected = seatsSelected.some((item) => item === seat);

    return (
        <SeatItem $available={seat.isAvailable} onClick={() => handleSelect(seat)} $selected={isSelected}>
            {seat.name}
        </SeatItem>
    );
}

const SeatItem = styled.li`
        width: 26px;
        height: 26px;
        border: 1px solid #808F9D;
        border-radius: 50%;
        background-color: #C3CFD9;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 11px;
        font-family: 'Roboto', sans-serif;
        font-weight: 400;
        color: #000000;
        cursor: pointer;

        background-color: ${(props) => {
            if (!props.$available) return '#FBE192';
            if (props.$selected) return '#8DD7CF';
            return '#808F9D'
        }};

        border: 1px solid ${(props) => {
            if (!props.$available) return '#F7C52B';
            if (props.$selected) return '#1AAE9E';
            return '#7B8B99'
        }};
`