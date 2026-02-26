import Parent from "./components/Parent";

function App() {
  const name = "Maheshwari";

  return (
    <div>
      <h1>Props Drilling Example</h1>
      <Parent name={name} />
    </div>
  );
}

export default App;