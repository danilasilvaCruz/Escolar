
export type UserRole = 'teacher' | 'parent' | 'student';

export interface Student {
  id: string;
  name: string;
  avatar: string;
  room?: string;
  grade?: string;
  status?: 'present' | 'absent' | 'late';
}

export interface Activity {
  id: string;
  type: 'feeding' | 'sleep' | 'bathroom' | 'photo' | 'note' | 'attendance';
  title: string;
  time: string;
  description?: string;
  value?: any;
  images?: string[];
}

export type Screen = 
  | 'login' 
  | 'profile_selection' 
  | 'teacher_dashboard' 
  | 'parent_feed' 
  | 'student_timeline' 
  | 'daily_report' 
  | 'new_assessment' 
  | 'grade_entry' 
  | 'lesson_plan' 
  | 'attendance' 
  | 'student_portal' 
  | 'grades_absences' 
  | 'justify_absence' 
  | 'calendar' 
  | 'profile';
