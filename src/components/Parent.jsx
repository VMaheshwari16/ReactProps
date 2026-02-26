import Child from "./Child";

function Parent({ name }) {
  console.log("Parent received:", name);

  return (
    <div>
      <h2>Parent Component</h2>
      <Child name={name} />
    </div>
  );
}

export default Parent;