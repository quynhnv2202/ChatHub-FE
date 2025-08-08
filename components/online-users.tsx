"use client";

import { Users } from "lucide-react";

interface OnlineUsersProps {
  users: string[];
  currentUser: string;
}

export default function OnlineUsers({ users, currentUser }: OnlineUsersProps) {
  return (
    <div className="flex-1 p-4">
      <div className="flex items-center gap-2 mb-3">
        <Users className="h-4 w-4" />
        <span className="text-sm font-medium">
          Online Users ({users.length})
        </span>
      </div>
      <div className="space-y-2">
        {users.length === 0 ? (
          <div className="text-sm text-gray-500 italic">
            No other users online
          </div>
        ) : (
          users.map((username) => (
            <div key={username} className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm">{username}</span>
              {username === currentUser && (
                <span className="text-xs text-gray-500">(you)</span>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
