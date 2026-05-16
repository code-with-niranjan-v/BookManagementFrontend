import Navbar from "./Navbar.jsx";
import MetricCard from "./MetricCard.jsx";
import BookList from "../bookComponents/BookList.jsx";
import { IoBook } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import { useEffect } from "react";
import { getAllBooks } from "../../services/bookService.js";
import { useDispatch, useSelector } from "react-redux";
import { setBooks } from "../../redux/slices/bookSlice.jsx";
import SearchBar from "../bookComponents/SearchBar.jsx";
import { useState } from "react";
export default function Home() {
  const [search, setSearch] = useState("");
  const token =
    useSelector((state) => state.auth.token) || localStorage.getItem("token");

  const dispatch = useDispatch();

  useEffect(() => {
    const fetchBooks = async () => {
      const res = await getAllBooks(token);

      dispatch(setBooks(res.data.data));
    };

    fetchBooks();
  }, [token]);

  const books = useSelector((state) => state.books.books);
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.isbn.toLowerCase().includes(search.toLowerCase()),
  );
  const totalBooks = books.length;

  const totalAuthors = [...new Set(books.map((book) => book.author))].length;

  return (
    <div className="bg-[#0B0D11] min-h-screen text-white">
      <Navbar />

      <div className="max-w-6xl mx-auto px-8 py-10">
        <div className="mb-10">
          <h1 className="text-5xl font-bold text-[#E5E7EB] mb-2">
            System Overview
          </h1>

          <p className="text-[#A1A1AA] text-lg">
            Real-time repository statistics and technical index.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-8">
          <MetricCard
            title="TOTAL BOOKS"
            value={totalBooks}
            subText="Books available in repository"
            icon={<IoBook size={20} />}
          />

          <MetricCard
            title="TOTAL AUTHORS"
            value={totalAuthors}
            subText="Unique registered authors"
            icon={<FaUser size={18} />}
          />
        </div>
        <SearchBar search={search} setSearch={setSearch} />
        <BookList books={filteredBooks} />
      </div>
    </div>
  );
}
