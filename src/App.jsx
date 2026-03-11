import "./App.css";
import Header from "./components/header";
import Footer from "./components/footer";
import Main from "./components/main";
import NoteList from "./components/noteList";

function App() {
  return (
    <div>
      <Header />
      <Main>
        <NoteList />
      </Main>
      <Footer />
    </div>
  );
}

export default App;
