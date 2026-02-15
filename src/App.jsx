import { BrowserRouter, Route } from "react-router-dom";
import { Routes } from "react-router-dom";
import { navigators } from "./routes/Navigators/Navigator";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {navigators.map((items, index) => (
            <Route key={index} path={items.path} element={items.element} />
          ))}
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
