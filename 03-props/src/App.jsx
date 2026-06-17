import React from "react";
import Card from './components/Card'
const App = () => {
  return (
    <div className="parent">
      <Card user = 'Amar' age = {24} btnName = 'Abtn'/>
      <Card user = 'Ankit' age = {22}  btnName = 'Abn'/>
      
    </div>
  );
};

export default App;
