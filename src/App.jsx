import Header from "./components/Header";
import Input from "./components/Input";
import Map from "./components/Map";
import PopularDestinations from "./components/PopularDestinations";
import Tooltip from "./components/Tooltip";
import { FlightProvider } from "./contexts/FlightContext";
function App() {
  return (
    <FlightProvider>
      <Header />
      <Input />
      <Tooltip />
      <Map />
      <PopularDestinations />
    </FlightProvider>
  );
}

export default App;
