import { FiEdit2, FiTrash2 } from "react-icons/fi";
import AddBookModal from "./AddBookModal";
import { useState } from "react";
import { addNewBook, deleteBook, updateBook } from "../../services/bookService";
import { useDispatch } from "react-redux";
import {
  addBook,
  removeBook,
  updateBookState,
} from "../../redux/slices/bookSlice";

export default function BookList({ books }) {
  const [addOpen, setAddOpen] = useState(false);
  const [updateOpen, setUpdateOpen] = useState(false);
  const token = localStorage.getItem("token");
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    isbn: "",
    year: "",
  });
  const handleDeleteBook = async (book) => {
    try {
      const res = await deleteBook(token, book.isbn);
      if (res.data.status === 200) {
        dispatch(removeBook(book.id));
      }
    } catch (err) {
      console.log(err);
    }
  };
  const handleUpdateBook = async () => {
    try {
      const res = await updateBook(token, formData.id, formData);
      console.log(res.data);
      if (res.data.status === 200) {
        dispatch(updateBookState(res.data.data));

        setUpdateOpen(false);

        setFormData({
          id: "",
          title: "",
          author: "",
          isbn: "",
          year: "",
        });
      }
    } catch (error) {
      console.log(error);
    }
  };
  const dispatch = useDispatch();
  const handleAddBook = () => {
    console.log(formData);

    addNewBook(token, formData);
    dispatch(addBook(formData));
    setAddOpen(false);

    setFormData({
      title: "",
      author: "",
      isbn: "",
      year: "",
    });
  };

  return (
    <div className="bg-[#111318] border border-[#2B2B2B]">
      <div className="flex items-center justify-between border-b border-[#2B2B2B] px-6 py-5">
        <h1 className="text-[#E4E4E7] font-semibold text-lg tracking-wide">
          BOOKS REPOSITORY
        </h1>

        <div className="flex items-center gap-5">
          <button
            onClick={() => setAddOpen(true)}
            className="bg-[#FACC15] hover:opacity-90 text-[#3F3100] font-bold px-6 py-3"
          >
            + ADD BOOK
          </button>
        </div>
      </div>

      <table className="w-full">
        <thead className="bg-[#191C23] text-[#A1A1AA] text-sm">
          <tr>
            <th className="text-left px-6 py-4">TITLE</th>
            <th className="text-left px-6 py-4">AUTHOR</th>
            <th className="text-left px-6 py-4">ISBN-13</th>
            <th className="text-left px-6 py-4">YEAR</th>
            <th className="text-left px-6 py-4">ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {books.map((book) => (
            <tr
              key={book.id}
              className="border-t border-[#2B2B2B] hover:bg-[#161922]"
            >
              <td className="px-6 py-5 text-[#E5E7EB]">{book.title}</td>

              <td className="px-6 py-5 text-[#D4D4D8]">{book.author}</td>

              <td className="px-6 py-5 text-[#D4D4D8] font-mono">
                {book.isbn}
              </td>

              <td className="px-6 py-5 text-[#D4D4D8]">{book.year}</td>

              <td className="px-6 py-5">
                <div className="flex gap-4 text-[#E4E4E7]">
                  <FiEdit2
                    onClick={() => {
                      setUpdateOpen(true);

                      setFormData({
                        id: book.id,
                        title: book.title,
                        author: book.author,
                        isbn: book.isbn,
                        year: book.year,
                      });
                    }}
                    className="cursor-pointer hover:text-yellow-400"
                    size={18}
                  />

                  <FiTrash2
                    onClick={() => handleDeleteBook(book)}
                    className="cursor-pointer hover:text-red-400"
                    size={18}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <AddBookModal
        open={addOpen}
        setOpen={setAddOpen}
        formData={formData}
        setFormData={setFormData}
        handleAddBook={handleAddBook}
      />

      <AddBookModal
        title="Update Book"
        open={updateOpen}
        setOpen={setUpdateOpen}
        formData={formData}
        setFormData={setFormData}
        handleAddBook={handleUpdateBook}
      />
    </div>
  );
}
