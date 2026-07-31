import { useState, useEffect } from "react";
import { MdClose, MdSend } from "react-icons/md";
import api from "../api/axios";

const CommentSection = ({ task, onClose }) => {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchComments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [task]);

  const fetchComments = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/comments/${task._id}`);
      setComments(data);
    } catch (err) {
      setError("Failed to load comments");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    try {
      const { data } = await api.post("/comments", {
        text,
        task: task._id,
      });
      setComments([...comments, data]);
      setText("");
    } catch (err) {
      setError("Failed to add comment");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-md max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
          <h3 className="font-semibold text-slate-800 truncate pr-2">
            Comments &middot; {task.title}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <MdClose size={22} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {loading && <p className="text-sm text-slate-400">Loading comments...</p>}
          {error && <p className="text-sm text-red-500">{error}</p>}
          {!loading && comments.length === 0 && (
            <p className="text-sm text-slate-400">No comments yet. Start the conversation!</p>
          )}
          {comments.map((c) => (
            <div key={c._id} className="bg-slate-50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-slate-700">
                  {c.user?.name || "User"}
                </span>
                <span className="text-xs text-slate-400">
                  {new Date(c.createdAt).toLocaleString()}
                </span>
              </div>
              <p className="text-sm text-slate-600">{c.text}</p>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 px-5 py-4 border-t border-slate-200"
        >
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a comment..."
            className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700"
            aria-label="Send comment"
          >
            <MdSend size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default CommentSection;
