import { Container, Content, Row} from './styles';
import Input from './components/Input';
import Button from './components/Button';
import { useState} from 'react';

function App() {
const [currentNumber, setCurrentNumber] = useState('0');
const [firstNumber, setFirstNumber] = useState('0');
const [operation, setOperation] = useState('');

function handleOnClear(){
  setCurrentNumber('0');
  setFirstNumber('0');
  setOperation('');
}
function handleAddNumber(number) {
  console.log('Número clicado:', number);

  setCurrentNumber(prev => `${prev === '0' ? '' : prev}${number}`);
}

function handleSumNumber(){
  if(firstNumber ==='0')
  {
    setFirstNumber(String(currentNumber));
    setCurrentNumber('0');
    setOperation('+');
  }
  else{
    const sum = Number(firstNumber) + Number(currentNumber);
    setCurrentNumber(String(sum));
    setFirstNumber('0');
    setOperation('');
  }
}

function handleMinusNumber(){
  if(firstNumber ==='0')
  {
    setFirstNumber(String(currentNumber));
    setCurrentNumber('0');
    setOperation('-');
  }
  else{
    const minus = Number(firstNumber) - Number(currentNumber);
    setCurrentNumber(String(minus));
    setFirstNumber('0');
    setOperation('');
  }
}

function handleMultiplyNumber(){
  if(firstNumber ==='0')
  {
    setFirstNumber(String(currentNumber));
    setCurrentNumber('0');
    setOperation('x');
  }
  else{
    const multiply = Number(firstNumber) * Number(currentNumber);
    setCurrentNumber(String(multiply));
    setFirstNumber('0');
    setOperation('');
  }
}

function handleDivideNumber(){
  if(firstNumber ==='0')
  {
    setFirstNumber(String(currentNumber));
    setCurrentNumber('0');
    setOperation('/');
  }
  else{
    const divide = Number(firstNumber) / Number(currentNumber);
    setCurrentNumber(String(divide));
    setFirstNumber('0');
    setOperation('');
  }
}

function handlePorcentNumber(){
  if(firstNumber ==='0')
  {
    setFirstNumber(String(currentNumber));
    setCurrentNumber('0');
    setOperation('％');
  }
  else{
    const porcent = (Number(firstNumber)/100) * Number(currentNumber);
    setCurrentNumber(String(porcent));
    setFirstNumber('0');
    setOperation('');
  }
}

function handleSquareNumber(){
  if(firstNumber ==='0')
  {
    setFirstNumber(String(currentNumber));
    setCurrentNumber('0');
    setOperation('√');
  }
  else{
    const square = Math.sqrt(Number(currentNumber));
    setCurrentNumber(String(square));
    setFirstNumber('0');
    setOperation('');
  }
}

function handleEquals(){
  if(firstNumber !=='0' && operation !== '' && currentNumber!=='0')
    switch(operation){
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
        break
      default:
        break;
    }
}

function handleOff(){
    setCurrentNumber('');
    setFirstNumber('');
    setOperation('');
  
}

  return (
    <Container>
      <Content>
        <Input value={currentNumber}/>
        <Row>
          <Button label="％" onClick={handlePorcentNumber}/>
          <Button label="√" onClick={handleSquareNumber}/>
          <Button label="C" onClick={handleOnClear}/>
          <Button label="OFF" onClick={handleOff}/>
        </Row>
        <Row>
          <Button label="7" onClick={() => handleAddNumber('7')}/>
          <Button label="8" onClick={() => handleAddNumber('8')}/>
          <Button label="9" onClick={() => handleAddNumber('9')}/>
          <Button label="/" onClick={handleDivideNumber}/>
        </Row>
         <Row>
          <Button label="4" onClick={() => handleAddNumber('4')}/>
          <Button label="5" onClick={() => handleAddNumber('5')}/>
          <Button label="6" onClick={() => handleAddNumber('6')}/>
          <Button label="x" onClick={handleMultiplyNumber}/>
        </Row>
         <Row>
          <Button label="1" onClick={() => handleAddNumber('1')}/>
          <Button label="2" onClick={() => handleAddNumber('2')}/>
          <Button label="3" onClick={() => handleAddNumber('3')}/>
          <Button label="-" onClick={handleMinusNumber}/>
        </Row>
        <Row>
          <Button label="0" onClick={() => handleAddNumber('0')}/>
          <Button label="." onClick={() => handleAddNumber('.')}/>
          <Button label="=" onClick={handleEquals}/>
          <Button label="+" onClick={handleSumNumber}/>
          
          
        </Row>
      </Content>
    </Container>
  );
}

export default App;
