import "./style.css";

function Footer({
  data,
  chapitre,
  visible,
  datas,
  setChapitre,
  setVisible,
  setData,
}) {
  function next() {
    if (visible === data.length) {
      setVisible(0);
      const nextIndex = chapitre + 1;
      setChapitre(nextIndex);
      setData(datas[nextIndex]);
    }
  }
  function previous() {
    if (visible === data.length) {
      setVisible(0);
      const nextIndex = chapitre - 1;
      setChapitre(nextIndex);
      setData(datas[nextIndex]);
    }
  }
  return (
    <div>
      <div className="blur"></div>
      <footer>
        {visible === data.length && chapitre > 0 ? (
          <button
            className="clear previous"
            onClick={() => {
              previous();
            }}
            onKeyDown={(evt) => {
              evt.preventDefault();
            }}
          >
            Previous
          </button>
        ) : (
          <button
            className="previous blured"
            onKeyDown={(evt) => {
              evt.preventDefault();
            }}
          >
            Previous
          </button>
        )}
        {visible === data.length && chapitre < datas.length - 1 ? (
          <button
            className="clear next"
            onClick={() => {
              next();
            }}
            onKeyDown={(evt) => {
              evt.preventDefault();
            }}
          >
            Suivant
          </button>
        ) : (
          <button
            className="next blured"
            onKeyDown={(evt) => {
              evt.preventDefault();
            }}
          >
            Suivant
          </button>
        )}
      </footer>
    </div>
  );
}

export default Footer;
