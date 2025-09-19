import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { CalculatorStyles } from '../styles/CalculatorStyles';
import { calculate, formatDisplayValue } from '../utils/calculatorLogic';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Calculator = () => {
  const [currentValue, setCurrentValue] = useState('0');
  const [previousValue, setPreviousValue] = useState('');
  const [operation, setOperation] = useState(null);
  const [resetScreen, setResetScreen] = useState(false);

  const handleNumberPress = (number) => {
    if (resetScreen) {
      setCurrentValue(number);
      setResetScreen(false);
    } else {
      setCurrentValue(currentValue === '0' ? number : currentValue + number);
    }
  };

  const handleOperatorPress = (op) => {
    if (currentValue === '0' && op !== '±') return;

    if (op === '±') {
      setCurrentValue((parseFloat(currentValue) * -1).toString());
      return;
    }

    if (operation && !resetScreen) {
      const result = calculate(previousValue, currentValue, operation);
      setCurrentValue(result);
      setPreviousValue(result);
    } else {
      setPreviousValue(currentValue);
    }

    setOperation(op);
    setResetScreen(true);
  };

  const handleEqualsPress = () => {
    if (!operation || resetScreen) return;

    const result = calculate(previousValue, currentValue, operation);
    setCurrentValue(result);
    setPreviousValue('');
    setOperation(null);
    setResetScreen(true);
  };

  const handleClearPress = () => {
    setCurrentValue('0');
    setPreviousValue('');
    setOperation(null);
    setResetScreen(false);
  };

  const handlePercentagePress = () => {
    setCurrentValue((parseFloat(currentValue) / 100).toString());
  };

  const handleDecimalPress = () => {
    if (resetScreen) {
      setCurrentValue('0.');
      setResetScreen(false);
    } else if (!currentValue.includes('.')) {
      setCurrentValue(currentValue + '.');
    }
  };

  const handleDeletePress = () => {
    if (currentValue.length === 1 || (currentValue.length === 2 && currentValue.startsWith('-'))) {
      setCurrentValue('0');
    } else {
      setCurrentValue(currentValue.slice(0, -1));
    }
  };

  const renderButton = (symbol, onPress, style, textStyle, isDouble = false) => (
    <TouchableOpacity
      style={[CalculatorStyles.button, style, isDouble && CalculatorStyles.buttonDouble]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {symbol === 'delete' ? (
        <Icon name="backspace-outline" size={hp('3%')} color="#fff" />
      ) : (
        <Text style={[CalculatorStyles.buttonText, textStyle]}>{symbol}</Text>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={CalculatorStyles.container}>
      
      <View style={CalculatorStyles.displayContainer}>
        <Text style={CalculatorStyles.previousValue}>
          {formatDisplayValue(previousValue)} {operation}
        </Text>
        <Text style={CalculatorStyles.currentValue} numberOfLines={1} adjustsFontSizeToFit>
          {formatDisplayValue(currentValue)}
        </Text>
      </View>

      <View style={CalculatorStyles.buttonsContainer}>
        <View style={CalculatorStyles.row}>
          {renderButton('C', handleClearPress, CalculatorStyles.specialButton, CalculatorStyles.specialButtonText)}
          {renderButton('±', () => handleOperatorPress('±'), CalculatorStyles.specialButton, CalculatorStyles.specialButtonText)}
          {renderButton('%', handlePercentagePress, CalculatorStyles.specialButton, CalculatorStyles.specialButtonText)}
          {renderButton('÷', () => handleOperatorPress('÷'), CalculatorStyles.operatorButton, CalculatorStyles.operatorButtonText)}
        </View>

        <View style={CalculatorStyles.row}>
          {renderButton('7', () => handleNumberPress('7'), CalculatorStyles.numberButton, CalculatorStyles.numberButtonText)}
          {renderButton('8', () => handleNumberPress('8'), CalculatorStyles.numberButton, CalculatorStyles.numberButtonText)}
          {renderButton('9', () => handleNumberPress('9'), CalculatorStyles.numberButton, CalculatorStyles.numberButtonText)}
          {renderButton('×', () => handleOperatorPress('×'), CalculatorStyles.operatorButton, CalculatorStyles.operatorButtonText)}
        </View>

        <View style={CalculatorStyles.row}>
          {renderButton('4', () => handleNumberPress('4'), CalculatorStyles.numberButton, CalculatorStyles.numberButtonText)}
          {renderButton('5', () => handleNumberPress('5'), CalculatorStyles.numberButton, CalculatorStyles.numberButtonText)}
          {renderButton('6', () => handleNumberPress('6'), CalculatorStyles.numberButton, CalculatorStyles.numberButtonText)}
          {renderButton('-', () => handleOperatorPress('-'), CalculatorStyles.operatorButton, CalculatorStyles.operatorButtonText)}
        </View>

        <View style={CalculatorStyles.row}>
          {renderButton('1', () => handleNumberPress('1'), CalculatorStyles.numberButton, CalculatorStyles.numberButtonText)}
          {renderButton('2', () => handleNumberPress('2'), CalculatorStyles.numberButton, CalculatorStyles.numberButtonText)}
          {renderButton('3', () => handleNumberPress('3'), CalculatorStyles.numberButton, CalculatorStyles.numberButtonText)}
          {renderButton('+', () => handleOperatorPress('+'), CalculatorStyles.operatorButton, CalculatorStyles.operatorButtonText)}
        </View>

        <View style={CalculatorStyles.row}>
          {renderButton('0', () => handleNumberPress('0'), CalculatorStyles.numberButton, CalculatorStyles.numberButtonText, true)}
          {renderButton('.', handleDecimalPress, CalculatorStyles.numberButton, CalculatorStyles.numberButtonText)}
          {renderButton('delete', handleDeletePress, CalculatorStyles.specialButton, CalculatorStyles.specialButtonText)}
          {renderButton('=', handleEqualsPress, CalculatorStyles.operatorButton, CalculatorStyles.operatorButtonText)}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Calculator;
