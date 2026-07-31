import { useNavigate } from "react-router-dom";
import { MdEdit, MdDelete, MdArrowForward } from "react-icons/md";

const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const ProjectCard = ({ project, onEdit, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow flex flex-col justify-between">
      <div>
        <h3 className="text-lg font-semibold text-slate-800 mb-1 truncate">
          {project.name}
        </h3>
        <p className="text-sm text-slate-500 mb-3 line-clamp-2">
          {project.description}
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
          <span>{formatDate(project.startDate)}</span>
          <span>&rarr;</span>
          <span>{formatDate(project.endDate)}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
        <button
          onClick={() => navigate(`/projects/${project._id}`)}
          className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          View Tasks <MdArrowForward />
        </button>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onEdit(project)}
            className="text-slate-400 hover:text-blue-600"
            aria-label="Edit project"
          >
            <MdEdit size={18} />
          </button>
          <button
            onClick={() => onDelete(project._id)}
            className="text-slate-400 hover:text-red-600"
            aria-label="Delete project"
          >
            <MdDelete size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
