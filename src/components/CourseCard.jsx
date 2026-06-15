import { CheckCircle2, Circle } from 'lucide-react';

export default function CourseCard({ course, onToggleComplete }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
            {course.category}
          </span>
          <h3 className="text-lg font-bold text-slate-800 mt-2">{course.title}</h3>
        </div>
        <button 
          onClick={() => onToggleComplete(course.id)}
          className="text-slate-400 hover:text-indigo-600 transition-colors"
        >
          {course.completed ? (
            <CheckCircle2 className="text-emerald-500" size={24} />
          ) : (
            <Circle size={24} />
          )}
        </button>
      </div>
      
      <p className="text-sm text-slate-600 mb-4">{course.instructor}</p>
      
      <div className="w-full bg-slate-100 rounded-full h-2.5">
        <div 
          className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300" 
          style={{ width: `${course.completed ? 100 : course.progress}%` }}
        ></div>
      </div>
      <div className="flex justify-between text-xs text-slate-500 mt-2">
        <span>Progress</span>
        <span>{course.completed ? '100' : course.progress}%</span>
      </div>
    </div>
  );
}