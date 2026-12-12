import Main from "../layouts/Main";
import AboutMe from "../pages/AboutMe";
import ErrorPage from "../pages/ErrorPage";
import Home from "../pages/Home";
import ProjectDetail from "../pages/ProjectDetail";
import Projects from "../pages/Projects";
import Skills from "../pages/Skills";

// Route objects only: the browser and the build-time renderer each
// create their own router from these.
export const routes = [
  {
    path: "/",
    element: <Main />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: "about-me", element: <AboutMe /> },
      { path: "skills", element: <Skills /> },
      { path: "projects", element: <Projects /> },
      { path: "projects/:slug", element: <ProjectDetail /> },
    ],
  },
];
