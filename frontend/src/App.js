import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DaftarPage from "./pages/DaftarPage";
import Redirect from './components/Redirect';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
            <Redirect>
              <LoginPage />
            </Redirect>
          }
        />
        <Route path="/daftar" element={
            <Redirect>
              <DaftarPage />
            </Redirect>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;