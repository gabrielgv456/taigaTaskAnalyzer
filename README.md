# 🤖 Task Analysis API

> 🚀 An intelligent task analysis system that integrates with Taiga project management and leverages Google's Gemini AI for smart task insights.

## 📋 Overview

This TypeScript-based REST API analyzes tasks and user stories from Taiga projects using AI to provide intelligent insights and recommendations.

## ✨ Features

- 🔍 **Task Analysis**: Analyze user stories and tasks with AI-powered insights
- 🏗️ **Clean Architecture**: Organized with domain-driven design principles
- 🤖 **Gemini AI Integration**: Leverages Google's generative AI for task analysis
- 📊 **Taiga Integration**: Seamlessly connects with Taiga project management
- 🛡️ **Error Handling**: Comprehensive error handling and logging
- 📝 **TypeScript**: Full type safety and modern development experience

## 🏗️ Architecture

```
src/
├── 🎯 application/     # Use cases and business logic
├── 🎮 controllers/     # HTTP controllers and routes
├── 🏛️ domain/         # Domain interfaces and entities
├── 🔧 infrastructure/ # External services and integrations
├── 🤝 shared/         # Shared utilities and logger
└── 🚀 server.ts       # Application entry point
```

## 🛠️ Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **AI Service**: Google Gemini AI
- **HTTP Client**: Axios
- **Logging**: Winston
- **Development**: ts-node-dev with hot reload

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- npm or yarn
- Google AI API key
- Taiga project access

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd taigaTaskAnalyzer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env
   ```
   
   Configure your `.env` file:
   ```env
   PORT=3000
   GOOGLE_AI_API_KEY=your_gemini_api_key
   TAIGA_API_URL=your_taiga_instance_url
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

## 📡 API Endpoints

### 🔍 Analyze Task
```http
POST /v1/analyze
```

**Request Body:**
```json
{
  "projectId": "string",
  "userStoryId": "string"
}
```

**Response:**
```json
{
  "currentProgress": "currentProgress",
  "workCompleted": "workCompleted",
  "workPending": "workPending",
  "openQuestions": "QuestopenQuestionsions",
  "estimatedTime": 8
}
```

## 🔧 Development

### Available Scripts

- `npm run dev` - 🔥 Start development server with hot reload
- `npm run build` - 🏗️ Build for production

### Project Structure

- **Controllers**: Handle HTTP requests and responses
- **Use Cases**: Contain business logic and orchestrate services
- **Domain**: Define interfaces and core business entities
- **Infrastructure**: External service integrations (Gemini, Taiga)
- **Shared**: Common utilities and logging

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 🙋‍♂️ Support

If you have any questions or need help, please open an issue or contact the maintainer.

---

⭐ **Star this repo if you find it helpful!**