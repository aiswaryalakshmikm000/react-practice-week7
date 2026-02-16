import UserConsumer from "./UserConsumer";
import UserProvider from "./UserProvider";

function App() {

  return (
    <>
      <UserProvider>
        <UserConsumer />
      </UserProvider>

    </>
  );
}

export default App;
