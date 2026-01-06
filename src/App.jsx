import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button type="primary"></Button>
        <Button type="secondary"></Button>
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert type ="error" message="This is error alert box"></Alert>
        <Alert type ="warning" message="This is warning alert box"></Alert>
        <Alert type ="info" message="This is info alert box"></Alert>
        <Alert type ="success" message="This is success alert box"></Alert>
      </div>
    </div>
  );
}

export default App;
