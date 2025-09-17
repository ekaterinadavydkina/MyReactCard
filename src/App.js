import React from 'react';
import Card from './components/Card/Card';
import myImage from './assets/images/square_1280_5f036b4299b62d6234fcb7ac88075144.jpg'; 

function App() {
  return (
    <div className='App'>
      <Card 
        title="Ilon Mask"
        imageSrc={myImage}  
        description="Основатель, генеральный директор и главный инженер компании SpaceX."
        buttonText="Go"
      />
    </div>
  );
}

export default App;