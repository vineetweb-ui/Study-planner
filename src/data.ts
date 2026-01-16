import type { StudyPlan } from './models';

export const studyPlans: StudyPlan[] = [
    {
        id: 1,
        title: "Math Revision",
        subject: "Algebra",
        duration: "2h",
        priority: "High",
        progress: 75
    },
    {
        id: 2,
        title: "Physics Quiz",
        subject: "Mechanics",
        duration: "1h 30m",
        priority: "Medium",
        progress: 40
    },
    {
        id: 3,
        title: "Chemistry Notes",
        subject: "Organic",
        duration: "3h",
        priority: "Low",
        progress: 90
    }
];
