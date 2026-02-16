// import Child from "./Child.jsx"

// function Parent () {


//     const parentArray = [1,2,3,4,5]

//     return(
//         <>
//         <Child myArray = {parentArray}/>
//         </>
//     )
// }

// export default Parent


// Parent.js
import React, { useState } from 'react';
import Child from './Child';

const Parent = () => {
  const [arrayFromChild, setArrayFromChild] = useState([]);

  // Function to receive the array from the child component
  const receiveArray = (array) => {
    setArrayFromChild(array);
  };

  return (
    <div>
      <Child sendArrayToParent={receiveArray} />
      
      <ul>
        {arrayFromChild.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default Parent;






// import { useState } from "react";
// import Child from "./Child";

// function Parent() {
//     const [selectedValue, setSelectedValue] = useState(null);

//     const handleChildData = (data) => setSelectedValue(data);

//     return (
//         <>
//             <Child sendData={handleChildData} />
//             {selectedValue !== null && <p>Selected Value: {selectedValue}</p>}
//         </>
//     );
// }

// export default Parent;
