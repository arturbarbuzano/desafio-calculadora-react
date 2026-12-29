import styled from 'styled-components';

export const Container = styled.div`
    width: 100%;
    height: 100vh;
    background: linear-gradient( rgb(27, 1, 56), rgb(18, 17, 32), rgb(18, 17, 32), rgb(27, 1, 56));
  
    display: flex;
    align-items: center;
    justify-content: center;
    
`

export const Content = styled.div`
    width: 70%;
    border-radius: 1rem;
    overflow: hidden;
    border: 0.5rem solid #7a36b9;
`

export const Table = styled.div`
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(5, 1fr);
    gap: 2px;
`