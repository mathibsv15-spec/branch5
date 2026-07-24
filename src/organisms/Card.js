import Heading from "../atoms/Heading";
import SearchBar from "../molecules/SearchBar";

export default function Card() {
  return (
    <div
      style={{
        border: "1px solid black",
        padding: "20px",
        width: "300px",
      }}
    >
      <Heading title="Student Details" />
      <SearchBar />
    </div>
  );
}