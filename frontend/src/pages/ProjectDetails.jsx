import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MdAdd, MdArrowBack } from "react-icons/md";
import api from "../api/axios";
import TaskCard from "../components/TaskCard";
import TaskFormModal from "../components/TaskFormModal";
import CommentSection from "../components/CommentSection";

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [commentTask, setCommentTask] = useState(null);

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [projectRes, tasksRes] = await Promise.all([
        api.get(`/projects/${id}`),
        api.get(`/tasks?project=${id}`),
      ]);
      setProject(projectRes.data);
      setTasks(tasksRes.data);
    } catch (err) {
      setError("Failed to load project details");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = () => {
    setEditingTask(null);
    setShowTaskModal(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowTaskModal(true);
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks(tasks.filter((t) => t._id !== taskId));
    } catch (err) {
      alert("Failed to delete task");
    }
  };

  const handleSubmitTask = async (formData) => {
    try {
      if (editingTask) {
        const { data } = await api.put(`/tasks/${editingTask._id}`, formData);
        setTasks(tasks.map((t) => (t._id === data._id ? data : t)));
      } else {
        const { data } = await api.post("/tasks", { ...formData, project: id });
        setTasks([data, ...tasks]);
      }
      setShowTaskModal(false);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save task");
    }
  };

  if (loading) return <p className="text-slate-500">Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!project) return null;

  return (
    <div>
      <button
        onClick={() => navigate("/projects")}
        className="flex items-center gap-1 text-sm text-slate-500 hover:text-blue-600 mb-4"
      >
        <MdArrowBack /> Back to Projects
      </button>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800">{project.name}</h2>
          <p className="text-sm text-slate-500 mt-1">{project.description}</p>
        </div>
        <button
          onClick={handleCreateTask}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 whitespace-nowrap"
        >
          <MdAdd size={18} />
          New Task
        </button>
      </div>

      {tasks.length === 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-slate-500">
          No tasks yet. Click "New Task" to add one.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
            onOpenComments={setCommentTask}
          />
        ))}
      </div>

      {showTaskModal && (
        <TaskFormModal
          initialData={editingTask}
          onClose={() => setShowTaskModal(false)}
          onSubmit={handleSubmitTask}
        />
      )}

      {commentTask && (
        <CommentSection task={commentTask} onClose={() => setCommentTask(null)} />
      )}
    </div>
  );
};

export default ProjectDetails;
