import axios from "axios";
import React, { useEffect } from "react";
import { useState } from "react";
import "../App.css";
type Post = {
  id: number;
  title: string;
  image: string;
  date: string;
  status: boolean;
  content: string;
};
export default function PostList() {
  const [post, setPost] = useState<Post[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [img, setImg] = useState("");
  const [content, setContent] = useState("");
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editImg, setEditImg] = useState("");
  const [editContent, setEditContent] = useState("");
  const [keyword, setKeyword] = useState("");
  console.log(keyword);

  const getAllPost = async () => {
    try {
      const response = await axios.get<Post[]>("http://localhost:8080/posts");
      setPost(response.data);
    } catch (error) {
      console.error("Error khi fetch users:", error);
    } finally {
      //   setLoading(false);
    }
  };
  useEffect(() => {
    getAllPost();
  }, []);
  const handlePublish = async () => {
    if (!title.trim() || !img.trim() || !content.trim()) {
      alert("Khong duoc de trong truong nao");
      return;
    }
    try {
      const response = await axios.post("http://localhost:8080/posts", {
        title: title,
        image: img,
        date: new Date().toLocaleDateString("vi-VN"),
        status: true,
      });
      if (response.status === 201 || response.status === 200) {
        getAllPost();
        setIsOpen(false);
        setTitle("");
        setImg("");
        setContent("");
      }
    } catch (error) {
      alert("Loi khi them bai viet");
      console.log("Error: ", error);
    }
  };
  const handleState = async (post: Post): Promise<void> => {
    const ok = window.confirm("Ban co chac chan muon ngung xuat ban bai viet?");
    if (!ok) return;
    try {
      const response = await axios.patch(
        `http://localhost:8080/posts/${post.id}`,
        { status: !post.status }
      );
      if (response.status === 200 || response.status === 204) {
        getAllPost();
      }
    } catch (error) {
      alert("Loi khi cap nhat trang thai");
      console.log("Error: ", error);
    }
  };
  const handleOpenEdit = (post: Post) => {
    setEditId(post.id);
    setEditTitle(post.title);
    setEditImg(post.image);
    setEditContent(post.content || "");
    setIsEditOpen(true);
  };
  const handleUpdate = async () => {
    if (!editTitle.trim() || !editImg.trim() || !editContent.trim()) {
      alert("Khong duoc de trong truong nao");
      return;
    }
    try {
      const response = await axios.patch(
        `http://localhost:8080/posts/${editId}`,
        {
          title: editTitle,
          image: editImg,
          content: editContent,
        }
      );
      if (response.status === 200 || response.status === 204) {
        setIsEditOpen(false);
        getAllPost();
      } else {
        alert("Cap nhat bai viet that bai");
      }
    } catch (error) {
      alert("Loi khi cap nhat bai viet");
      console.log(error);
    }
  };
  const handleSearch = async (keyword: string) => {
    if (!keyword.trim()) {
      getAllPost();

      return;
    }
    try {
      const response = await axios.get<Post[]>(
        `http://localhost:8080/posts?title_like=${keyword}`
      );
      if (response.data.length > 0) {
        setPost(response.data);
      } else {
        setPost([]);
      }
    } catch (error) {
      setPost([]);

      console.log("Loi khi tim kiem bai viet:", error);
    }
  };
  const handleYes = async () => {
    try {
      const response = await axios.get<Post[]>(
        "http://localhost:8080/posts?status=true"
      );
      setPost(response.data);
    } catch (error) {
      setPost([]);
      console.log(error);
    }
  };
  const handleNo = async () => {
    try {
      const response = await axios.get<Post[]>(
        "http://localhost:8080/posts?status=false"
      );
      setPost(response.data);
    } catch (error) {
      setPost([]);
      console.log(error);
    }
  };

  return (
    <div className="p-4 bg-white rounded-xl shadow max-w-6xl mx-auto h-[100%]">
      <h1 className="text-4xl font-bold mb-6">Danh sach bai viet</h1>
      {isOpen && (
        <div className="modal">
          <div className="modal-content">
            <button className="modal-close" onClick={() => setIsOpen(false)}>
              ×
            </button>
            <h2>Them moi bai viet</h2>
            <input
              type="text"
              placeholder="Ten bai viet"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              type="text"
              placeholder="Link hinh anh"
              value={img}
              onChange={(e) => setImg(e.target.value)}
            />
            <textarea
              placeholder="Noi dung"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            ></textarea>
            <div className="modal-actions">
              <button onClick={() => setIsOpen(false)}>Huy</button>
              <button onClick={handlePublish}>Xuat ban</button>
            </div>
          </div>
        </div>
      )}
      {isEditOpen && (
        <div className="modal">
          <div className="modal-content">
            <button
              className="modal-close"
              onClick={() => setIsEditOpen(false)}
            >
              ×
            </button>
            <h2>Sua bai viet</h2>
            <input
              type="text"
              placeholder="Ten bai viet"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />
            <input
              type="text"
              placeholder="Link hinh anh"
              value={editImg}
              onChange={(e) => setEditImg(e.target.value)}
            />
            <textarea
              placeholder="Noi dung"
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
            ></textarea>
            <div className="modal-actions">
              <button onClick={() => setIsEditOpen(false)}>Huy</button>
              <button onClick={handleUpdate}>Cap nhat</button>
            </div>
          </div>
        </div>
      )}

      <nav className="flex justify-between mb-4">
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Nhap tu khoa tim kiem"
            className="w-[250px] p-2 border border-gray-300 rounded focus:outline-none"
            onChange={(e) => {
              setKeyword(e.target.value);
              handleSearch(e.target.value);
            }}
          />
          <select
            className="p-2 border border-gray-300 rounded"
            onChange={(e) => {
              if (e.target.value === "all") getAllPost();
              else if (e.target.value === "yes") handleYes();
              else if (e.target.value === "no") handleNo();
            }}
          >
            <option value="all">Loc bai viet</option>
            <option value="yes">Da xuat ban</option>
            <option value="no">Chua xuat ban</option>
          </select>
        </div>
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 font-medium"
        >
          Them moi bai viet
        </button>
      </nav>
      <table className="w-full border rounded-xl overflow-hidden text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-2 py-2 w-10">STT</th>
            <th className="border px-2 py-2 text-left">Tieu de</th>
            <th className="border px-2 py-2">Hinh anh</th>
            <th className="border px-2 py-2">Ngay viet</th>
            <th className="border px-2 py-2">Trang thai</th>
            <th className="border px-2 py-2 text-center">Chuc nang</th>
          </tr>
        </thead>
        <tbody>
          {post.map((t, i) => (
            <tr key={t.id} className="text-start">
              <td className="border px-2 py-2">{i + 1}</td>
              <td className="border px-2 py-2 text-left">{t.title}</td>
              <td className="border px-2 py-2">
                <img
                  src={t.image}
                  alt="loi"
                  className="w-12 h-12 rounded-full mx-auto object-cover border"
                />
              </td>
              <td className="border px-2 py-2">{t.date}</td>
              <td className="border px-2 py-2">
                {t.status ? (
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded text-sm">
                    Da xuat ban
                  </span>
                ) : (
                  <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded text-sm">
                    Chua xuat ban
                  </span>
                )}
              </td>
              <td className="border px-2 py-2">
                <div className="flex gap-x-3 justify-center">
                  <button
                    onClick={() => handleState(t)}
                    className="bg-yellow-400 text-white px-3 py-1 rounded text-sm hover:bg-yellow-500"
                  >
                    Chan
                  </button>
                  <button
                    onClick={() => handleOpenEdit(t)}
                    className="bg-orange-200 text-orange-600 px-3 py-1 rounded text-sm hover:bg-orange-300"
                  >
                    Sua
                  </button>
                  <button className="bg-red-100 text-red-500 px-3 py-1 rounded text-sm hover:bg-red-200">
                    Xoa
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
