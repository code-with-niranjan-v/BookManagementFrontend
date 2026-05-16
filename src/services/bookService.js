import axios from "axios";

export const getAllBooks = async (token) => {
  try {
    const res = await axios.get("http://localhost:8080/api/books/all", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log(res);
    return res;
  } catch (error) {
    return error.response;
  }
};

export const addNewBook = async (token, data) => {
  try {
    const res = await axios.post("http://localhost:8080/api/books/add", data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log(res);
    return res;
  } catch (error) {
    return error.response;
  }
};

export const updateBook = async (token, id, data) => {
  try {
    const res = await axios.put(`http://localhost:8080/api/books/${id}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return res;
  } catch (error) {
    return error.response;
  }
};

export const deleteBook = async (token, isbn) => {
  try {
    const res = await axios.delete(`http://localhost:8080/api/books/${isbn}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return res;
  } catch (error) {
    return error.response;
  }
};
