import { useEffect, useState } from "react";
import AutoWriter from "./components/AutoWriter";
import Footer from "./components/Footer";
import Halo from "./components/Halo";
let datas = require(`./data.json`);

function App() {
  const [chapitre, setChapitre] = useState(0);
  const [visible, setVisible] = useState(0);
  const [data, setData] = useState(datas[0]);

  useEffect(() => {
    document.querySelector(".content").scroll({
      top: 10000,
      left: 0,
      behavior: "smooth",
    });
  }, [chapitre, visible, data]);

  return (
    <div className="App">
      <Halo></Halo>
      <div className="content">
        {data.map(
          (item, i) =>
            visible >= i && (
              <AutoWriter
                key={chapitre + "paragraphe" + i}
                content={item}
                visible={visible}
                setVisible={setVisible}
              />
            )
        )}
        {visible === data.length && <div className="margin"></div>}
      </div>
      <Footer
        data={data}
        chapitre={chapitre}
        visible={visible}
        datas={datas}
        setChapitre={setChapitre}
        setVisible={setVisible}
        setData={setData}
      ></Footer>
    </div>
  );
}

export default App;
