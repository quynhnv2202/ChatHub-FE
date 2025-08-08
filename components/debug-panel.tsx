"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

interface DebugEvent {
  type: string;
  message: string;
  timestamp: Date;
}

interface DebugPanelProps {
  events: DebugEvent[];
  onClear: () => void;
}

export default function DebugPanel({ events, onClear }: DebugPanelProps) {
  return (
    <Card className="m-4">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm">Debug Events</CardTitle>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onClear}
            className="text-red-600 hover:text-red-700"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Clear
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="max-h-40 overflow-y-auto space-y-2">
          {events.length === 0 ? (
            <div className="text-sm text-gray-500 italic">No events yet</div>
          ) : (
            events.map((event, index) => (
              <div key={index} className="text-xs border-l-2 border-blue-500 pl-2">
                <div className="font-mono text-blue-600">{event.type}</div>
                <div className="text-gray-700">{event.message}</div>
                <div className="text-gray-500">
                  {event.timestamp.toLocaleTimeString()}
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
