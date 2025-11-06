// src/pages/UserDashboard.jsx
import { useListProjectsQuery } from "../features/projects/projectsApi";
import CreateProject from "../components/CreateProject";

export default function UserDashboard() {
  const { data, refetch, isLoading, error } = useListProjectsQuery();

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">User Dashboard</h1>

      {/* Create Project Form */}
      <CreateProject onSuccess={refetch} />

      {/* Projects List */}
      <h2 className="text-xl font-semibold mb-2">My Projects</h2>
      {isLoading ? (
        <p>Loading projects...</p>
      ) : error ? (
        <p className="text-red-500">Error loading projects</p>
      ) : data?.length === 0 ? (
        <p>No projects found</p>
      ) : (
        <ul className="space-y-2">
          {data.map((project) => (
            <li
              key={project.id}
              className="p-3 bg-white rounded-md shadow flex justify-between items-center"
            >
              {project.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
