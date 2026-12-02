
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";

function App() {
  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <Header />
      </main>
    </div>
  );
}

export default App;
