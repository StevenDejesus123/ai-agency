import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/layout/RootLayout";
import { Dashboard } from "./pages/Dashboard";
import { LandingPage } from "./pages/LandingPage";
import { ProjectsList } from "./pages/ProjectsList";
import { NewProject } from "./pages/NewProject";
import { ProjectInitialization } from "./pages/ProjectInitialization";
import { ProjectWorkspace } from "./pages/ProjectWorkspace";
import { RequirementsExtraction } from "./pages/RequirementsExtraction";
import { MeetingSetup } from "./pages/MeetingSetup";
import { CollaborativeMeeting } from "./pages/CollaborativeMeeting";
import { DesignGeneration } from "./pages/DesignGeneration";
import { ReviewApproval } from "./pages/ReviewApproval";
import { ProjectExport } from "./pages/ProjectExport";
import { DocumentEditor } from "./pages/DocumentEditor";
import { Documents } from "./pages/Documents";
import { ChatSpace } from "./pages/ChatSpace";
import { TaskBoard } from "./pages/TaskBoard";
import { AITeam } from "./pages/AITeam";
import { LiveCanvas } from "./pages/LiveCanvas";
import { Inbox } from "./pages/Inbox";
import { Calendar } from "./pages/Calendar";
import { Integrations } from "./pages/Integrations";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: LandingPage },
      { path: "dashboard", Component: Dashboard },
      { path: "inbox", Component: Inbox },
      { path: "calendar", Component: Calendar },
      { path: "integrations", Component: Integrations },
      { path: "projects", Component: ProjectsList },
      { path: "projects/new", Component: NewProject },
      { path: "projects/:id/initialize", Component: ProjectInitialization },
      { path: "projects/:id", Component: ProjectWorkspace },
      { path: "projects/:id/requirements", Component: RequirementsExtraction },
      { path: "projects/:id/meeting-setup", Component: MeetingSetup },
      { path: "projects/:id/meeting", Component: CollaborativeMeeting },
      { path: "projects/:id/design", Component: DesignGeneration },
      { path: "projects/:id/review", Component: ReviewApproval },
      { path: "projects/:id/export", Component: ProjectExport },
      { path: "documents", Component: Documents },
      { path: "document/:id", Component: DocumentEditor },
      { path: "chat/:id", Component: ChatSpace },
      { path: "tasks", Component: TaskBoard },
      { path: "ai-team", Component: AITeam },
      { path: "canvas/:id", Component: LiveCanvas },
    ],
  },
]);
