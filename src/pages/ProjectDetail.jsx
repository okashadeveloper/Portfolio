import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

const ProjectDetail = () => {
  const { id } = useParams();

  return (
    <>
      <Navbar />
      <main className="project-detail-page">
        <h1>Project {id} Detail</h1>
        <p>This page will show full details about the project.</p>
      </main>
    </>
  );
};

export default ProjectDetail;
