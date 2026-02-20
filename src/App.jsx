import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./Routes";
import "./App.css";
 

function App() {
  return (
    
    <Router>
      <AppRoutes />
      
    </Router>
     
  );
}

export default App;





// import React, { useState } from 'react'
 
// import "./App.css";
// function App() {
// const [count, setCount]=useState(0);


//   return (
//     <div>
//       <button onClick={()=>setCount(count+1)}>click+1</button>
//       <button onClick={()=>{if(count>0){setCount(count-1)}}}>click-1</button>
//       <h1>{count}</h1>
     
//     </div>
//   )
// }

// export default App
 
// import "./App.css";
 
 

