import { createContext, useState } from "react";

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [applications, setApplications] = useState([]);

  const applyForJob = (job) => {
    // prevent duplicate apply
    const alreadyApplied = applications.find(
      (app) => app.title === job.title
    );
    if (alreadyApplied) return;

    setApplications([...applications, job]);
  };

  return (
    <AppContext.Provider value={{ applications, applyForJob }}>
      {children}
    </AppContext.Provider>
  );
}
