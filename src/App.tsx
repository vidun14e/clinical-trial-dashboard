
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <Header />
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
