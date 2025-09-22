# Project Bot

This is a bot built with Node.js, Express, and Supabase, ready to be deployed on Vercel.

## Table of Contents

- [Project Bot](#project-bot)
  - [Table of Contents](#table-of-contents)
  - [Getting Started](#getting-started)
    - [Prerequisites](#prerequisites)
    - [Installation](#installation)
    - [Running the Application](#running-the-application)
    - [Deployment](#deployment)
  - [Project Structure](#project-structure)
  - [Functionality](#functionality)
    - [Mining](#mining)
    - [Tasks](#tasks)
  - [API Endpoints](#api-endpoints)
    - [Mining](#mining-1)
  - [Database Schema](#database-schema)
    - [mining_sessions](#mining_sessions)
    - [tasks](#tasks-1)
    - [user_tasks](#user_tasks)

## Getting Started

### Prerequisites

- Node.js
- npm
- Supabase account

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory and add your Supabase URL and Key:
   ```
   SUPABASE_URL=<your-supabase-url>
   SUPABASE_KEY=<your-supabase-key>
   ```

### Running the Application

To run the application locally, use the following command:

```bash
npm run dev
```

This will start the server on `http://localhost:5000`.

### Deployment

This project is configured for deployment on Vercel. Simply connect your Git repository to Vercel and it will be deployed automatically.

## Project Structure

```
.
├── components
│   ├── bottomnavigation.js
│   ├── miningcard.js
│   ├── taskheader.js
│   ├── taskitem.js
│   └── userprofile.js
├── configs
│   └── db.js
├── controllers
│   └── mining.js
├── pages
│   ├── create.js
│   ├── home.js
│   ├── profile.js
│   ├── tasks.js
│   └── transfer.js
├── routes
│   ├── index.js
│   └── mining.js
├── src
│   └── index.js
├── .env
├── .gitignore
├── package.json
├── README.md
└── vercel.json
```

## Functionality

### Mining

The bot supports three types of mining sessions:
- **Airdrop**: A basic mining session with a fixed rate.
- **Mine PX**: A standard mining session.
- **Advanced**: A mining session with a higher rate.

Each mining session has a duration, a rate per hour, and a total reward. Users can start a mining session, and the session will be marked as "active". Once the duration is over, the session is marked as "completed", and the user can claim the reward.

### Tasks

The bot supports a variety of tasks that users can complete to earn rewards. Each task has a title, a description, a reward, and an icon. Users can start a task, and the task will be marked as "started". Once the user completes the task, it will be marked as "completed".

## API Endpoints

### Mining

- `POST /api/mining/start`: Starts a new mining session.
  - **Request Body**:
    ```json
    {
      "mining_type": "airdrop",
      "user_id": "user123"
    }
    ```
  - **Response**:
    ```json
    [
      {
        "id": 1,
        "created_at": "2021-06-23T12:00:00.000Z",
        "mining_type": "airdrop",
        "user_id": "user123",
        "rate_per_hour": 1,
        "duration_hours": 5,
        "total_reward": 5,
        "start_time": "2021-06-23T12:00:00.000Z",
        "end_time": "2021-06-23T17:00:00.000Z",
        "status": "active"
      }
    ]
    ```

## Database Schema

### mining_sessions

| Column          | Type      | Description                            |
| --------------- | --------- | -------------------------------------- |
| `id`            | int8      | Primary Key                            |
| `created_at`    | timestamptz|                                        |
| `mining_type`   | text      | Type of mining                         |
| `rate_per_hour` | float8    | PX tokens per hour                     |
| `duration_hours`| int8      | Mining duration in hours               |
| `total_reward`  | float8    | Total tokens to be earned              |
| `start_time`    | timestamptz| When mining started                    |
| `end_time`      | timestamptz| When mining ends                       |
| `status`        | text      | Mining session status                  |
| `user_id`       | text      | User who started mining                |

### tasks

| Column        | Type   | Description                       |
| ------------- | ------ | --------------------------------- |
| `id`          | int8   | Primary Key                       |
| `created_at`  | timestamptz|                               |
| `title`       | text   | Task title                        |
| `description` | text   | Task description                  |
| `reward`      | float8 | Energy reward for completing task |
| `icon`        | text   | Task icon type                    |
| `status`      | text   | Task status                       |
| `user_id`     | text   | User who started the task         |
| `completed_at`| timestamptz| When task was completed           |

### user_tasks

| Column       | Type      | Description               |
| ------------ | --------- | ------------------------- |
| `id`         | int8      | Primary Key               |
| `created_at` | timestamptz|                           |
| `user_id`    | text      | User who started the task |
| `task_id`    | int8      | The task that was started |
| `status`     | text      | Task status               |
| `started_at` | timestamptz| When task was started     |
| `completed_at`| timestamptz| When task was completed   |
