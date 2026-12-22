import Employee from "./Employee";

const App = () => {
  const employee = {
    name: "Sonia",
    role: "Web Developer",
    salary: 25000,
    city: "Chennai"
  };

  return (
    <div>
      <Employee employee={employee} />
    </div>
  );
};

export default App;