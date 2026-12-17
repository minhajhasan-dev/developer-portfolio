import Main from "../layouts/Main";
import AboutMe from "../pages/AboutMe";
import ErrorPage from "../pages/ErrorPage";
import Home from "../pages/Home";
import ProjectDetail from "../pages/ProjectDetail";
import Post from "../pages/Post";
import Pricing from "../pages/Pricing";
import Projects from "../pages/Projects";
import Resume from "../pages/Resume";
import Services from "../pages/Services";
import Skills from "../pages/Skills";
import Writing from "../pages/Writing";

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
      { path: "services", element: <Services /> },
      { path: "pricing", element: <Pricing /> },
      { path: "resume", element: <Resume /> },
      { path: "writing", element: <Writing /> },
      { path: "writing/:slug", element: <Post /> },
      { path: "projects", element: <Projects /> },
      { path: "projects/:slug", element: <ProjectDetail /> },
    ],
  },
];
