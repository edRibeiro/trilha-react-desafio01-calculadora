import Input from "./components/Input";
import Button from "./components/Button";
import { Container, Content, Row } from "./styles"
import { useState } from "react";

const App = () => {
  const [currentNumber, setCurrentNumber] = useState('0');
  const [firstNumber, setFirstNumber] = useState('0');
  const [operation, setOperation] = useState('');
  const [shouldResetDisplay, setShouldResetDisplay] = useState(false);

  const handleOnClear = () => {
    setCurrentNumber('0');
    setFirstNumber('0');
    setOperation('');
    setShouldResetDisplay(false);
  }

  const handleAddNumber = (num) => {
    setCurrentNumber(prev => {
      if (prev === '0' || shouldResetDisplay) {
        setShouldResetDisplay(false);
        return num;
      }

      return `${prev}${num}`;
    });
  }

  const calculateResult = () => {
    const first = Number(firstNumber);
    const second = Number(currentNumber);

    switch (operation) {
      case '+':
        return String(first + second);
      case '-':
        return String(first - second);
      case 'x':
        return String(first * second);
      case '\u00F7':
        return second === 0 ? 'Error' : String(first / second);
      default:
        return currentNumber;
    }
  }

  const handleOperator = (operator) => {
    if (operation === '') {
      setFirstNumber(currentNumber);
      setOperation(operator);
      setShouldResetDisplay(true);
      return;
    }

    if (shouldResetDisplay) {
      setOperation(operator);
      return;
    }

    const result = calculateResult();
    setFirstNumber(result);
    setCurrentNumber(result);
    setOperation(operator);
    setShouldResetDisplay(true);
  }

  const handleEquals = () => {
    if (operation === '') return;

    const result = calculateResult();
    setFirstNumber('0');
    setCurrentNumber(result);
    setOperation('');
    setShouldResetDisplay(true);
  }

  return (
    <Container>
      <Content>
        <Input value={currentNumber} />

        <Row>
          <Button label="7" onClick={() => handleAddNumber('7')} />
          <Button label="8" onClick={() => handleAddNumber('8')} />
          <Button label="9" onClick={() => handleAddNumber('9')} />
          <Button label={'\u00F7'} onClick={() => handleOperator('\u00F7')} />
        </Row>
        <Row>
          <Button label="4" onClick={() => handleAddNumber('4')} />
          <Button label="5" onClick={() => handleAddNumber('5')} />
          <Button label="6" onClick={() => handleAddNumber('6')} />
          <Button label="x" onClick={() => handleOperator('x')} />
        </Row>
        <Row>
          <Button label="1" onClick={() => handleAddNumber('1')} />
          <Button label="2" onClick={() => handleAddNumber('2')} />
          <Button label="3" onClick={() => handleAddNumber('3')} />
          <Button label="-" onClick={() => handleOperator('-')} />
        </Row>
        <Row>
          <Button label="c" onClick={handleOnClear} />
          <Button label="0" onClick={() => handleAddNumber('0')} />
          <Button label="=" onClick={handleEquals} />
          <Button label="+" onClick={() => handleOperator('+')} />
        </Row>
      </Content>
    </Container>
  )
}
export default App
