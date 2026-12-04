import { Link } from "react-router-dom";
import baby from "../images/baby.jpg";
import growing from "../images/growing.jpg";
import grown from "../images/grown.jpg";
import agbada from "../images/agbada.jpg";
import student from "../images/student.jpg";
import student2 from "../images/student2.jpg";
import swag from "../images/swag.jpg";
import steeze from "../images/steeze.jpg";
import couple from "../images/couple.jpg";
import family from "../images/family.jpg";
import final from "../images/final.jpg";

function Camera() {
  return (
    <div className="bg-blue-200 w-full text-blue-950 text-center py-4 font-poppins">
      <div className="pb-8 font-playfair">
        <h1 className="font-bold text-2xl">Photo Booth</h1>
        <p>Special memories for YOU!!!</p>
      </div>
      <div className="w-11/12 flex justify-between items-center flex-row flex-wrap mx-auto text-blue-200 font-bold">
        <div className="w-[48%] bg-blue-950 border border-gray-200 p-3 rounded-2xl">
          <img
            src={baby}
            className="w-full h-64 object-cover rounded-lg"
            alt="birth"
          />
          <p className="text-center pt-3 text-xs">
            And it all started with this bundle of joy
          </p>
        </div>
        <div className="w-[48%] bg-blue-950 border border-gray-200 p-3 rounded-2xl">
          <img
            src={growing}
            className="w-full h-64 object-cover rounded-lg"
            alt="birth"
          />
          <p className="text-center pt-3 text-xs">
            Growing up, one beautiful moment at a time.
          </p>
        </div>
        <div className="w-[48%] bg-blue-950 border border-gray-200 p-3 rounded-2xl">
          <img
            src={grown}
            className="w-full h-64 object-cover rounded-lg"
            alt="birth"
          />
          <p className="text-center pt-3 text-xs">
            The little boy who had no idea how far he would go.
          </p>
        </div>
        <div className="w-[48%] bg-blue-950 border border-gray-200 p-3 rounded-2xl mt-4">
          <img
            src={agbada}
            className="w-full h-52 object-cover rounded-lg"
            alt="revsister"
          />
          <p className="text-center pt-3 text-xs">Alagada Ina dey for you😂</p>
        </div>
        <div className="w-[48%] bg-blue-950 border border-gray-200 p-3 rounded-2xl mt-4">
          <img
            src={student}
            className="w-full h-48 object-cover rounded-lg md:h-96"
            alt="level1"
          />
          <p className="text-center pt-3 text-xs">
            To being a student, still dreaming, still figuring it all out.
          </p>
        </div>
        <div className="w-[48%] bg-blue-950 border border-gray-200 p-3 rounded-2xl mt-4">
          <img
            src={student2}
            className="w-full h-48 object-cover rounded-lg md:h-96"
            alt="level1"
          />
          <p className="text-center pt-3 text-xs">
            Mummy's pride, forever her baby❤️
          </p>
        </div>
        <div className="w-[48%] bg-blue-950 border border-gray-200 p-3 rounded-2xl mt-4">
          <img
            src={steeze}
            className="w-full h-48 object-cover rounded-lg md:h-96"
            alt="level1"
          />
          <p className="text-center pt-3 text-xs">Steeze on a hundred!</p>
        </div>
        <div className="w-[48%] bg-blue-950 border border-gray-200 p-3 rounded-2xl mt-4">
          <img
            src={swag}
            className="w-full h-48 object-cover rounded-lg md:h-96"
            alt="level1"
          />
          <p className="text-center pt-3 text-xs">
            Big Boss energy, no long talk!
          </p>
        </div>
        <div className="w-[48%] bg-blue-950 border border-gray-200 p-3 rounded-2xl mt-4">
          <img
            src={couple}
            className="w-full h-48 object-cover rounded-lg md:h-96"
            alt="level1"
          />
          <p className="text-center pt-3 text-xs">Couple goals❤️</p>
        </div>
        <div className="w-[48%] bg-blue-950 border border-gray-200 p-3 rounded-2xl mt-4">
          <img
            src={family}
            className="w-full h-48 object-cover rounded-lg md:h-96"
            alt="level1"
          />
          <p className="text-center pt-3 text-xs">
            His greatest blessings, all in one frame❤️
          </p>
        </div>
      </div>

      <div className="w-11/12 mx-auto bg-blue-950 border border-gray-200 p-3 rounded-2xl mt-4 text-blue-200 font-bold">
        <img
          src={final}
          className="w-full h-48 object-cover rounded-lg md:h-96"
          alt="level1"
        />
        <p className="text-center pt-1 text-xs">
          Every chapter has been more beautiful than the last. Here's to the man
          you've become and all the beautiful chapters still waiting to be
          written.
        </p>
      </div>
      <div className="border border-gray-200 p-4 my-6 rounded-3xl">
        <iframe
          className="rounded-lg"
          width="100%"
          height="200"
          src="https://www.youtube-nocookie.com/embed/lF0e3vpvz7g"
          title="Worthy of My Praise"
          allow="autoplay; encrypted-media; gyroscope; picture-in-picture; clipboard-write"
          allowfullscreen
        ></iframe>
        <button className="bg-blue-950 text-blue-200 px-4 py-2 rounded-full shadow mt-4">
          <Link to="https://youtu.be/lF0e3vpvz7g?si=acOIYe_SBpJ5qp6x">
            Play on Youtube
          </Link>
        </button>
      </div>
      <div className="w-[95%] pl-5 mt-6  m-auto rounded-lg">
        <p className="text-justify pr-5 text-sm">
          With love from our son, Ilerioluwa and your beloved wife💐
        </p>
      </div>
    </div>
  );
}
export default Camera;
