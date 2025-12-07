const Msg = ({ message, type }) => {
  const msgStyle = {
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    color: type === "error" ? "#721c24" : "#155724",
    backgroundColor: type === "error" ? "#f8d7da" : "#d4edda",
    border: type === "error" ? "1px solid #f5c6cb" : "1px solid #c3e6cb",
  };
    return <div style={msgStyle}>{message}</div>;
};

export default Msg;