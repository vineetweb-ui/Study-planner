export type Priority = 'High' | 'Medium' | 'Low';

export interface StudyPlan {
    id: number;
    title: string;
    subject: string;
    duration: string;
    priority: Priority;
    progress: number;
}
