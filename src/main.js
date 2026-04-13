import "./style.css";
import { fetchData } from "./data.js";

async function loadData() {
  const data = await fetchData();
  console.log(data);
}

loadData();
