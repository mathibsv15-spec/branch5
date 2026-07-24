import InputField from "../atoms/InputField";
import Button from "../atoms/Button";

export default function SearchBar() {
  return (
    <div>
      <InputField placeholder="Search..." />
      <Button text="Search" />
    </div>
  );
}