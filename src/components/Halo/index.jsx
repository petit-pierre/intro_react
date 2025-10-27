import { useEffect } from "react";
import "./style.css";

function Halo() {
  useEffect(() => {
    document.addEventListener("mousemove", (e) => {
      document.documentElement.style.setProperty("--mouse-x", e.clientX + "px");
      document.documentElement.style.setProperty(
        "--mouse-y",
        e.clientY + window.scrollY + "px"
      );
    });

    document.addEventListener("scroll", (e) => {
      document.onmouseover = function (e) {
        document.documentElement.style.setProperty(
          "--mouse-x",
          e.clientX + "px"
        );
        document.documentElement.style.setProperty(
          "--mouse-y",
          e.clientY + window.scrollY + "px"
        );
      };
    });
  }, []);

  return <div className="halo"></div>;
}

export default Halo;
