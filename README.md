# SignalR Chat App

A real-time chat application built with Next.js, TypeScript, SignalR, and Tailwind CSS.

## Features

- 🔐 **Authentication**: Login and registration system
- 💬 **Real-time Chat**: Instant messaging using SignalR
- 👥 **Online Users**: See who's currently online
- 🎨 **Modern UI**: Beautiful interface with Tailwind CSS and Radix UI
- 📱 **Responsive**: Works on desktop and mobile devices
- 🔄 **Auto-reconnect**: Automatic reconnection when connection is lost

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, Radix UI components
- **Real-time**: SignalR client
- **HTTP Client**: Axios
- **Icons**: Lucide React

## Project Structure

```
chathub/
├── components/
│   ├── ui/                    # Reusable UI components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── tabs.tsx
│   │   ├── label.tsx
│   │   ├── alert.tsx
│   │   ├── scroll-area.tsx
│   │   └── avatar.tsx
│   ├── chat-app.tsx          # Main chat interface
│   ├── login-register.tsx    # Authentication forms
│   ├── message-list.tsx      # Message display component
│   └── send-message.tsx      # Message input component
├── services/
│   ├── auth-service.ts       # Authentication API calls
│   └── signalr-service.ts    # SignalR connection management
├── pages/
│   ├── _app.tsx             # Next.js app wrapper
│   └── page.tsx             # Main page component
├── lib/
│   └── utils.ts             # Utility functions
├── globals.css              # Global styles
├── tailwind.config.js       # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
├── next.config.js          # Next.js configuration
└── package.json            # Dependencies
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- Backend API running (see backend repository)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
# Create .env.local file
NEXT_PUBLIC_API_URL=https://localhost:7001/api
NEXT_PUBLIC_SIGNALR_HUB_URL=https://localhost:7001/chathub
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests

### Code Structure

- **Components**: Reusable UI components in `components/ui/`
- **Pages**: Next.js pages in `pages/`
- **Services**: API and SignalR services in `services/`
- **Types**: TypeScript interfaces defined inline

## Backend Integration

This frontend connects to a .NET Core backend with SignalR hub. Make sure your backend is running and the URLs in environment variables match your backend configuration.

## Features

### Authentication
- User registration with email validation
- Secure login with JWT tokens
- Persistent login state

### Real-time Chat
- Instant message delivery
- Online user indicators
- Connection status monitoring
- Auto-reconnection on network issues

### UI/UX
- Clean, modern interface
- Responsive design
- Loading states and error handling
- Keyboard shortcuts (Enter to send)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
