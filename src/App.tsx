import { useState } from 'react';
import { studyPlans as initialData } from './data';
import { StudyCard } from './components/StudyCard';
import type { StudyPlan, Priority } from './models';

function App() {
  const [plans, setPlans] = useState<StudyPlan[]>(initialData);

  const handleUpdateProgress = (id: number, newProgress: number) => {
    setPlans(prev => prev.map(plan =>
      plan.id === id ? { ...plan, progress: newProgress } : plan
    ));
  };

  const handleDelete = (id: number) => {
    setPlans(prev => prev.filter(plan => plan.id !== id));
  };

  const handleAddPlan = () => {
    const subjects = ['Math', 'Physics', 'History', 'Biology', 'CS', 'Art'];
    const priorities: Priority[] = ['High', 'Medium', 'Low'];

    const randomSubject = subjects[Math.floor(Math.random() * subjects.length)];
    const randomPriority = priorities[Math.floor(Math.random() * priorities.length)];
    const randomId = Math.max(...plans.map(p => p.id), 0) + 1;

    const newPlan: StudyPlan = {
      id: randomId,
      title: `New ${randomSubject} Task`,
      subject: randomSubject,
      duration: '1h',
      priority: randomPriority,
      progress: 0
    };

    setPlans(prev => [...prev, newPlan]);
  };

  return (
    <div className="min-h-screen px-4 py-12 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="mb-12 text-center sm:text-left space-y-4 flex flex-col sm:flex-row sm:items-end justify-between">
        <div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent pb-2">
            Study Planner
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl">
            Organize your academic goals with clarity and style.
          </p>
        </div>
        <div className="text-slate-300 text-sm font-medium bg-slate-800/50 px-4 py-2 rounded-lg backdrop-blur-sm border border-slate-700/50 shadow-sm">
          {plans.length} Active Tasks • {Math.round(plans.reduce((acc, curr) => acc + curr.progress, 0) / (plans.length || 1))}% Avg. Progress
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {plans.map((plan) => (
          <StudyCard
            key={plan.id}
            plan={plan}
            onUpdateProgress={handleUpdateProgress}
            onDelete={handleDelete}
          />
        ))}

        {/* Add New Button */}
        <button
          onClick={handleAddPlan}
          className="group relative h-full min-h-[250px] flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-dashed border-slate-700 hover:border-indigo-500 hover:bg-slate-800/50 transition-all duration-300 active:scale-95"
        >
          <div className="h-16 w-16 mb-4 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-indigo-900/30 transition-colors shadow-sm group-hover:shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 text-slate-500 group-hover:text-indigo-400 transition-colors">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </div>
          <span className="font-semibold text-slate-400 group-hover:text-indigo-400 transition-colors">Add New Plan</span>
          <span className="text-xs text-slate-500 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">Click to create random task</span>
        </button>
      </div>
    </div>
  );
}

export default App;
