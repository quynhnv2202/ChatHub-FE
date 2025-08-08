import axios from "axios";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://localhost:7001/api";

class AuthService {
  private apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      "Content-Type": "application/json",
    },
  });

  async login(
    username: string,
    password: string
  ): Promise<{ username: string; token: string }> {
    try {
      const response = await this.apiClient.post("/Account/login", {
        UserName: username,
        Password: password,
      });

      return {
        username: username, // Backend không trả về username, dùng input
        token: response.data.token,
      };
    } catch (error: any) {
      if (error.response?.data) {
        throw new Error(error.response.data);
      }
      throw new Error("Login failed. Please check your credentials.");
    }
  }

  async register(
    username: string,
    password: string
  ): Promise<{ username: string; token: string }> {
    try {
      const response = await this.apiClient.post("/Account/register", {
        UserName: username,
        Password: password,
      });

      // Sau khi register thành công, tự động login
      return await this.login(username, password);
    } catch (error: any) {
      if (error.response?.data) {
        throw new Error(error.response.data);
      }
      throw new Error("Registration failed. Please try again.");
    }
  }

  async validateToken(token: string): Promise<boolean> {
    try {
      await this.apiClient.get("/Account/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return true;
    } catch (error) {
      return false;
    }
  }
}

export const authService = new AuthService();
