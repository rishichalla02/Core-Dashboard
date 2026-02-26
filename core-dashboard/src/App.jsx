import Sidebar from "./components/Sidebar";
import People from "./pages/People";
import "./styles/global.css";

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <People />
    </div>
  );
}

export default App;
