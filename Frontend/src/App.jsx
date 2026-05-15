import { BrowserRouter, Routes, Route } from "react-router-dom";

import FormPage from "./components/FormPage";
import DataPage from "./components/DataPage";

function App() {
  return (
    <BrowserRouter>
      <nav className="bg-black text-white p-4 flex gap-4">
        <a href="/">Form</a>
        <a href="/data">View Data</a>
      </nav>
      <Routes>
        <Route path="/" element={<FormPage />} />

        <Route path="/data" element={<DataPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
