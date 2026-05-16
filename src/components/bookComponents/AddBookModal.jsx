import { IoClose } from "react-icons/io5";
import { IoInformationCircleOutline } from "react-icons/io5";

export default function AddBookModal({
  title = "Add New Book",
  open,
  setOpen,
  formData,
  setFormData,
  handleAddBook,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center">
      <div className="w-[500px] bg-[#111318] border border-[#3B3523] rounded-md overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#2B2B2B] px-6 py-4">
          <div className="flex items-center gap-3">
            <h1 className="text-white text-2xl font-semibold">{title}</h1>
          </div>

          <IoClose
            onClick={() => setOpen(false)}
            size={24}
            className="text-[#A1A1AA] cursor-pointer"
          />
        </div>

        <div className="p-6">
          <div className="mb-5">
            <p className="text-[#D4D4D8] text-sm mb-2">BOOK TITLE</p>

            <input
              value={formData.title}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  title: e.target.value,
                })
              }
              placeholder="e.g. The Mythical Man-Month"
              className="w-full p-3 bg-[#0A0C10] border border-[#2B2B2B] outline-none text-white"
            />
          </div>

          <div className="mb-5">
            <p className="text-[#D4D4D8] text-sm mb-2">AUTHOR NAME</p>

            <input
              value={formData.author}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  author: e.target.value,
                })
              }
              placeholder="e.g. Frederick P. Brooks Jr."
              className="w-full p-3 bg-[#0A0C10] border border-[#2B2B2B] outline-none text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-5">
            <div>
              <p className="text-[#D4D4D8] text-sm mb-2">ISBN-13</p>

              <input
                value={formData.isbn}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    isbn: e.target.value,
                  })
                }
                placeholder="978..."
                className="w-full p-3 bg-[#0A0C10] border border-[#2B2B2B] outline-none text-white"
              />
            </div>

            <div>
              <p className="text-[#D4D4D8] text-sm mb-2">PUBLICATION YEAR</p>

              <input
                value={formData.year}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    year: e.target.value,
                  })
                }
                placeholder="2024"
                className="w-full p-3 bg-[#0A0C10] border border-[#2B2B2B] outline-none text-white"
              />
            </div>
          </div>

          <div className="bg-[#161922] border border-[#2B2B2B] p-4 flex gap-3 mb-6">
            <IoInformationCircleOutline size={20} className="text-[#D4D4D8]" />

            <p className="text-[#D4D4D8] text-sm">Enter Valid ISBN number.</p>
          </div>

          <div className="flex justify-end gap-4">
            <button
              onClick={() => setOpen(false)}
              className="px-6 py-2 border border-[#22C55E] text-[#22C55E]"
            >
              CANCEL
            </button>

            <button
              onClick={handleAddBook}
              className="px-6 py-2 bg-[#FACC15] text-[#3F3100] font-semibold"
            >
              SAVE ENTRY
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
