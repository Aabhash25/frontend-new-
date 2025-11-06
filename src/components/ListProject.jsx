import { useListProjectsQuery } from "../features/projects/projectsApi";

export default function ProjectList() {
  const { data: projects, isLoading, error } = useListProjectsQuery();

  if (isLoading) return <p>Loading projects...</p>;
  if (error) return <p>Error loading projects</p>;

  return (
    <ul className="max-w-md mx-auto p-4 space-y-2">
      {projects.map((project) => (
        <li key={project.id} className="border-b pb-2">
          {project.name}
        </li>
      ))}
    </ul>
  );
}
