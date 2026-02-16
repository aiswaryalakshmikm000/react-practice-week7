import { useContext } from "react";
import { ThemeContext } from "./ThemeProvider";

function ThemedComponent() {

    // allows components to access the theme state.
    const { theme, toggleTheme } = useContext(ThemeContext); 

  return (<>
      <div
        style={{
          background: theme === "light" ? "#fff" : "#333",
          color: theme === "light" ? "#000" : "#fff",
          padding: "20px",
          textAlign: "center",
        }}>

        <button onClick={toggleTheme}>
          {theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
        </button>

      </div>
    </>);
}

export default ThemedComponent;
