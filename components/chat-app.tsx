"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import MessageList from "@/components/message-list";
import SendMessage from "@/components/send-message";
import OnlineUsers from "@/components/online-users";
import DebugPanel from "@/components/debug-panel";
import { signalRService } from "@/services/signalr-service";
import { LogOut, Trash2, Bug } from "lucide-react";

interface Message {
  id: string;
  username: string;
  content: string;
  timestamp: Date;
  isOwn: boolean;
}

interface User {
  username: string;
  token: string;
}

interface DebugEvent {
  type: string;
  message: string;
  timestamp: Date;
}

interface ChatAppProps {
  user: User;
  onLogout: () => void;
}

export default function ChatApp({ user, onLogout }: ChatAppProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [onlineUsers, setOnlineUsers] = useState<string[]>([user.username]); // Thêm user hiện tại
  const [connectionStatus, setConnectionStatus] = useState<
    "connecting" | "connected" | "disconnected"
  >("connecting");
  const [debugEvents, setDebugEvents] = useState<DebugEvent[]>([]);
  const [showDebug, setShowDebug] = useState(false);

  // Hàm helper để thêm debug event
  const addDebugEvent = (type: string, message: string) => {
    setDebugEvents(prev => [...prev, {
      type,
      message,
      timestamp: new Date()
    }]);
  };

  // Hàm helper để kiểm tra và lọc username hợp lệ
  const isValidUsername = (username: string): boolean => {
    // Loại bỏ ConnectionId (thường có dạng hash dài)
    if (username.length > 20) return false;
    // Loại bỏ các ký tự đặc biệt không phải username
    if (username.includes('-') && username.length > 15) return false;
    // Loại bỏ "User" generic
    if (username === "User" || username === "Anonymous") return false;
    // Loại bỏ user hiện tại
    if (username === user.username) return false;
    return true;
  };

  // Hàm helper để extract username từ message
  const extractUsername = (message: string): string | null => {
    // Thử parse message dạng "username joined" hoặc "username left"
    const parts = message.split(" ");
    if (parts.length >= 2) {
      const potentialUsername = parts[0];
      if (isValidUsername(potentialUsername)) {
        return potentialUsername;
      }
    }
    return null;
  };

  useEffect(() => {
    const initializeSignalR = async () => {
      try {
        await signalRService.start(user.username);
        setConnectionStatus("connected");
        addDebugEvent("SignalR", "Connected successfully");

        // Set up event listeners
        signalRService.onMessageReceived((sender, content) => {
          addDebugEvent("ReceiveMessage", `${sender}: ${content}`);
          const messageId = `${sender}-${Date.now()}-${Math.random()}`;
          const newMessage: Message = {
            id: messageId,
            username: sender,
            content: content,
            timestamp: new Date(),
            isOwn: sender === user.username,
          };
          
          // Kiểm tra trùng lặp trước khi thêm
          setMessages((prev) => {
            const isDuplicate = prev.some(
              msg => msg.content === content && 
                     msg.username === sender && 
                     Math.abs(msg.timestamp.getTime() - newMessage.timestamp.getTime()) < 1000
            );
            
            if (isDuplicate) {
              console.log("Duplicate message detected, skipping:", content);
              return prev;
            }
            
            return [...prev, newMessage];
          });
        });

        signalRService.onUserJoined((message) => {
          addDebugEvent("UserJoined", message);
          console.log("User joined:", message);
          const username = extractUsername(message);
          if (username) {
            setOnlineUsers((prev) => {
              if (!prev.includes(username)) {
                console.log("Adding user to online list:", username);
                return [...prev, username];
              }
              return prev;
            });
          }
        });

        signalRService.onUserLeft((message) => {
          addDebugEvent("UserLeft", message);
          console.log("User left:", message);
          const username = extractUsername(message);
          if (username) {
            setOnlineUsers((prev) => {
              const newList = prev.filter((u) => u !== username);
              console.log("Removing user from online list:", username);
              return newList;
            });
          }
        });

        signalRService.onUserConnected((message) => {
          addDebugEvent("UserConnected", message);
          console.log("User connected:", message);
          const username = extractUsername(message);
          if (username) {
            setOnlineUsers((prev) => {
              if (!prev.includes(username)) {
                console.log("Adding connected user to online list:", username);
                return [...prev, username];
              }
              return prev;
            });
          }
        });

        signalRService.onUserDisconnected((message) => {
          addDebugEvent("UserDisconnected", message);
          console.log("User disconnected:", message);
          const username = extractUsername(message);
          if (username) {
            setOnlineUsers((prev) => {
              const newList = prev.filter((u) => u !== username);
              console.log("Removing disconnected user from online list:", username);
              return newList;
            });
          }
        });

        // Gửi thông báo user joined khi connect
        setTimeout(() => {
          signalRService.sendMessage(`${user.username} joined the chat`);
        }, 1000);

      } catch (error) {
        console.error("Failed to connect to SignalR:", error);
        setConnectionStatus("disconnected");
        addDebugEvent("Error", `Connection failed: ${error}`);
      }
    };

    initializeSignalR();

    return () => {
      signalRService.stop();
    };
  }, [user]);

  const handleSendMessage = async (content: string) => {
    try {
      // Chỉ gửi message qua SignalR, không thêm vào UI ngay lập tức
      await signalRService.sendMessage(content);
      // Message sẽ được thêm vào UI thông qua SignalR callback
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  const handleClearMessages = () => {
    setMessages([]);
  };

  const handleClearDebug = () => {
    setDebugEvents([]);
  };

  const handleLogout = () => {
    signalRService.stop();
    onLogout();
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Chat App</h2>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-sm text-gray-600 mt-1">Welcome, {user.username}</p>
        </div>

        <OnlineUsers users={onlineUsers} currentUser={user.username} />

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full ${
                connectionStatus === "connected"
                  ? "bg-green-500"
                  : connectionStatus === "connecting"
                  ? "bg-yellow-500"
                  : "bg-red-500"
              }`}
            ></div>
            <span className="text-xs text-gray-600 capitalize">
              {connectionStatus}
            </span>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        <Card className="flex-1 m-4 flex flex-col">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>General Chat</CardTitle>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setShowDebug(!showDebug)}
                  className={showDebug ? "bg-blue-50" : ""}
                >
                  <Bug className="h-4 w-4 mr-2" />
                  Debug
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleClearMessages}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear Messages
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col p-0">
            <MessageList messages={messages} currentUser={user.username} />
            <SendMessage
              onSendMessage={handleSendMessage}
              disabled={connectionStatus !== "connected"}
            />
          </CardContent>
        </Card>

        {/* Debug Panel */}
        {showDebug && (
          <DebugPanel events={debugEvents} onClear={handleClearDebug} />
        )}
      </div>
    </div>
  );
}
