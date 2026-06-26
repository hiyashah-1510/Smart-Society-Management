import { useState } from "react";

import {
FiDollarSign,
FiSearch,
FiPlus,
FiTrash2,
FiCheckCircle,
FiFileText,
} from "react-icons/fi";

function Billing() {
const [search, setSearch] = useState("");

const [bills, setBills] = useState([
{
id: 1,
flatNumber: "A-101",
residentName: "Rahul Shah",
amount: 2500,
dueDate: "2026-06-30",
status: "Pending",
},
{
id: 2,
flatNumber: "B-203",
residentName: "Priya Patel",
amount: 2500,
dueDate: "2026-06-30",
status: "Paid",
},
]);

const [formData, setFormData] = useState({
flatNumber: "",
residentName: "",
amount: "",
dueDate: "",
});

const generateBill = (e) => {
e.preventDefault();

```
const newBill = {
  id: Date.now(),
  ...formData,
  status: "Pending",
};

setBills([...bills, newBill]);

setFormData({
  flatNumber: "",
  residentName: "",
  amount: "",
  dueDate: "",
});
```

};

const markPaid = (id) => {
setBills(
bills.map((bill) =>
bill.id === id
? { ...bill, status: "Paid" }
: bill
)
);
};

const deleteBill = (id) => {
setBills(
bills.filter(
(bill) => bill.id !== id
)
);
};

const filteredBills = bills.filter(
(bill) =>
bill.flatNumber
.toLowerCase()
.includes(search.toLowerCase()) ||
bill.residentName
.toLowerCase()
.includes(search.toLowerCase())
);

const totalRevenue = bills
.filter((bill) => bill.status === "Paid")
.reduce(
(total, bill) =>
total + Number(bill.amount),
0
);

const pendingBills = bills.filter(
(bill) => bill.status === "Pending"
).length;

return ( <div className="space-y-6">

  <div className="flex justify-between items-center">
    <div>
      <h1 className="text-3xl font-bold">
        Billing Management
      </h1>

      <p className="text-gray-500">
        Manage maintenance bills
      </p>
    </div>
  </div>

  <div className="grid md:grid-cols-4 gap-5">

    <div className="bg-white p-5 rounded-2xl shadow">
      <p>Total Revenue</p>

      <h2 className="text-3xl font-bold text-green-600">
        ₹{totalRevenue}
      </h2>
    </div>

    <div className="bg-white p-5 rounded-2xl shadow">
      <p>Pending Bills</p>

      <h2 className="text-3xl font-bold text-yellow-500">
        {pendingBills}
      </h2>
    </div>

    <div className="bg-white p-5 rounded-2xl shadow">
      <p>Paid Bills</p>

      <h2 className="text-3xl font-bold text-blue-600">
        {
          bills.filter(
            (b) => b.status === "Paid"
          ).length
        }
      </h2>
    </div>

    <div className="bg-white p-5 rounded-2xl shadow">
      <p>Total Bills</p>

      <h2 className="text-3xl font-bold">
        {bills.length}
      </h2>
    </div>

  </div>

  <div className="bg-white p-6 rounded-2xl shadow">

    <h2 className="text-xl font-bold mb-4">
      Generate Bill
    </h2>

    <form
      onSubmit={generateBill}
      className="grid md:grid-cols-2 gap-4"
    >

      <input
        type="text"
        placeholder="Flat Number"
        value={formData.flatNumber}
        onChange={(e) =>
          setFormData({
            ...formData,
            flatNumber: e.target.value,
          })
        }
        className="border p-3 rounded-xl"
        required
      />

      <input
        type="text"
        placeholder="Resident Name"
        value={formData.residentName}
        onChange={(e) =>
          setFormData({
            ...formData,
            residentName: e.target.value,
          })
        }
        className="border p-3 rounded-xl"
        required
      />

      <input
        type="number"
        placeholder="Amount"
        value={formData.amount}
        onChange={(e) =>
          setFormData({
            ...formData,
            amount: e.target.value,
          })
        }
        className="border p-3 rounded-xl"
        required
      />

      <input
        type="date"
        value={formData.dueDate}
        onChange={(e) =>
          setFormData({
            ...formData,
            dueDate: e.target.value,
          })
        }
        className="border p-3 rounded-xl"
        required
      />

      <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl flex items-center justify-center gap-2 md:col-span-2">
        <FiPlus />
        Generate Bill
      </button>

    </form>

  </div>

  <div className="bg-white p-4 rounded-2xl shadow">
    <div className="flex items-center gap-3">
      <FiSearch />

      <input
        type="text"
        placeholder="Search bills..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="w-full outline-none"
      />
    </div>
  </div>

  <div className="bg-white rounded-2xl shadow overflow-hidden">

    <table className="w-full">

      <thead className="bg-slate-100">
        <tr>
          <th className="p-4 text-left">
            Flat
          </th>

          <th className="p-4 text-left">
            Resident
          </th>

          <th className="p-4 text-left">
            Amount
          </th>

          <th className="p-4 text-left">
            Due Date
          </th>

          <th className="p-4 text-left">
            Status
          </th>

          <th className="p-4 text-left">
            Action
          </th>
        </tr>
      </thead>

      <tbody>

        {filteredBills.length > 0 ? (
          filteredBills.map(
            (bill) => (
              <tr
                key={bill.id}
                className="border-b"
              >

                <td className="p-4">
                  {bill.flatNumber}
                </td>

                <td className="p-4">
                  {bill.residentName}
                </td>

                <td className="p-4">
                  ₹{bill.amount}
                </td>

                <td className="p-4">
                  {bill.dueDate}
                </td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      bill.status ===
                      "Paid"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {bill.status}
                  </span>
                </td>

                <td className="p-4 flex gap-2">

                  {bill.status ===
                    "Pending" && (
                    <button
                      onClick={() =>
                        markPaid(
                          bill.id
                        )
                      }
                      className="bg-green-500 text-white px-3 py-2 rounded-lg"
                    >
                      <FiCheckCircle />
                    </button>
                  )}

                  <button
                    onClick={() =>
                      deleteBill(
                        bill.id
                      )
                    }
                    className="bg-red-500 text-white px-3 py-2 rounded-lg"
                  >
                    <FiTrash2 />
                  </button>

                </td>

              </tr>
            )
          )
        ) : (
          <tr>
            <td
              colSpan="6"
              className="text-center py-16"
            >
              <FiFileText className="text-6xl text-gray-300 mx-auto mb-3" />

              <h2 className="text-xl font-semibold">
                No Bills Found
              </h2>
            </td>
          </tr>
        )}

      </tbody>

    </table>

  </div>

</div>

);
}

export default Billing;
