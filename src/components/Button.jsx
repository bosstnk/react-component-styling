// Start coding here

function Button(props) {
  return props.type === "primary" ? (
    <button style={{ backgroundColor: "#074EE8" }}>primary</button>
  ) : (
    <button style={{ backgroundColor: "#07A4E8" }}>secondary</button>
  );
}
export default Button;
