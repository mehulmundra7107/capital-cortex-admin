import { Routes, Route, Navigate } from "react-router-dom";
import { mainRoute } from "./routes";

function App() {
  return (
    <>
      <Routes>
        {mainRoute.map((route, index) => {
          return (
            <Route
              key={index}
              path={route.path}
              element={<route.component />}
            />
          );
        })}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;
