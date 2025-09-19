import Componente_navebar from "./components/Componente_navebar";
import Footer from "./components/Footer";
import Landind from "./components/Landind";

function App() {
  return (
    <main>
      <Componente_navebar />
      <div className="flex flex-col min-h-screen justify-between">
        <button className="btn btn-error">asdasd</button>
        <Footer />
      </div>
    </main>
  );
}

export default App;
