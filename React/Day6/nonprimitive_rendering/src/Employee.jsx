const Employee = ({ employee }) => {
  return (
    <div>
      <h2>Employee Details</h2>

      <p>Name: {employee.name}</p>
      <p>Role: {employee.role}</p>
      <p>Salary: {employee.salary}</p>
      <p>City: {employee.city}</p>
    </div>
  );
};

export default Employee;