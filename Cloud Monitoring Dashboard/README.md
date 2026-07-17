# ☁️ Cloud Monitoring Dashboard

A production-ready, real-time AWS cloud monitoring dashboard built with React.js, Node.js, and AWS SDK v3. Monitor EC2 instances, Lambda functions, S3 buckets, and CloudWatch metrics from a single unified interface.

---

## 📋 Project Description

Cloud Monitoring Dashboard is a full-stack web application that provides real-time visibility into your AWS infrastructure. It aggregates metrics from Amazon EC2, S3, Lambda, and CloudWatch into an intuitive, responsive dashboard with interactive charts, dark mode, and auto-refresh capabilities.

> **Suitable for:** B.Tech Cloud Computing Mini Project · Portfolio · GitHub Showcase

---

## 🎯 Objectives

- Provide a unified view of AWS cloud resources
- Visualize performance metrics with interactive Chart.js graphs
- Monitor CloudWatch alarms and log events in real time
- Enable resource search and filtering across services
- Support dark/light mode with responsive design

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                   React Frontend                     │
│  (Vite + Tailwind CSS + Chart.js + React Router)    │
└────────────────────┬────────────────────────────────┘
                     │ HTTP (Axios)
┌────────────────────▼────────────────────────────────┐
│               Express.js Backend                     │
│         REST API  ·  AWS SDK v3  ·  dotenv           │
└──────┬──────────┬──────────┬──────────┬─────────────┘
       │          │          │          │
  ┌────▼───┐ ┌───▼───┐ ┌───▼───┐ ┌───▼──────────┐
  │  EC2   │ │  S3   │ │Lambda │ │ CloudWatch   │
  │  API   │ │  API  │ │  API  │ │ Logs API     │
  └────────┘ └───────┘ └───────┘ └──────────────┘
```

---

## ☁️ AWS Services Used

| Service | Purpose |
|---|---|
| Amazon EC2 | Instance inventory and status monitoring |
| Amazon S3 | Bucket listing and storage metrics |
| AWS Lambda | Function inventory and invocation metrics |
| Amazon CloudWatch | CPU, network, disk metrics and alarms |
| CloudWatch Logs | Log group browsing and event streaming |
| IAM | Secure API access via access keys |

---

## ✨ Features

- ✅ Real-time dashboard with auto-refresh every 30 seconds
- ✅ EC2 instance monitoring with CPU and network charts
- ✅ S3 bucket storage and object count metrics
- ✅ Lambda invocation, error, and duration tracking
- ✅ CloudWatch alarms with state visualization
- ✅ CloudWatch Logs browser with recent events
- ✅ Interactive Line and Bar charts (Chart.js)
- ✅ Dark mode with persistent preference
- ✅ Responsive layout (mobile + desktop)
- ✅ Resource search and filtering
- ✅ Loading skeletons and error handling
- ✅ Toast notifications
- ✅ User authentication (demo)

---

## 📁 Folder Structure

```
cloud-monitoring-dashboard/
├── client/                        # React frontend
│   ├── src/
│   │   ├── charts/                # Chart.js components
│   │   │   ├── chartConfig.js
│   │   │   ├── LineChart.jsx
│   │   │   ├── BarChart.jsx
│   │   │   └── MultiLineChart.jsx
│   │   ├── components/            # Reusable UI components
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Topbar.jsx
│   │   │   ├── StatCard.jsx
│   │   │   ├── StatusBadge.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── PageHeader.jsx
│   │   │   ├── SkeletonCard.jsx
│   │   │   └── ErrorAlert.jsx
│   │   ├── context/               # React context providers
│   │   │   ├── AuthContext.jsx
│   │   │   └── ThemeContext.jsx
│   │   ├── hooks/                 # Custom React hooks
│   │   │   ├── useFetch.js
│   │   │   └── useSearch.js
│   │   ├── layouts/
│   │   │   └── DashboardLayout.jsx
│   │   ├── pages/                 # Route-level pages
│   │   │   ├── Landing.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EC2Monitoring.jsx
│   │   │   ├── StorageMonitoring.jsx
│   │   │   ├── LambdaMonitoring.jsx
│   │   │   ├── CloudWatchLogs.jsx
│   │   │   ├── Settings.jsx
│   │   │   └── NotFound.jsx
│   │   ├── services/
│   │   │   └── api.js             # Axios API client
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── server/                        # Node.js backend
│   ├── config/
│   │   └── aws.js                 # AWS SDK client setup
│   ├── controllers/               # Route handler logic
│   │   ├── dashboardController.js
│   │   ├── ec2Controller.js
│   │   ├── cloudwatchController.js
│   │   ├── lambdaController.js
│   │   ├── storageController.js
│   │   ├── networkController.js
│   │   └── logsController.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── routes/                    # Express route definitions
│   │   ├── dashboard.js
│   │   ├── ec2.js
│   │   ├── cloudwatch.js
│   │   ├── lambda.js
│   │   ├── storage.js
│   │   ├── network.js
│   │   └── logs.js
│   ├── services/                  # AWS SDK business logic
│   │   ├── ec2Service.js
│   │   ├── cloudwatchService.js
│   │   ├── lambdaService.js
│   │   ├── storageService.js
│   │   └── logsService.js
│   ├── utils/
│   │   ├── metricsHelper.js
│   │   └── dateUtils.js
│   ├── server.js
│   └── package.json
│
├── .env.example
├── .gitignore
└── README.md
```

---

## 🚀 Installation

### Prerequisites

- Node.js v18+
- npm v9+
- AWS Account with IAM credentials

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/cloud-monitoring-dashboard.git
cd cloud-monitoring-dashboard
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../client
npm install
```

---

## ⚙️ Configuration

### Environment Variables

Create a `.env` file inside the `server/` directory:

```bash
cp .env.example server/.env
```

Edit `server/.env`:

```env
PORT=5000
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key_id
AWS_SECRET_ACCESS_KEY=your_secret_access_key
```

| Variable | Description | Example |
|---|---|---|
| `PORT` | Backend server port | `5000` |
| `AWS_REGION` | AWS region to monitor | `us-east-1` |
| `AWS_ACCESS_KEY_ID` | IAM user access key | `AKIA...` |
| `AWS_SECRET_ACCESS_KEY` | IAM user secret key | `wJalr...` |

---

## 🔐 AWS IAM Permissions

Attach the following read-only policy to your IAM user:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "ec2:DescribeInstances",
        "ec2:DescribeInstanceStatus",
        "cloudwatch:GetMetricStatistics",
        "cloudwatch:DescribeAlarms",
        "cloudwatch:ListMetrics",
        "s3:ListAllMyBuckets",
        "s3:GetBucketLocation",
        "lambda:ListFunctions",
        "logs:DescribeLogGroups",
        "logs:FilterLogEvents"
      ],
      "Resource": "*"
    }
  ]
}
```

---

## ▶️ Run Commands

### Start Backend (Development)

```bash
cd server
npm run dev
# Server runs on http://localhost:5000
```

### Start Frontend (Development)

```bash
cd client
npm run dev
# App runs on http://localhost:3000
```

### Production Build (Frontend)

```bash
cd client
npm run build
```

### Login Credentials (Demo)

```
Username: admin
Password: admin123
```

---

## 📸 Dashboard Screenshots

> _Screenshots will be added after deployment._

| Page | Description |
|---|---|
| Landing Page | Hero section with feature highlights |
| Dashboard Overview | Summary cards + alarms + EC2 status |
| EC2 Monitoring | Instance list + CPU + network charts |
| S3 Storage | Bucket list + storage metrics |
| Lambda Monitoring | Function list + invocations + errors |
| CloudWatch Logs | Log groups + recent events |
| Settings | Region, refresh interval, dark mode |

---

## 🌐 Deployment Guide

### Frontend → Vercel

1. Push the `client/` folder to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Set **Root Directory** to `client`
4. Set **Build Command**: `npm run build`
5. Set **Output Directory**: `dist`
6. Add environment variable: `VITE_API_URL=https://your-backend.onrender.com`
7. Deploy

Update `client/src/services/api.js` baseURL:
```js
baseURL: import.meta.env.VITE_API_URL || "/api"
```

### Backend → Render

1. Push the `server/` folder to GitHub
2. Go to [render.com](https://render.com) → New Web Service → Connect repo
3. Set **Root Directory** to `server`
4. Set **Build Command**: `npm install`
5. Set **Start Command**: `npm start`
6. Add environment variables: `PORT`, `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`
7. Deploy

---

## 🧪 Testing Guide

### Test Backend APIs

```bash
# Health check
curl http://localhost:5000/api/health

# Dashboard summary
curl http://localhost:5000/api/dashboard

# EC2 instances
curl http://localhost:5000/api/ec2

# CloudWatch alarms
curl http://localhost:5000/api/cloudwatch/alarms

# Lambda functions
curl http://localhost:5000/api/lambda

# S3 buckets
curl http://localhost:5000/api/storage

# CloudWatch logs
curl http://localhost:5000/api/logs
```

### Verify CloudWatch Metrics

```bash
# CPU metrics for a specific instance
curl http://localhost:5000/api/cloudwatch/cpu/i-1234567890abcdef0

# Network traffic
curl http://localhost:5000/api/network/i-1234567890abcdef0

# Available metrics
curl "http://localhost:5000/api/cloudwatch/metrics?namespace=AWS/EC2"
```

### Monitor EC2

1. Navigate to `/dashboard/ec2`
2. Click any instance in the left panel
3. CPU Utilization and Network charts load automatically
4. Use the search bar to filter by name, ID, or type

### Monitor S3

1. Navigate to `/dashboard/storage`
2. Click any bucket to view storage size and object count charts
3. CloudWatch S3 metrics update daily (AWS limitation)

### Monitor Lambda

1. Navigate to `/dashboard/lambda`
2. Click any function to view invocations, errors, and duration
3. Charts show last 24 hours of data

---

## 🔮 Future Enhancements

| Feature | Description |
|---|---|
| RDS Monitoring | Database CPU, connections, storage metrics |
| ECS/EKS Monitoring | Container and cluster health |
| Cost Explorer | AWS billing and cost breakdown |
| SNS Alerts | Email/SMS notifications on alarm state |
| Multi-Account | Support for multiple AWS accounts |
| Custom Dashboards | Drag-and-drop widget layout |
| Terraform IaC | Infrastructure as Code for deployment |
| CI/CD Pipeline | GitHub Actions for automated deployment |
| WebSocket | True real-time push updates |
| Export Reports | PDF/CSV metric export |

---

## 🛠️ Tech Stack Summary

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS |
| Charts | Chart.js, react-chartjs-2 |
| Routing | React Router DOM v6 |
| HTTP Client | Axios |
| Backend | Node.js, Express.js |
| AWS SDK | @aws-sdk v3 (modular) |
| Notifications | react-hot-toast |
| Icons | react-icons |

---

## 👨‍💻 Author

Built as a B.Tech Cloud Computing Mini Project.

---

## 📄 License

MIT License — free to use for academic and personal projects.
