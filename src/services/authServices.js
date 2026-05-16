import axios from "axios";
export const registerUser = async (name, email, password) => {
  try {
    const res = await axios.post("http://localhost:8080/api/auth/register", {
      name,
      email,
      password,
    });
    console.log(res);

    return res.data;
  } catch (e) {
    console.log(e);
  }
};

export const loginUser = async (email, password) => {
  try {
    const res = await axios.post("http://localhost:8080/api/auth/login", {
      email,
      password,
    });
    console.log(res);

    return res;
  } catch (e) {
    console.log(e);
    return e.response;
  }
};
