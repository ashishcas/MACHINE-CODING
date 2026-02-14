import React, { useState } from 'react';
// import Dice from '../Dice';
// import Button from '../Button';

const DiceRoller = () => {
  const [diceValues, setDiceValues] = useState([1, 1]);


  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      {/* <h1 className="text-4xl font-bold mb-8">Dice Roller</h1>
      <div className="flex space-x-4 mb-8">
        {diceValues.map((value, index) => (
          <Dice key={index} value={value} />
        ))}
      </div>
      <Button onClick={() => {}}>Roll Dice</Button> */}
    </div>
  );
};

export default DiceRoller;
