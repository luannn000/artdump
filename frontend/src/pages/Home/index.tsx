import { MouseLeft, MouseRight } from "lucide-react";
import { useCallback, useState } from "react";
import { useNavigate } from "react-router";

import "./styles.css";

function Home() {
  let navigate = useNavigate();
  const [code, setCode] = useState<string>("");

  const isTouchDevice =
    "ontouchstart" in window || navigator.maxTouchPoints > 0;

  const onSubmit = useCallback(() => {
    navigate(`/${code}`);
  }, [code]);

  return (
    <main id="content">
      <h1 id="title">ArtDump</h1>

      <div id="code-div">
        <label htmlFor="code">Code:</label>
        <input
          type="text"
          id="code"
          name="code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <input type="submit" id="submit" value="Join" onClick={onSubmit} />
      </div>

      {!isTouchDevice && (
        <div id="instructions">
          <span className="instructions-text">
            <MouseLeft />
            <span>Draw</span>
          </span>
          <span className="instructions-text">
            <MouseRight />
            <span>Erase</span>
          </span>
        </div>
      )}
    </main>
  );
}

export default Home;
