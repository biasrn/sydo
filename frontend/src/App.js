import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import redirect from './components/redirect';
import RedirectRole from "./components/redirect";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
            <redirect>
              <LoginPage />
            </redirect>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;