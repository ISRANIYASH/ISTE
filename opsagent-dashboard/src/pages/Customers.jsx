import { useState } from "react";

export default function UpdateCustomer() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    // Name validation (letters and spaces only)
    if (!/^[A-Za-z\s]+$/.test(name)) {
      newErrors.name = "Name should contain letters only";
    }

    // Mobile validation (10 digits only)
    if (!/^[0-9]{10}$/.test(mobile)) {
      newErrors.mobile = "Mobile number must be 10 digits";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      alert("Customer updated successfully!");
      console.log({ name, mobile });

      // Reset form
      setName("");
      setMobile("");
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md w-full max-w-md">
      <h2 className="text-xl font-semibold mb-4">
        Update Customer
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Customer Name */}
        <div>
          <label className="block mb-1 text-sm">Customer Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) =>
              setName(e.target.value.replace(/[^A-Za-z\s]/g, ""))
            }
            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Enter name"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">
              {errors.name}
            </p>
          )}
        </div>

        {/* Mobile Number */}
        <div>
          <label className="block mb-1 text-sm">Mobile Number</label>
          <input
            type="text"
            value={mobile}
            maxLength={10}
            onChange={(e) =>
              setMobile(e.target.value.replace(/[^0-9]/g, ""))
            }
            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Enter 10 digit mobile"
          />
          {errors.mobile && (
            <p className="text-red-500 text-sm mt-1">
              {errors.mobile}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          Update
        </button>

      </form>
    </div>
  );
}
