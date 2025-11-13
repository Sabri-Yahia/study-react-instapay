import { useEffect, useState } from "react";

export default function App() {
  const [transctions, SetTransctions] = useState(
    JSON.parse(localStorage.getItem("transction")) || []
  );
  const [showTransctions, setShowTransctions] = useState(false);
  const [balance, setBalance] = useState(5000);
  const [showBalance, setShowBAlance] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const handleTransction = (type) => {
    if (type === "withdraw" && inputValue > balance) {
      alert("the amount is bigger than your balance");
      setInputValue("");
      return;
    }
    if (inputValue === "") return;
    const newBalance =
      type === "deposit" ? balance + inputValue : balance - inputValue;
    setBalance(newBalance);
    setInputValue("");
    let newTransction = {
      BalanceBefore: balance,
      Amount: inputValue,
      Type: type,
      BalanceAfter: newBalance,
      Date: new Date().toLocaleString(),
    };
    SetTransctions([...transctions, newTransction]);
  };
  useEffect(() => {
    localStorage.setItem("transction", JSON.stringify(transctions));
  }, [transctions]);
  return (
    <section className="py-4">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex justify-center text-center">
          <div className="w-[800px] p-4 flex flex-col gap-6">
            <h1 className="text-2xl font-medium">
              Your Balance is: {showBalance ? balance : "*****"}
            </h1>
            <div className="flex justify-center items-center gap-4">
              <button
                className={`btn ${
                  showBalance ? "btn-warning" : "btn-primary"
                } w-[180px] text-[18px]`}
                onClick={() => setShowBAlance(!showBalance)}
              >
                {showBalance ? "Hide Balance" : "Show Balance"}
              </button>
              <button
                className={`btn w-[180px] text-[18px] ${
                  showTransctions ? "btn-neutral" : "btn-info"
                }`}
                onClick={() => setShowTransctions(!showTransctions)}
              >
                {showTransctions ? "Hide Transctions" : "Show Transctions"}
              </button>
            </div>
            <div className="flex flex-col justify-center items-center gap-4">
              {showBalance && (
                <>
                  <input
                    value={inputValue}
                    onChange={(e) => setInputValue(+e.target.value)}
                    type="number"
                    placeholder="Enter the amount"
                    className="input"
                  />

                  <div className="flex gap-4">
                    <button
                      className="btn btn-success w-[100px]"
                      onClick={() => handleTransction("deposit")}
                    >
                      Deposit
                    </button>
                    <button
                      className="btn btn-error w-[100px]"
                      onClick={() => handleTransction("withdraw")}
                    >
                      Withdraw
                    </button>
                  </div>
                </>
              )}
            </div>
            {showTransctions &&
              (transctions.length ? (
                <table className="table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Balance Before</th>
                      <th>Amount</th>
                      <th>Type</th>
                      <th>Balance After</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transctions.map((el, index) => {
                      return (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>{el.BalanceBefore}</td>
                          <td>{el.Amount}</td>
                          <td>
                            <button
                              className={`btn ${
                                el.Type === "deposit"
                                  ? "btn-success"
                                  : "btn-error"
                              } w-[100px]`}
                            >
                              {el.Type}
                            </button>
                          </td>
                          <td>{el.BalanceAfter}</td>
                          <td>{el.Date}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : (
                <div className="flex justify-center items-center">
                  <h2 className="text-red-500 font-medium text-2xl">
                    there are no transctions
                  </h2>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
