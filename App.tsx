import React from 'react';
import { StatusBar } from 'react-native';
import Calculator from './src/components/Calculator';

const App = () => {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <Calculator />
    </>
  );
};

export default App;