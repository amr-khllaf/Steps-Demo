import DateCounter from "./Components/DateCounter/DateCounter";
import Steps from "./Components/Steps/Steps";

export default function App() {
  return (
    <>
      <Steps />
      <div
        className="m-5 w-50 mx-auto bg-secondary  "
        style={{ height: "2px" }}
      />
      <DateCounter />
    </>
  );
}
