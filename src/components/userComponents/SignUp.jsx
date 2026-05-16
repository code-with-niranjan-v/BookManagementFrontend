import { useState } from "react";
import { IoBook } from "react-icons/io5";
import { Link } from "react-router-dom";
import { registerUser } from "../../services/authServices";
export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleRegister = async () => {
    const res = await registerUser(name, email, password);
  };
  return (
    <div className="bg-[#121316] min-h-screen flex w-full items-center justify-center flex">
      <div className="flex flex-col gap-3">
        <div className="text-[#FFEDBB] flex flex-col gap-2 ">
          <div className="flex w-full justify-center">
            <IoBook size={45} />
          </div>
          <p className=" text-center font-[bold] text-[30px]">
            Book Management Portal{" "}
          </p>
        </div>
        <div className="bg-[#1A1B1E] border border-[#4D4632] p-10">
          <div className="mb-3">
            <p className="text-[#E3E2E6] text-[30px]">Create Account</p>
            <p className="text-[#D1C6AB] text-[18px]">
              Register to access book management portal.
            </p>
          </div>
          <div className="flex flex-col mb-3">
            <p className="text-[#D1C6AB] text-[20px] ">Name</p>
            <input
              value={name}
              onChange={(e) => {
                setName(e.target.value);
              }}
              className="p-3 outline-none border border-[#4D4632] bg-[#0D0E11] placeholder-[#555555] text-[#D1C6AB]"
              type="text"
              placeholder="Raghul"
            />
          </div>
          <div className="flex flex-col mb-3">
            <p className="text-[#D1C6AB] text-[20px] ">Email</p>
            <input
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              className="p-3 outline-none border border-[#4D4632] bg-[#0D0E11] placeholder-[#555555] text-[#D1C6AB]"
              type="text"
              placeholder="abc@gmail.com"
            />
          </div>
          <div className="flex flex-col mb-3">
            <p className="text-[#D1C6AB] text-[20px]">Password</p>
            <input
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              className="p-3 outline-none border border-[#4D4632] bg-[#0D0E11] placeholder-[#555555] text-[#D1C6AB]"
              type="password"
              placeholder="..........."
            />
          </div>
          <div className="mt-3">
            <button
              onClick={handleRegister}
              className="p-4 w-full font-bold bg-[#FACD13] hover:opacity-90 text-[#6D5700] rounded-lg"
            >
              Register
            </button>
            <div className="text-center mt-3">
              <p className="text-[#D1C6AB]">
                Already have an Account ?{" "}
                <Link to={"/login"} className="text-[#4DE082]">
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
