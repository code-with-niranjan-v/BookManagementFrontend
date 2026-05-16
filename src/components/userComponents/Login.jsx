import { IoBook } from "react-icons/io5";
import { Link } from "react-router-dom";
import { useState } from "react";
import { loginUser } from "../../services/authServices";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setToken } from "../../redux/slices/authSlice";
export default function Login() {
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleLogin = async () => {
    const res = await loginUser(email, password);

    if (res.status === 200) {
      localStorage.setItem("token", res.data.data.token);
      dispatch(setToken(res.data.data.token));
      navigate("/home");
    }

    if (res.status === 401) {
      setError("Invalid email or password");
    }
  };
  return (
    <div>
      <div className="fixed top-5 right-5 z-50">
        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}
      </div>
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
              <p className="text-[#E3E2E6] text-[30px]">Login</p>
              <p className="text-[#D1C6AB] text-[18px]">
                Enter Your Credentials to access book management portal.
              </p>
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
                onClick={handleLogin}
                className="p-4 w-full font-bold bg-[#FACD13] hover:opacity-90 text-[#6D5700] rounded-lg"
              >
                Login
              </button>
              <div className="text-center mt-3">
                <p className="text-[#D1C6AB]">
                  Don't have an Account ?{" "}
                  <Link to={"/register"} className="text-[#4DE082]">
                    Sign Up
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
