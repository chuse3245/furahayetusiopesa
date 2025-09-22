// src/services/resourceService.ts
import api from './api';

export interface Resource {
  id: string;
  title: string;
  titleEn: string;
  type: string;
  category: string;
  description: string;
  descriptionEn: string;
  author: string;
  authorEn: string;
  link: string;
  media: string;
  isVideo: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateResourceData {
  title: string;
  titleEn: string;
  type: string;
  category: string;
  description: string;
  descriptionEn: string;
  author: string;
  authorEn: string;
  link: string;
  media: string;
  isVideo?: boolean;
}

export const resourceService = {
  async getAllResources() {
    const response = await api.get('/resources');
    return response.data;
  },

  async getResourceById(id: string) {
    const response = await api.get(`/resources/${id}`);
    return response.data;
  },

  async createResource(resourceData: CreateResourceData) {
    const response = await api.post('/resources', resourceData);
    return response.data;
  },

  async updateResource(id: string, resourceData: Partial<CreateResourceData>) {
    const response = await api.put(`/resources/${id}`, resourceData);
    return response.data;
  },

  async deleteResource(id: string) {
    const response = await api.delete(`/resources/${id}`);
    return response.data;
  },

  async searchResources(query: string) {
    const response = await api.get(`/resources/search?q=${query}`);
    return response.data;
  }
};