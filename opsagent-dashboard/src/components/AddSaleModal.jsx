import { useState, useEffect } from "react";

export default function AddSaleModal({ open, onClose, onSave }) {
  const [customer, setCustomer] = useState("");
  const [item, setItem] = useState("");
  const [quantity, setQuantity] = useState("");
  const [rate, setRate] = useState("");
  const [amount, setAmount] = useState(0);
  const [savedSale, setSavedSale] = useState(null);

  // Auto-calculate amount
  useEffect(() => {
    const q = Number(quantity) || 0;
    const r = Number(rate) || 0;
    setAmount(q * r);
  }, [quantity, rate]);

  if (!open) return null;

  const handleSubmit = () => {
    if (!customer || !item || !quantity || !rate) {
      alert("Please fill all fields");
      return;
    }

    const saleData = {
      customer,
      item,
      quantity: Number(quantity),
      rate: Number(rate),
      amount,
      date: new Date().toLocaleString(),
    };

    onSave(saleData);
    setSavedSale(saleData); // store for printing
  };

  const handlePrint = () => {
    if (!savedSale) return;

    const printContent = `
      <h2>Sale Receipt</h2>
      <p><strong>Customer:</strong> ${savedSale.customer}</p>
      <p><strong>Item:</strong> ${savedSale.item}</p>
      <p><strong>Quantity:</strong> ${savedSale.quantity}</p>
      <p><strong>Rate:</strong> ₹${savedSale.rate}</p>
      <p><strong>Amount:</strong> ₹${savedSale.amount}</p>
      <p><strong>Date:</strong> ${savedSale.date}</p>
      <hr />
      <p>Thank you for your purchase!</p>
    `;

    const win = window.open("", "", "width=600,height=600");
    win.document.write(`
      <html>
        <head>
          <title>Print Sale</title>
        </head>
        <body>
          ${printContent}
        </body>
      </html>
    `);
    win.document.close();
    win.print();
  };

  const handleClose = () => {
    // Reset form when closing
    setCustomer("");
    setItem("");
    setQuantity("");
    setRate("");
    setAmount(0);
    setSavedSale(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Add Sale</h2>

        <div className="space-y-4">
          {/* Customer Name */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Customer Name
            </label>
            <input
              type="text"
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter customer name"
            />
          </div>

          {/* Item Name */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Item Name
            </label>
            <input
              type="text"
              value={item}
              onChange={(e) => setItem(e.target.value)}
              className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter item name"
            />
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Quantity
            </label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter quantity"
            />
          </div>

          {/* Rate */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Rate
            </label>
            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter rate"
            />
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Amount
            </label>
            <input
              type="number"
              value={amount}
              readOnly
              className="w-full border px-4 py-2 rounded-lg bg-gray-100"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={handleClose}
            className="px-4 py-2 rounded-lg border hover:bg-gray-100"
          >
            Cancel
          </button>

          {!savedSale ? (
            <button
              onClick={handleSubmit}
              className="px-4 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600"
            >
              Save Sale
            </button>
          ) : (
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
            >
              Print Sale
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
