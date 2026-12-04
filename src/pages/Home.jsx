import { useState } from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";

function Home() {
  const [date, setDate] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const correctDate = "2026-12-04";

  function handleSubmit(e) {
    e.preventDefault();

    // const dateInputted = e.target.date.value;
    // console.log(dateInputted);

    if (date === correctDate) {
      navigate("/welcome");
      console.log("Correct date submitted!");
    } else if (date === "") {
      setError("Please enter your birthday.");
      console.log("No date submitted.");
    } else {
      setError("Incorrect date submitted.");
      console.log("Incorrect date submitted.");
    }
  }

  return (
    <div className="min-h-screen bg-blue-200 w-full font-playfair">
      <div className="w-11/12 m-auto text-center py-4 text-blue-950">
        <div>
          <p className="bg-blue-950 font-poppins rounded-xl w-[75%] text-xs text-white m-auto tracking-widest py-1">
            • OC - 1204 • BIRTHDAY CHARTER
          </p>
          <div className="pt-8">
            <h3 className="tracking-wider font-bold text-3xl">
              A little surprise for you...
            </h3>

            {/* <p className="font-poppins">Your birthday journey begins here.</p>
            <p className="font-poppins">Please keep your passport close.</p>
            <div className="w-12 h-0.5 m-auto mt-2 bg-blue-950 rounded-2xl"></div> */}
          </div>
        </div>
      </div>
      <div className="w-11/12 m-auto bg-blue-950 p-10 rounded-xl shadow-lg text-center text-white font-poppins">
        <h1 className="text-xl font-bold opacity-70">ENTER TO BOARD</h1>

        <p className=" mt-4">Your date is your key✈️</p>
        <form action="" onSubmit={handleSubmit} className="flex flex-col">
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="my-6 border p-4 rounded-lg  opacity-30"
            placeholder="PASSPORT CODE"
          />

          {error && <p className="text-red-500">{error}</p>}

          <button
            type="submit"
            className=" bg-white text-black px-6 py-3 rounded-lg hover:bg-blue-200 hover:text-blue-950 hover:cursor-pointer"
          >
            Begin Boarding
          </button>
        </form>
      </div>
    </div>
  );
}

export default Home;
