import GrandChild from "./GrandChild";

function Child({ name }) {
  console.log("Child received:", name);

  return (
    <div>
      <h3>Child Component</h3>
      <GrandChild name={name} />
    </div>
  );
}

export default Child;