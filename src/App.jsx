import Contacts from "./components/Contacts";
import Header from "./components/Header";
import UserProvider from "./context/UserContext";

function App() {
  return (
    <>
      <UserProvider>
        <Header />
        <Contacts />
      </UserProvider>
    </>
  );
}

export default App;
