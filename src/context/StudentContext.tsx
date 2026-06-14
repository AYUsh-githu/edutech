import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface StudentProfile {
  name: string;
  email: string;
  class: string;
  stream: string;
  targetExam: string;
  examDate: string;
  language: string;
  studyHoursPerDay: number;
  signedIn: boolean;
}

const DEFAULT_PROFILE: StudentProfile = {
  name: "",
  email: "",
  class: "Class 11",
  stream: "Science (PCM)",
  targetExam: "JEE Mains",
  examDate: (() => {
    const d = new Date();
    d.setFullYear(d.getFullYear() + 1);
    return d.toISOString().split("T")[0];
  })(),
  language: "Hindi",
  studyHoursPerDay: 4,
  signedIn: false,
};

const STORAGE_KEY = "vidyaai_profile";

interface StudentContextValue {
  profile: StudentProfile;
  updateProfile: (updates: Partial<StudentProfile>) => void;
  saveProfile: (profile: StudentProfile) => void;
  clearProfile: () => void;
  isSignedIn: boolean;
  avatarInitial: string;
}

const StudentContext = createContext<StudentContextValue | null>(null);

export function StudentProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<StudentProfile>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as StudentProfile;
        return { ...DEFAULT_PROFILE, ...parsed };
      }
    } catch {
      // ignore
    }
    return DEFAULT_PROFILE;
  });

  const updateProfile = (updates: Partial<StudentProfile>) => {
    setProfile((prev) => {
      const next = { ...prev, ...updates };
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const saveProfile = (newProfile: StudentProfile) => {
    const next = { ...newProfile, signedIn: true };
    setProfile(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
  };

  const clearProfile = () => {
    setProfile(DEFAULT_PROFILE);
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
  };

  const avatarInitial = profile.name
    ? profile.name.trim().charAt(0).toUpperCase()
    : "?";

  return (
    <StudentContext.Provider
      value={{
        profile,
        updateProfile,
        saveProfile,
        clearProfile,
        isSignedIn: profile.signedIn,
        avatarInitial,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudent(): StudentContextValue {
  const ctx = useContext(StudentContext);
  if (!ctx) throw new Error("useStudent must be used inside StudentProvider");
  return ctx;
}

// Helper: get first name only
export function getFirstName(fullName: string): string {
  return fullName.trim().split(" ")[0] || fullName;
}

// Helper: days until exam date
export function daysUntilExam(examDate: string): number {
  const exam = new Date(examDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.ceil((exam.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
}
