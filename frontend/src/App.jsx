import { useEffect } from "react";
import axios from "axios";

function App() {

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/")
      .then(res => console.log(res.data));
  }, []);

  return <h1>My Ecommerce Website</h1>;
}

export default App;