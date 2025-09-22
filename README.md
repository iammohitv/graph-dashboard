# Graph Dashboard

A modern, interactive dashboard application built with Next.js that visualizes data using pie and bar charts. The application features token-based authentication, date filtering, and real-time data refresh capabilities.

## Features

- 🔐 **Token Authentication**: Secure login with token validation
- 📊 **Multiple Dashboards**: Three different dashboard views with unique chart combinations
- 📈 **Interactive Charts**: Pie and bar chart visualizations using Chart.js
- 📅 **Date Filtering**: Filter data by date range
- 🔄 **Manual Refresh**: Refresh data on demand
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🎨 **Modern UI**: Clean, professional interface with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd graph-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Usage

1. **Login**: Enter the demo token `valid-token-123` to access the dashboard
2. **Select Dashboard**: Choose from Dashboard 1, 2, or 3 using the dashboard selector
3. **Filter by Date**: Use the date pickers to filter data by date range
4. **Refresh Data**: Click the refresh button to reload data
5. **Logout**: Use the logout button to return to the login screen

### Dashboard Views

- **Dashboard 1 - Sales Analytics**: Sales distribution pie chart and monthly revenue bar chart
- **Dashboard 2 - Marketing Performance**: Campaign performance bar chart and traffic sources pie chart
- **Dashboard 3 - Customer Analytics**: Customer acquisition bar chart, customer segments pie chart, and satisfaction score bar chart

## Demo Token

For testing purposes, use the following token:
```
valid-token-123
```

## API Endpoints

### GET /api/graph-data

Fetches graph data based on the provided parameters.

**Headers:**
- `Authorization: Bearer <token>`

**Query Parameters:**
- `dashboardId`: Dashboard ID (`dashboard-1`, `dashboard-2`, or `dashboard-3`)
- `startDate`: Start date filter (YYYY-MM-DD)
- `endDate`: End date filter (YYYY-MM-DD)

**Response:**
```json
{
  "success": true,
  "data": {
    "dashboardId": "dashboard-1",
    "title": "Sales Analytics Dashboard",
    "charts": [
      {
        "type": "pie" | "bar",
        "title": "Chart Title",
        "data": {
          "labels": ["Label1", "Label2", ...],
          "datasets": [{
            "label": "Dataset Label",
            "data": [1, 2, 3, ...],
            "backgroundColor": ["#FF6384", "#36A2EB", ...]
          }]
        }
      }
    ]
  },
  "filters": {
    "startDate": "2024-01-01",
    "endDate": "2024-12-31"
  }
}
```

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Chart.js with react-chartjs-2
- **Icons**: Lucide React
- **State Management**: React Context API

## Project Structure

```
src/
├── app/
│   ├── api/graph-data/
│   │   └── route.ts          # API endpoint for graph data
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main page component
├── components/
│   ├── BarChart.tsx          # Bar chart component
│   ├── Dashboard.tsx         # Main dashboard component
│   ├── GraphControls.tsx     # Controls for filters and refresh
│   ├── LoginForm.tsx         # Authentication form
│   └── PieChart.tsx          # Pie chart component
└── contexts/
    └── AuthContext.tsx       # Authentication context
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Customization

1. **Chart Data**: Modify the dummy data in `/src/app/api/graph-data/route.ts`
2. **Styling**: Update Tailwind classes in component files
3. **Authentication**: Implement real token validation logic
4. **API Integration**: Replace dummy data with real API calls

## License

This project is open source and available under the [MIT License](LICENSE).