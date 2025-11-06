// src/features/projects/projectsApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: "http://127.0.0.1:8000/api/projects",
  prepareHeaders: (headers) => {
    const tokenStr = localStorage.getItem("token");
    if (tokenStr) {
      try {
        const token = JSON.parse(tokenStr);
        if (token.access) {
          headers.set("Authorization", `Bearer ${token.access}`);
        }
      } catch (err) {
        console.error("Error parsing token:", err);
      }
    }
    headers.set("Accept", "application/json");
    return headers;
  },
});

export const projectsApi = createApi({
  reducerPath: "projectsApi",
  baseQuery,
  endpoints: (builder) => ({
    createProject: builder.mutation({
      query: (projectData) => ({
        url: "/create/",
        method: "POST",
        body: projectData,
      }),
    }),
    listProjects: builder.query({
      query: () => "/list/",
    }),
  }),
});

export const { useCreateProjectMutation, useListProjectsQuery } = projectsApi;
