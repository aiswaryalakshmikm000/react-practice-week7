

// function Child ({myArray}) {
//     return(
//         <>
//         <ul>
//         {
//             myArray.map((val,index) => 
//             <li key={index}> {val} </li>
//             )
//         }
//         </ul>
        
//         </>
//     )
// }

// export default Child





// Child.js
import React from 'react';

const Child = ({ sendArrayToParent }) => {
  const array = [10, 20, 30, 40, 50];

  // Send the array to the parent component
  sendArrayToParent(array);

  return (
    <div>
      <h2>Child Component</h2>
      <p>Array has been sent to the parent.</p>
    </div>
  );
};

export default Child;








// function Child({ sendData }) {
//     const myArray = [10, 20, 30, 40, 50];

//     return (
//         <ul>
//             {myArray.map((val, index) => (
//                 <li key={index} onClick={() => sendData(val)}>
//                     {val}
//                 </li>
//             ))}
//         </ul>
//     );
// }

// export default Child;
