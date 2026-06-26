import { useState } from "react";
import {
  FiCreditCard,
  FiDollarSign,
  FiCheckCircle,
  FiClock,
} from "react-icons/fi";

function Payments() {
  const [payments, setPayments] = useState(
    JSON.parse(localStorage.getItem("payments")) || []
  );

  const [amount, setAmount] = useState("");

  const makePayment = () => {
    if (!amount) return;

    const newPayment = {
      id: Date.now(),
      amount,
      date: new Date().toLocaleDateString(),
      status: "Paid",
      transactionId:
        "TXN" + Math.floor(Math.random() * 1000000),
    };

    const updated = [newPayment, ...payments];

    setPayments(updated);

    localStorage.setItem(
      "payments",
      JSON.stringify(updated)
    );

    setAmount("");
  };

  const totalPaid = payments.reduce(
    (total, payment) => total + Number(payment.amount),
    0
  );

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Payments
        </h1>

        <p className="text-gray-500">
          Manage maintenance bill payments
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-5">

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">
            Total Payments
          </p>

          <h2 className="text-4xl font-bold text-blue-600 mt-2">
            {payments.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">
            Total Paid
          </p>

          <h2 className="text-4xl font-bold text-green-600 mt-2">
            ₹{totalPaid}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">
            Current Due
          </p>

          <h2 className="text-4xl font-bold text-red-500 mt-2">
            ₹2500
          </h2>
        </div>

      </div>

      {/* Payment Form */}
      <div className="bg-white p-6 rounded-2xl shadow-sm">

        <div className="flex items-center gap-3 mb-5">
          <FiCreditCard size={22} />

          <h2 className="text-xl font-bold">
            Make Payment
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="number"
            placeholder="Enter Amount"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value)
            }
            className="border p-3 rounded-xl"
          />

          <button
            onClick={makePayment}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl"
          >
            Pay Now
          </button>

        </div>

      </div>

      {/* Payment History */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

        <div className="p-5 border-b">
          <h2 className="text-xl font-bold">
            Payment History
          </h2>
        </div>

        {payments.length > 0 ? (

          <table className="w-full">

            <thead className="bg-slate-100">
              <tr>
                <th className="p-4 text-left">
                  Transaction ID
                </th>

                <th className="p-4 text-left">
                  Amount
                </th>

                <th className="p-4 text-left">
                  Date
                </th>

                <th className="p-4 text-left">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>

              {payments.map((payment) => (
                <tr
                  key={payment.id}
                  className="border-b"
                >
                  <td className="p-4">
                    {payment.transactionId}
                  </td>

                  <td className="p-4">
                    ₹{payment.amount}
                  </td>

                  <td className="p-4">
                    {payment.date}
                  </td>

                  <td className="p-4">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm flex items-center gap-1 w-fit">
                      <FiCheckCircle />
                      {payment.status}
                    </span>
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        ) : (

          <div className="py-16 text-center">

            <FiDollarSign className="text-6xl text-gray-300 mx-auto mb-4" />

            <h2 className="text-xl font-semibold">
              No Payments Yet
            </h2>

            <p className="text-gray-500 mt-2">
              Make your first maintenance payment.
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default Payments;