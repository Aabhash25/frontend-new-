import { useState } from "react";
import { useCreateProjectMutation } from "../features/projects/projectsApi";

export default function CreateProject() {
  const [title, setTitle] = useState("");
  const [createProject, { isLoading, error }] = useCreateProjectMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await createProject({ title }).unwrap();
      console.log("Project created:", data);
      setTitle("");
      alert("Project created successfully!");
    } catch (err) {
      console.error("Create project error:", err);
      alert(err.data?.title || "Error creating project");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow w-full max-w-md space-y-4"
      >
        <h2 className="text-xl font-bold">Create Project</h2>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Project Title"
          className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-green-600 text-white p-3 rounded-md hover:bg-green-700 transition"
        >
          {isLoading ? "Creating..." : "Create Project"}
        </button>
        {error && <p className="text-red-500">{JSON.stringify(error.data)}</p>}
      </form>
    </div>
  );
}
