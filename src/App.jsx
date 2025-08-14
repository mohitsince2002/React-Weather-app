
import './App.css'
import Weather from './component/Weather'
import ContectCard from './component/ContectCard'
import 'bootstrap/dist/css/bootstrap.min.css';
import Greeting from './component/Greeting';



function App() {

  // const contacts = [
  //   {
  //     name: "Alice Johnson",
  //     email: "alice.johnson@example.com",
  //     phone: "555-1234",
  //     address: "123 Maple Street, Springfield"
  //   },
  //   {
  //     name: "Bob Smith",
  //     email: "bob.smith@example.com",
  //     phone: "555-5678",
  //     address: "456 Oak Avenue, Metropolis"
  //   },
  //   {
  //     name: "Charlie Brown",
  //     email: "charlie.brown@example.com",
  //     phone: "555-8765",
  //     address: "789 Pine Road, Gotham"
  //   }
  // ];

  return (
    <>

    {/* <ContectCard contacts = {contacts} /> */}

    <Greeting   />

    </>
  )
}

export default App
