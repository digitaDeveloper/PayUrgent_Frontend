import React, { useState, useEffect } from "react";
import { getLatestCashData } from "../../service/transection";
import { toast } from "react-toastify";


const CashModal = ({ isOpen, onRequestClose, onSubmit, type, amount, cashAmounts }) => {
  const [localCashAmounts, setLocalCashAmounts] = useState({
    ...cashAmounts,
  });
  const [totalLocalCash, setTotalLocalCash] = useState(0);
  const [totalNewCash, setTotalNewCash] = useState(0);
  const [newCashAmounts, setNewCashAmounts] = useState({
    note1000: 0,
    note500: 0,
    note200: 0,
    note100: 0,
    note50: 0,
    note20: 0,
    note10: 0,
    note5: 0,
    note2: 0,
    note1: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const cashData = await getLatestCashData();
        if (cashData) {
          const parsedCashData = {
            note1000: parseInt(cashData.cashData.note1000, 10),
            note500: parseInt(cashData.cashData.note500, 10),
            note200: parseInt(cashData.cashData.note200, 10),
            note100: parseInt(cashData.cashData.note100, 10),
            note50: parseInt(cashData.cashData.note50, 10),
            note20: parseInt(cashData.cashData.note20, 10),
            note10: parseInt(cashData.cashData.note10, 10),
            note5: parseInt(cashData.cashData.note5, 10),
            note2: parseInt(cashData.cashData.note2, 10),
            note1: parseInt(cashData.cashData.note1, 10),
          };
          const _totalLocalCash =
            localCashAmounts.note1000 * 1000 +
            localCashAmounts.note500 * 500 +
            localCashAmounts.note200 * 200 +
            localCashAmounts.note100 * 100 +
            localCashAmounts.note50 * 50 +
            localCashAmounts.note20 * 20 +
            localCashAmounts.note10 * 10 +
            localCashAmounts.note5 * 5 +
            localCashAmounts.note2 * 2 +
            localCashAmounts.note1 * 1;
          setTotalLocalCash(_totalLocalCash);
          setLocalCashAmounts(parsedCashData);
          setNewCashAmounts({
            note1000: 0,
            note500: 0,
            note200: 0,
            note100: 0,
            note50: 0,
            note20: 0,
            note10: 0,
            note5: 0,
            note2: 0,
            note1: 0,
          });
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [cashAmounts, isOpen]);

  useEffect(() => {
    const _totalNewCash =
      newCashAmounts.note1000 * 1000 +
      newCashAmounts.note500 * 500 +
      newCashAmounts.note200 * 200 +
      newCashAmounts.note100 * 100 +
      newCashAmounts.note50 * 50 +
      newCashAmounts.note20 * 20 +
      newCashAmounts.note10 * 10 +
      newCashAmounts.note5 * 5 +
      newCashAmounts.note2 * 2 +
      newCashAmounts.note1 * 1;
    setTotalNewCash(_totalNewCash);
  }, [newCashAmounts]);

  const handleAmountChange = (note, value) => {
    setNewCashAmounts((prevState) => ({
      ...prevState,
      [note]: parseInt(value, 10),
    }));
  };

  const handleSubmit = () => {
    if (type === "Transfer") {
      if (totalNewCash !== amount) {
        toast.error("amount does not match");
        return;
      }
      const updatedCashAmounts = {
        noteIn1000: newCashAmounts.note1000,
        noteIn500: newCashAmounts.note500,
        noteIn200: newCashAmounts.note200,
        noteIn100: newCashAmounts.note100,
        noteIn50: newCashAmounts.note50,
        noteIn20: newCashAmounts.note20,
        noteIn10: newCashAmounts.note10,
        noteIn5: newCashAmounts.note5,
        noteIn2: newCashAmounts.note2,
        noteIn1: newCashAmounts.note1,
        note1000: localCashAmounts.note1000 - newCashAmounts.note1000,
        note500: localCashAmounts.note500 - newCashAmounts.note500,
        note200: localCashAmounts.note200 - newCashAmounts.note200,
        note100: localCashAmounts.note100 - newCashAmounts.note100,
        note50: localCashAmounts.note50 - newCashAmounts.note50,
        note20: localCashAmounts.note20 - newCashAmounts.note20,
        note10: localCashAmounts.note10 - newCashAmounts.note10,
        note5: localCashAmounts.note5 - newCashAmounts.note5,
        note2: localCashAmounts.note2 - newCashAmounts.note2,
        note1: localCashAmounts.note1 - newCashAmounts.note1,
      };

      onSubmit(updatedCashAmounts);
    } else {
      const updatedCashAmounts = {
        noteIn1000: newCashAmounts.note1000,
        noteIn500: newCashAmounts.note500,
        noteIn200: newCashAmounts.note200,
        noteIn100: newCashAmounts.note100,
        noteIn50: newCashAmounts.note50,
        noteIn20: newCashAmounts.note20,
        noteIn10: newCashAmounts.note10,
        noteIn5: newCashAmounts.note5,
        noteIn2: newCashAmounts.note2,
        noteIn1: newCashAmounts.note1,
        note1000: localCashAmounts.note1000 + newCashAmounts.note1000,
        note500: localCashAmounts.note500 + newCashAmounts.note500,
        note200: localCashAmounts.note200 + newCashAmounts.note200,
        note100: localCashAmounts.note100 + newCashAmounts.note100,
        note50: localCashAmounts.note50 + newCashAmounts.note50,
        note20: localCashAmounts.note20 + newCashAmounts.note20,
        note10: localCashAmounts.note10 + newCashAmounts.note10,
        note5: localCashAmounts.note5 + newCashAmounts.note5,
        note2: localCashAmounts.note2 + newCashAmounts.note2,
        note1: localCashAmounts.note1 + newCashAmounts.note1,
      };
      onSubmit(updatedCashAmounts);
    }

    onRequestClose();
  };

  return (
    <div className={`modal ${isOpen ? "show d-block" : ""}`} tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Cash Available</h5>
            <button
              type="button"
              className="btn-close"
              onClick={onRequestClose}
            ></button>
          </div>
          <div className="modal-body">
            <div className="row">
              <div className="col-md-6">
                <h6>Current Amounts</h6>
                <ul>
                  {Object.entries(localCashAmounts).map(([note, amount]) => (
                    <li key={note}>
                      ₹{note.split("note")[1]} : {amount}
                    </li>
                  ))}
                  <li>Total Amount : ₹{totalLocalCash}</li>
                </ul>
              </div>
              <div className="col-md-6">
                <h6>Add New Amounts</h6>
                {Object.keys(newCashAmounts).map((note) => (
                  <div key={note} className="mb-3">
                    <input
                      type="number"
                      className="form-control"
                      placeholder={`₹${note.split("note")[1]}`}
                      value={newCashAmounts[note]}
                      onChange={(e) =>
                        handleAmountChange(note, e.target.value)
                      }
                    />
                  </div>
                ))}
                <p>Total New Cash: ₹{totalNewCash}</p>
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSubmit}
            >
              Submit
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onRequestClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CashModal;
