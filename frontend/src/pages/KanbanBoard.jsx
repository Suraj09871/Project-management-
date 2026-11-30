import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";
import TaskCard from "../components/TaskCard";
import CommentSection from "../components/CommentSection";

const columns = ["To Do", "In Progress", "Completed"];

const KanbanBoard = () => {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState("all");
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [commentTask, setCommentTask] = useState(null);
  const [draggedTaskId, setDraggedTaskId] = useState(null);

  useEffect(() => {
    const projId = searchParams.get("project");
    if (projId) {
      setSelectedProjectId(projId);
    } else {
      setSelectedProjectId("all");
    }
  }, [searchParams]);

  useEffect(() => {
    fetchBoardData();
  }, []);

  const fetchBoardData = async () => {
    try {
      setLoading(true);
      const [tasksRes, projectsRes] = await Promise.all([
        api.get("/tasks"),
        api.get("/projects"),
      ]);
      setTasks(tasksRes.data);
      setProjects(projectsRes.data);
    } catch (err) {
      setError("Failed to load board data");
    } finally {
      setLoading(false);
    }
  };

  const handleProjectChange = (projectId) => {
    setSelectedProjectId(projectId);
    if (projectId === "all") {
      searchParams.delete("project");
    } else {
      searchParams.set("project", projectId);
    }
    setSearchParams(searchParams);
  };

  const updateStatus = async (taskId, newStatus) => {
    const task = tasks.find((t) => t._id === taskId);
    if (!task || task.status === newStatus) return;

    // Optimistic update
    setTasks(tasks.map((t) => (t._id === taskId ? { ...t, status: newStatus } : t)));

    try {
      await api.put(`/tasks/${taskId}`, { status: newStatus });
    } catch (err) {
      // Revert on failure
      setTasks(tasks.map((t) => (t._id === taskId ? { ...t, status: task.status } : t)));
      alert("Failed to update task status");
    }
  };

  const handleDrop = (e, status) => {
    e.preventDefault();
    if (draggedTaskId) {
      updateStatus(draggedTaskId, status);
      setDraggedTaskId(null);
    }
  };

  const handleDelete = async (taskId) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks(tasks.filter((t) => t._id !== taskId));
    } catch (err) {
      alert("Failed to delete task");
    }
  };


  const filteredTasks =
    selectedProjectId === "all"
      ? tasks
      : tasks.filter((t) => {
          const pId = t.project?._id || t.project;
          return pId === selectedProjectId;
        });

  if (loading) return <p className="text-slate-500">Loading board...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="text-xl font-bold text-slate-800">Kanban Board</h2>
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-slate-600 whitespace-nowrap">
            Project:
          </label>
          <select
            value={selectedProjectId}
            onChange={(e) => handleProjectChange(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="all">All Projects</option>
            {projects.map((p) => (
              <option key={p._id} value={p._id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {columns.map((status) => (
          <div
            key={status}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => handleDrop(e, status)}
            className="bg-slate-100 rounded-xl p-4 min-h-[300px]"
          >
            <h3 className="text-sm font-semibold text-slate-600 mb-3 flex items-center justify-between">
              {status}
              <span className="bg-white text-xs px-2 py-0.5 rounded-full text-slate-500">
                {filteredTasks.filter((t) => t.status === status).length}
              </span>
            </h3>

            {filteredTasks
              .filter((t) => t.status === status)
              .map((task) => (
                <div key={task._id}>
                  <TaskCard
                    task={task}
                    draggable
                    onDragStart={() => setDraggedTaskId(task._id)}
                    onEdit={() => {}}
                    onDelete={handleDelete}
                    onOpenComments={setCommentTask}
                  />
                  {/* Simple status change fallback for mobile / no drag support */}
                  <select
                    value={task.status}
                    onChange={(e) => updateStatus(task._id, e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-lg px-2 py-1 mb-3 -mt-2 bg-white text-slate-500"
                  >
                    {columns.map((c) => (
                      <option key={c} value={c}>
                        Move to: {c}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
          </div>
        ))}
      </div>

      {commentTask && (
        <CommentSection task={commentTask} onClose={() => setCommentTask(null)} />
      )}
    </div>
  );
};

export default KanbanBoard;
