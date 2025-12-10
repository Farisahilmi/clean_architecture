import { userRepository } from "../repositories/userRepository.js";

export const userService = {
  async getUsers() {
    try {
      return await userRepository.findAll();
    } catch (error) {
      console.error("Error fetching users from repository:", error);
      throw error;
    }
  },

  async createUser(data) {
    try {
      // Validasi input
      if (!data.name || !data.email) {
        throw new Error("Name and email are required");
      }

      // Cek apakah email sudah terdaftar
      const existingUser = await userRepository.findByEmail(data.email);
      if (existingUser) {
        throw new Error("Email already registered");
      }

      // Create user
      return await userRepository.create(data);
    } catch (error) {
      console.error("Error creating user in service:", error);
      throw error;
    }
  },

  async getUserById(id) {
    try {
      return await userRepository.findById(id);
    } catch (error) {
      console.error("Error fetching user by ID:", error);
      throw error;
    }
  },

  async updateUser(id, data) {
    try {
      return await userRepository.update(id, data);
    } catch (error) {
      console.error("Error updating user:", error);
      throw error;
    }
  },

  async deleteUser(id) {
    try {
      return await userRepository.delete(id);
    } catch (error) {
      console.error("Error deleting user:", error);
      throw error;
    }
  }
};