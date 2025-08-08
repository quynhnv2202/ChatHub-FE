import * as signalR from "@microsoft/signalr";

class SignalRService {
  private connection: signalR.HubConnection | null = null;
  private hubUrl =
    process.env.NEXT_PUBLIC_SIGNALR_HUB_URL || "https://localhost:7001/chathub";
  private currentUsername: string = "";

  async start(username?: string): Promise<void> {
    if (this.connection) {
      await this.stop();
    }

    if (username) {
      this.currentUsername = username;
    }

    this.connection = new signalR.HubConnectionBuilder()
      .withUrl(this.hubUrl, {
        transport:
          signalR.HttpTransportType.WebSockets |
          signalR.HttpTransportType.LongPolling,
      })
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    try {
      await this.connection.start();
      console.log("SignalR Connected");
    } catch (error) {
      console.error("SignalR Connection Error:", error);
      throw error;
    }
  }

  async stop(): Promise<void> {
    if (this.connection) {
      await this.connection.stop();
      this.connection = null;
    }
  }

  async sendMessage(content: string): Promise<void> {
    if (
      this.connection &&
      this.connection.state === signalR.HubConnectionState.Connected
    ) {
      try {
        // Backend hub method: SendMessage(string user, string message)
        await this.connection.invoke("SendMessage", this.currentUsername || "Anonymous", content);
      } catch (error) {
        console.error("Error sending message:", error);
        throw error;
      }
    } else {
      throw new Error("SignalR connection is not established");
    }
  }

  async sendMessageToRoom(roomName: string, content: string): Promise<void> {
    if (
      this.connection &&
      this.connection.state === signalR.HubConnectionState.Connected
    ) {
      try {
        await this.connection.invoke("SendMessageToRoom", roomName, this.currentUsername || "Anonymous", content);
      } catch (error) {
        console.error("Error sending message to room:", error);
        throw error;
      }
    } else {
      throw new Error("SignalR connection is not established");
    }
  }

  async joinRoom(roomName: string): Promise<void> {
    if (
      this.connection &&
      this.connection.state === signalR.HubConnectionState.Connected
    ) {
      try {
        await this.connection.invoke("JoinRoom", roomName);
      } catch (error) {
        console.error("Error joining room:", error);
        throw error;
      }
    } else {
      throw new Error("SignalR connection is not established");
    }
  }

  async leaveRoom(roomName: string): Promise<void> {
    if (
      this.connection &&
      this.connection.state === signalR.HubConnectionState.Connected
    ) {
      try {
        await this.connection.invoke("LeaveRoom", roomName);
      } catch (error) {
        console.error("Error leaving room:", error);
        throw error;
      }
    } else {
      throw new Error("SignalR connection is not established");
    }
  }

  onMessageReceived(
    callback: (user: string, message: string) => void
  ): void {
    if (this.connection) {
      this.connection.on("ReceiveMessage", callback);
    }
  }

  onUserJoined(callback: (message: string) => void): void {
    if (this.connection) {
      this.connection.on("UserJoined", callback);
    }
  }

  onUserLeft(callback: (message: string) => void): void {
    if (this.connection) {
      this.connection.on("UserLeft", callback);
    }
  }

  onUserConnected(callback: (message: string) => void): void {
    if (this.connection) {
      this.connection.on("UserConnected", callback);
    }
  }

  onUserDisconnected(callback: (message: string) => void): void {
    if (this.connection) {
      this.connection.on("UserDisconnected", callback);
    }
  }

  getConnectionState(): signalR.HubConnectionState | null {
    return this.connection ? this.connection.state : null;
  }
}

export const signalRService = new SignalRService();
