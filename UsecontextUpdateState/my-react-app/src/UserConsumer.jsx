import { UserContext } from "./UserProvider";
import { useContext, useState } from "react";

const UserConsumer = () => {

  const { user, userUpdate } = useContext(UserContext);
  const [newName, setNewName] = useState ("")

  const handleUpdate = () => {
    userUpdate(newName)
  }
  const handleType = (e) => {
    setNewName(e.target.value) //onChange.value
  }

  return (

    <div>

      <h2>Current user: {user.name}</h2>
      <input type="text" onChange={(e) => handleType(e)} value={newName} />
      <button onClick={handleUpdate}>Update Name</button>

    </div>
  );

};

export default UserConsumer;
