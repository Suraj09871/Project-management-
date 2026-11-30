import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  MdFolder,
  MdChecklist,
  MdCheckCircle,
  MdPendingActions,
} from "react-icons/md";
import api from "../api/axios";

const StatCard = ({ icon, label, value, color, onClick }) => (
  <div
    onClick={onClick}
    className={`bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4 transition-all duration-200 ${
      onClick
        ? "cursor-pointer hover:shadow-md hover:border-blue-200 hover:-translate-y-0.5"
        : ""
    }`}
  >
    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-2xl font-bold text-slate-800">{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await api.get("/dashboard");
      setStats(data);
    } catch (err) {
      setError("Failed to load dashboard stats");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p className="text-slate-500">Loading dashboard...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-800 mb-6">Dashboard</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={<MdFolder size={24} className="text-blue-600" />}
          label="Total Projects"
          value={stats.totalProjects}
          color="bg-blue-50"
          onClick={() => navigate("/projects")}
        />
        <StatCard
          icon={<MdChecklist size={24} className="text-indigo-600" />}
          label="Total Tasks"
          value={stats.totalTasks}
          color="bg-indigo-50"
          onClick={() => navigate("/kanban")}
        />
        <StatCard
          icon={<MdCheckCircle size={24} className="text-green-600" />}
          label="Completed Tasks"
          value={stats.completedTasks}
          color="bg-green-50"
          onClick={() => navigate("/kanban")}
        />
        <StatCard
          icon={<MdPendingActions size={24} className="text-amber-600" />}
          label="Pending Tasks"
          value={stats.pendingTasks}
          color="bg-amber-50"
          onClick={() => navigate("/kanban")}
        />
      </div>


      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">
          Task Breakdown
        </h3>
        <div className="space-y-3">
          {[
            { label: "To Do", value: stats.todoTasks, color: "bg-slate-400" },
            {
              label: "In Progress",
              value: stats.inProgressTasks,
              color: "bg-blue-500",
            },
            {
              label: "Completed",
              value: stats.completedTasks,
              color: "bg-green-500",
            },
          ].map((item) => {
            const percent =
              stats.totalTasks > 0
                ? Math.round((item.value / stats.totalTasks) * 100)
                : 0;
            return (
              <div key={item.label}>
                <div className="flex justify-between text-sm text-slate-600 mb-1">
                  <span>{item.label}</span>
                  <span>
                    {item.value} ({percent}%)
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color}`}
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 mt-6">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">
          Project Reports
        </h3>

        {stats.projectReports.length === 0 ? (
          <p className="text-sm text-slate-400">
            No projects yet. Create a project to see its report here.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 border-b border-slate-200">
                  <th className="py-2 pr-4 font-medium">Project</th>
                  <th className="py-2 pr-4 font-medium">Total Tasks</th>
                  <th className="py-2 pr-4 font-medium">Completed</th>
                  <th className="py-2 pr-4 font-medium">Progress</th>
                </tr>
              </thead>
              <tbody>
                {stats.projectReports.map((p) => (
                  <tr key={p._id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                    <td className="py-3 pr-4 font-medium">
                      <span
                        onClick={() => navigate(`/projects/${p._id}`)}
                        className="text-blue-600 hover:underline cursor-pointer"
                        title="View project details"
                      >
                        {p.name}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-slate-600">
                      <span
                        onClick={() => navigate(`/kanban?project=${p._id}`)}
                        className="hover:text-blue-600 hover:underline cursor-pointer"
                        title="View tasks in Kanban board"
                      >
                        {p.totalTasks}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-slate-600">
                      <span
                        onClick={() => navigate(`/kanban?project=${p._id}`)}
                        className="hover:text-blue-600 hover:underline cursor-pointer"
                        title="View completed tasks in Kanban board"
                      >
                        {p.completedTasks}
                      </span>
                    </td>
                    <td className="py-3 pr-4">
                      <div
                        onClick={() => navigate(`/kanban?project=${p._id}`)}
                        className="flex items-center gap-2 cursor-pointer"
                        title="View tasks in Kanban board"
                      >
                        <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-500"
                            style={{ width: `${p.completionPercent}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-slate-500">
                          {p.completionPercent}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
