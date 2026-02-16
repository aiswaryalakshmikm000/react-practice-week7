import { createContext, useState } from "react";

export const dataContext = createContext();

function DataProvider({children}) {
  const [data, setData] = useState(["value1", "value2", "value3", "value4", "value5"]);

  // Function to update data, removing the first value from the array
  const updateData= () => {
    setData(d => d.slice(1))
  }

  return (<>
      <dataContext.Provider value={{ data, updateData }}> {/* passing the object */}
        {children}
      </dataContext.Provider>
    </>);
}

export default DataProvider;
