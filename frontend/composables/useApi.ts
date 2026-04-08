import axios from "axios";

export const useApi = () => {
  const config = useRuntimeConfig();

  const apiClient = axios.create({
    baseURL: config.public.apiBase,
    headers: {
      "Content-Type": "application/json",
    },
  });

  return {
    // Programs
    listPrograms: (filters?: { degreeType?: string; search?: string }) =>
      apiClient.get("/programs", { params: filters }),

    getProgram: (id: string) => apiClient.get(`/programs/${id}`),

    // Profiles
    createProfile: (data: any) => apiClient.post("/profiles", data),

    getProfile: (id: string) => apiClient.get(`/profiles/${id}`),

    updateProfile: (id: string, data: any) => apiClient.put(`/profiles/${id}`, data),

    listProfiles: () => apiClient.get("/profiles"),

    // Checklists
    createChecklist: (profileId: string, programId: string) =>
      apiClient.post("/checklists", { profileId, programId }),

    getReadiness: (profileId: string, programId: string) =>
      apiClient.get(`/checklists/${profileId}/${programId}/readiness`),

    getTimeline: (profileId: string, programId: string) =>
      apiClient.get(`/checklists/${profileId}/${programId}/timeline`),

    getChecklistItems: (profileId: string, programId: string) =>
      apiClient.get(`/checklists/${profileId}/${programId}/items`),

    updateChecklistItem: (
      profileId: string,
      programId: string,
      requirementId: string,
      status: string,
      notes: string
    ) =>
      apiClient.put(`/checklists/${profileId}/${programId}/items/${requirementId}`, {
        status,
        notes,
      }),
  };
};
