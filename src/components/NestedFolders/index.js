import data from "./data";
import Folder from "./Folder";

export default function Main() {
  return (
    <div className="App">
      <Folder data={data} />
    </div>
  );
}