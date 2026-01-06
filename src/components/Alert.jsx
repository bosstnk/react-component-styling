// Start coding here
import error_img from "../assets/error.png";
import warning_img from "../assets/warning.png";
import info_img from "../assets/info.png";
import success_img from "../assets/success.png";

function Alert({ type, message }) {
  const styles = {
    error: { bg: "#F9C8C8", icon: error_img },
    warning: { bg: "#F9D9C8", icon: warning_img },
    info: { bg: "#F9EBC8", icon: info_img },
    success: { bg: "#CEF7CD", icon: success_img },
  };

  return (
    <div
      style={{
        backgroundColor: styles[type].bg,
        width: "650px",
        height: "76px",
        borderRadius: "10px",
        display: "flex",
        alignItems: "center",
        padding: "0 24px",
        gap: "16px",
        boxSizing: "border-box",
        margin: "16px",
      }}
    >
      <img
        src={styles[type].icon}
        alt={`${type} icon`}
        style={{
          width: "24px",
          height: "24px",
        }}
      />
      <span
        style={{
          fontWeight: 700,
          fontSize: "20px",
          lineHeight: "100%",
          letterSpacing: "0px",
          color: "#444444",
        }}
      >
        {message}
      </span>
    </div>
  );
}

export default Alert;
