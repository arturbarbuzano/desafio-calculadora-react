import { Container, Content, Table } from './styles';
import Input from './components/Input';
import Button from './components/Button';
import { useState } from 'react';

function App() {
  const [currentNumber, setCurrentNumber] = useState('0');
  const [firstNumber, setFirstNumber] = useState(null);
  const [operation, setOperation] = useState('');

  function handleOnClear() {
    setCurrentNumber('0');
    setFirstNumber(null);
    setOperation('');
  }

  function handleAddNumber(number) {
    console.log('Número clicado:', number);

    setCurrentNumber(prev =>
      `${prev === '0' ? '' : prev}${number}`
    );
  }

  function handleSumNumber() {
    if (firstNumber === null) {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0');
      setOperation('+');
    } else {
      const sum = Number(firstNumber) + Number(currentNumber);
      setCurrentNumber(String(sum));
      setFirstNumber(null);
      setOperation('');
    }
  }

  function handleMinusNumber() {
    if (firstNumber === null) {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0');
      setOperation('-');
    } else {
      const minus = Number(firstNumber) - Number(currentNumber);
      setCurrentNumber(String(minus));
      setFirstNumber(null);
      setOperation('');
    }
  }

  function handleMultiplyNumber() {
    if (firstNumber === null) {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0');
      setOperation('x');
    } else {
      const multiply = Number(firstNumber) * Number(currentNumber);
      setCurrentNumber(String(multiply));
      setFirstNumber(null);
      setOperation('');
    }
  }

  function handleDivideNumber() {
    if (firstNumber === null) {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0');
      setOperation('/');
    } else {
      const divide = Number(firstNumber) / Number(currentNumber);
      setCurrentNumber(String(divide));
      setFirstNumber(null);
      setOperation('');
    }
  }

  function handlePorcentNumber() {
    if (firstNumber === null) {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0');
      setOperation('％');
    } else {
      const porcent = (Number(firstNumber) / 100) * Number(currentNumber);
      setCurrentNumber(String(porcent));
      setFirstNumber(null);
      setOperation('');
    }
  }

  function handleSquareNumber() {
    if (firstNumber === null) {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0');
      setOperation('√');
    } else {
      const square = Math.sqrt(Number(currentNumber));
      setCurrentNumber(String(square));
      setFirstNumber(null);
      setOperation('');
    }
  }

  function handleSquareNumber() {
      const square = Math.sqrt(Number(currentNumber));
      setCurrentNumber(String(square));
      setFirstNumber(null);
      setOperation('');
  }

  function handleExponentNumber() {
    if (firstNumber === null) {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0');
      setOperation('2^x');
    } else {
      const exponent = Math.pow(Number(firstNumber),Number(currentNumber));
      setCurrentNumber(String(exponent));
      setFirstNumber(null);
      setOperation('');
    }
  }

  function handleEquals() {
    if (firstNumber !== null && operation !== '') {
      switch (operation) {
        case '+':
          handleSumNumber();
          break;
        case '-':
          handleMinusNumber();
          break;
        case 'x':
          handleMultiplyNumber();
          break;
        case '/':
          handleDivideNumber();
          break;
        case '％':
          handlePorcentNumber();
          break;
        case '√':
          handleSquareNumber();
          break;
        case '¹':
          handleExponentNumber();
          break;
        default:
          break;
      }
    }
  }

  return (
    <Container>
      <Content>
        <Input value={currentNumber} />

        <Table>
          <Button label="％" onClick={handlePorcentNumber} />
          <Button label="√" onClick={handleSquareNumber} />
          <Button label="2^x" onClick={handleExponentNumber} />
          <Button label="C" onClick={handleOnClear} />
          
          <Button label="7" onClick={() => handleAddNumber('7')} />
          <Button label="8" onClick={() => handleAddNumber('8')} />
          <Button label="9" onClick={() => handleAddNumber('9')} />
          <Button label="/" onClick={handleDivideNumber} />

          <Button label="4" onClick={() => handleAddNumber('4')} />
          <Button label="5" onClick={() => handleAddNumber('5')} />
          <Button label="6" onClick={() => handleAddNumber('6')} />
          <Button label="x" onClick={handleMultiplyNumber} />

          <Button label="1" onClick={() => handleAddNumber('1')} />
          <Button label="2" onClick={() => handleAddNumber('2')} />
          <Button label="3" onClick={() => handleAddNumber('3')} />
          <Button label="-" onClick={handleMinusNumber} />

          <Button label="0" onClick={() => handleAddNumber('0')} />
          <Button label="." onClick={() => handleAddNumber('.')} />
          <Button label="=" onClick={handleEquals} />
          <Button label="+" onClick={handleSumNumber} />
        </Table>
      </Content>
    </Container>
  );
}

export default App;
