# Aviator Predictor

A machine learning-based application to predict outcomes in the Aviator game.

## Features

- Real-time prediction engine
- Machine learning model for game analysis
- Web-based user interface
- REST API backend
- Historical data analysis

## Tech Stack

- **Frontend**: React + TypeScript
- **Backend**: Node.js + Express
- **ML**: Python (TensorFlow/PyTorch)
- **Database**: (To be configured)

## Project Structure

```
aviator-predictor/
├── client/              # React frontend application
├── server/              # Node.js/Express backend
├── ml/                  # Python ML models
├── README.md
└── package.json
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- Python 3.8+
- npm or yarn

### Setup

1. Clone the repository
```bash
git clone https://github.com/Lebzinto/aviator-predictor.git
cd aviator-predictor
```

2. Install backend dependencies
```bash
npm install
```

3. Install frontend dependencies
```bash
npm run client:install
```

4. Set up environment variables
```bash
cp .env.example .env
```

5. Start development server
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Development

- **Backend**: `npm run server:dev` - Runs Express server with hot reload
- **Frontend**: `npm run client:dev` - Runs React dev server
- **Both**: `npm run dev` - Runs both concurrently

## Building

```bash
npm run build
```

## License

MIT

## Author

Lebzinto