import { Link } from "react-router-dom";
import "../App.css";
import him from "../images/himm.jpg";

function Welcome() {
  return (
    <div className="min-h-screen bg-blue-200 w-full font-poppins text-blue-950 py-5">
      <div className="w-[95%] pl-5">
        <p className="text-xs font-bold">TO THE ONE I LOVE</p>
        <h1 className="py-3 text-3xl leading-10 font-bold">
          Happy Birthday, <br />
        </h1>
        <p>Dear Husband and Loving Father</p>
        <div className="bg-white rounded-lg my-3">
          <img src={him} alt="image" className="p-2 w-full" />
        </div>
      </div>

      <div className="w-[95%] pl-5 pt-5 pb-2 mt-12 bg-white m-auto rounded-lg">
        <h1 className="py-3 text-4xl leading-12 font-bold">
          My Birthday Message To You
        </h1>
        <p className="text-justify pr-5">
          May God grant you more glorious years fulfilling the counsel of God.
          May it be a year of the miraculous in all your ways in Jesus name.
          Amen🙏
        </p>
        <p className="pt-2">Happy Birthday, Daadaa (in Ilerioluwa's voice😂)</p>
      </div>
      {/* <div className="w-[95%] p-2 mt-12 bg-white m-auto rounded-lg">
        <div>
          <img src={him} alt="image" className="" />
        </div>
        <div className="text-center">
          <h2 className="py-2 text-3xl leading-10 font-bold">
            A Little Moment I'll Never Forget
          </h2>
          <p>Some moments are too special to keep only in pictures.</p>
        </div>
      </div> */}

      <div className="m-auto text-center pt-4">
        <p>One more thing👇</p>
        <Link to="/more" className="font-bold hover:cursor-pointer">
          See here
        </Link>
      </div>
      <footer>{/* audio */}</footer>
    </div>
  );
}

export default Welcome;
