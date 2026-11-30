import { MdEdit, MdDelete, MdChatBubbleOutline } from "react-icons/md";

const statusColors = {
  "To Do": "bg-slate-100 text-slate-700",
  "In Progress": "bg-blue-100 text-blue-700",
  Completed: "bg-green-100 text-green-700",
};

const TaskCard = ({ task, onEdit, onDelete, onOpenComments, draggable, onDragStart }) => {
  return (
    <div
      draggable={draggable}
      onDragStart={onDragStart}
      className="bg-white rounded-lg border border-slate-200 p-4 mb-3 hover:shadow-sm transition-shadow cursor-grab active:cursor-grabbing"
    >
      <div className="flex items-start justify-between mb-2">
        <div>
          <h4 className="font-medium text-slate-800 text-sm">{task.title}</h4>
          {task.project?.name && (
            <span className="inline-block text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded mt-1 font-medium">
              {task.project.name}
            </span>
          )}
        </div>
        <span
          className={`text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${statusColors[task.status]}`}
        >
          {task.status}
        </span>
      </div>

      {task.description && (
        <p className="text-xs text-slate-500 mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
        <button
          onClick={() => onOpenComments(task)}
          className="flex items-center gap-1 text-xs text-slate-500 hover:text-blue-600"
        >
          <MdChatBubbleOutline size={16} />
          Comments
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(task)}
            className="text-slate-400 hover:text-blue-600"
            aria-label="Edit task"
          >
            <MdEdit size={16} />
          </button>
          <button
            onClick={() => onDelete(task._id)}
            className="text-slate-400 hover:text-red-600"
            aria-label="Delete task"
          >
            <MdDelete size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
