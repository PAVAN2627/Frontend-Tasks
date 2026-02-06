import { useState } from "react";

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    age: "",
    email: "",
    dateOfBirth: "",
    moreThanOnePerson: false,
    hasCoughOrCold: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Form submitted!");
  };

  const handleReset = () => {
    setFormData({
      firstName: "",
      lastName: "",
      age: "",
      email: "",
      dateOfBirth: "",
      moreThanOnePerson: false,
      hasCoughOrCold: false,
    });
  };

  return (
    <div className="dhaba-form-box max-w-sm mx-auto">
      <h2 className="text-primary font-bold text-center text-lg mb-4 underline">
        PLEASE REGISTER HERE
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="dhaba-label block">First Name:</label>
          <input
            type="text"
            name="firstName"
            placeholder="Enter Your First Name"
            value={formData.firstName}
            onChange={handleChange}
            className="dhaba-input w-full"
          />
        </div>

        <div>
          <label className="dhaba-label block">Last Name:</label>
          <input
            type="text"
            name="lastName"
            placeholder="Enter Your Last Name"
            value={formData.lastName}
            onChange={handleChange}
            className="dhaba-input w-full"
          />
        </div>

        <div>
          <label className="dhaba-label block">Your Age:</label>
          <input
            type="text"
            name="age"
            placeholder="Enter Your Age"
            value={formData.age}
            onChange={handleChange}
            className="dhaba-input w-full"
          />
        </div>

        <div>
          <label className="dhaba-label block">Email:</label>
          <input
            type="email"
            name="email"
            placeholder="My Email"
            value={formData.email}
            onChange={handleChange}
            className="dhaba-input w-full"
          />
        </div>

        <div>
          <label className="dhaba-label block">Date of birth:</label>
          <select
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            className="dhaba-input w-full"
          >
            <option value="">Select</option>
            <option value="jan">January</option>
            <option value="feb">February</option>
            <option value="mar">March</option>
            <option value="apr">April</option>
            <option value="may">May</option>
            <option value="jun">June</option>
            <option value="jul">July</option>
            <option value="aug">August</option>
            <option value="sep">September</option>
            <option value="oct">October</option>
            <option value="nov">November</option>
            <option value="dec">December</option>
          </select>
        </div>

        <div className="text-center">
          <label className="text-primary text-sm">Are You more than one person?</label>
          <div className="flex justify-center mt-1">
            <input
              type="checkbox"
              name="moreThanOnePerson"
              checked={formData.moreThanOnePerson}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="text-center">
          <label className="text-accent text-sm">Do You have cough or cold?</label>
          <div className="flex justify-center mt-1">
            <input
              type="checkbox"
              name="hasCoughOrCold"
              checked={formData.hasCoughOrCold}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="text-center space-y-2 pt-2">
          <p className="text-primary text-sm">Click Here</p>
          <button
            type="submit"
            className="bg-secondary text-secondary-foreground border border-foreground px-4 py-1 text-sm"
          >
            Submit
          </button>
          
          <p className="text-primary text-sm mt-2">Reset</p>
          <button
            type="button"
            onClick={handleReset}
            className="bg-secondary text-secondary-foreground border border-foreground px-4 py-1 text-sm"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegistrationForm;
