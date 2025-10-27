import React from "../React";
import { useState } from "react";
import "./style.css";

function AutoWriter({ content, visible, setVisible }) {
  const [text, setText] = useState("");
  const [started, setStarted] = useState(false);
  const handleGenerate = () => {
    if (started) {
      return;
    }
    setStarted(true);
    let i = -1;
    (function loop() {
      if (i !== -1) {
        document.addEventListener("keydown", () => {
          setText(content.texte);
          i = content.texte.length - 2;
        });
        document.addEventListener("click", () => {
          setText(content.texte);
          i = content.texte.length - 2;
        });
      }

      setTimeout(() => {
        i++;
        setText((prev) => prev + content.texte[i]);
        window.scroll({
          top: 100000,
          left: 0,
          behavior: "smooth",
        });

        if (i !== content.texte.length - 1) {
          loop();
        } else {
          setText(content.texte);
          setVisible(visible + 1);
        }
      }, randomSpeed(1, 30));
      document.removeEventListener("keydown", () => {
        setText(content.texte);
        i = content.texte.length - 2;
      });
      document.removeEventListener("click", () => {
        setText(content.texte);
        i = content.texte.length - 2;
      });
    })();
  };

  const randomSpeed = (min, max) => {
    return Math.floor(Math.random() * (max - min) + min);
  };

  handleGenerate();

  function screen(e) {
    e.target.classList.toggle("focus");
    document.body.classList.toggle("fixed");
  }

  return (
    <div className={content.image ? "autoWritter withPic" : "autoWritter"}>
      <div className="texte">
        {content.title && <h2>{content.title}</h2>}
        <div className="textarea">
          <React />
          <p>{text}</p>
        </div>
        {content.lien && (
          <a
            className="link"
            target="blank"
            rel="noopener noreferrer"
            href={content.lien}
          >
            {content.lien}
          </a>
        )}
      </div>
      {content.image && (
        <img
          src={content.image}
          onClick={(e) => screen(e)}
          alt="illustration"
          className="illustration"
        />
      )}
    </div>
  );
}

export default AutoWriter;
