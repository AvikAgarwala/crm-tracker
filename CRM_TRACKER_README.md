# CRM Tracker - Machine Fleet Management Prototype

A responsive Next.js 14 prototype dashboard for tracking and managing Custom Hiring Center (CHC) machinery with real-time visualization and AI-driven insights.

## 🎯 Project Overview

This prototype simulates a "live" dashboard using hardcoded data, focusing on:
- **Responsive Design**: Mobile-first approach with desktop optimization
- **Real-time Tracking**: Visual map-based machine location monitoring
- **AI-Driven Insights**: Automated alerts for underutilized equipment
- **Utilization Analytics**: Comprehensive fleet performance metrics

## 🚀 Features

### 1. Authentication System
- **Login Gate Component** (`components/LoginGate.tsx`)
- Minimalist full-screen login interface
- Dummy authentication (any credentials work)
- Session state management

### 2. Dashboard Layout
- **Responsive Grid System**
  - Mobile: Vertical stack layout
  - Desktop: Two-column layout (1/3 sidebar + 2/3 map)
- Modern header with branding and user info
- Real-time clock display

### 3. Summary Metrics
- **Total Machines**: Fleet size overview
- **Active/Idle/Offline Status**: Real-time status breakdown
- **Average Utilization**: Fleet-wide efficiency metric
- Visual progress indicators with color coding

### 4. Live Machine Map
- **Interactive Map Component** (`components/Map.tsx`)
- Color-coded markers:
  - 🟢 Green: Active machines
  - 🟠 Orange: Idle machines
  - 🔴 Red: Offline machines
- Click-to-view machine details
- Pulse animation for active units
- Status legend for easy reference

### 5. Machine List & Analytics
- **Searchable Table** (`components/MachineList.tsx`)
- Filter by ID, CHC Name, or Model
- Conditional highlighting for underutilized machines (⚠️)
- Warning threshold: <30% utilization OR >72 idle hours
- Responsive table design

### 6. AI-Driven Insights
- **Serverless API** (`app/api/insights/route.ts`)
- Automated detection of:
  - High-risk underutilization
  - Offline equipment alerts
- **Smart Recommendations**:
  - Reallocation suggestions
  - Maintenance alerts
- Real-time banner notifications

## 📁 Project Structure

```
prototype/
├── app/
│   ├── api/
│   │   └── insights/
│   │       └── route.ts          # AI insights API endpoint
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout with auth gate
│   └── page.tsx                  # Main dashboard page
├── components/
│   ├── AIAlert.tsx               # AI insights banner
│   ├── LoginGate.tsx             # Authentication component
│   ├── MachineList.tsx           # Machine table with search
│   ├── Map.tsx                   # Live tracking map
│   └── SummaryCards.tsx          # Metrics dashboard
├── data/
│   └── mock.ts                   # Mock machine data (10 machines)
├── types/
│   └── index.ts                  # TypeScript interfaces
└── package.json
```

## 🛠️ Tech Stack

- **Framework**: Next.js 16.0.0 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **State Management**: React Hooks (useState, useEffect)
- **API**: Next.js API Routes (Serverless)

## 📊 Mock Data

The prototype includes 10 diverse machine records with:
- Various locations across Maharashtra (Pune, Mumbai, Nashik, Kolhapur, Nagpur, Solapur, Thane)
- Different machine models (Rotavator, Cultivator, Harvester, Planter, Sprayer, Seeder)
- Mixed statuses (Active, Idle, Offline)
- Realistic utilization percentages (0-95%)
- Varied idle hours (4-168 hours)

## 🚦 Getting Started

### Prerequisites
- Node.js 20+
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd prototype
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

### Login
- Click "Sign In" with any username/password to access the dashboard

## 🎨 Key Components

### SummaryCards
Displays aggregate metrics with icon-based visualization:
- Total machine count
- Status breakdown (Active/Idle/Offline)
- Average utilization with progress bar

### MachineList
Filterable table with:
- Search functionality
- Conditional formatting for underutilized assets
- Responsive design for mobile/desktop

### Map
Interactive visualization featuring:
- Normalized coordinates for Maharashtra region
- Status-based marker colors
- Click-to-view detailed machine info
- Animated active machine indicators

### AIAlert
Real-time insights panel showing:
- High-priority alerts
- Machine-specific recommendations
- Auto-refresh capability

## 🔧 Customization

### Adding Real Mapbox Integration

To use actual Mapbox maps instead of the placeholder:

1. Install dependencies:
```bash
npm install react-map-gl mapbox-gl
npm install -D @types/mapbox-gl
```

2. Get a Mapbox API key from [mapbox.com](https://www.mapbox.com/)

3. Update `components/Map.tsx` to use `react-map-gl`:
```typescript
import Map, { Marker } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
```

4. Add your API key to `.env.local`:
```
NEXT_PUBLIC_MAPBOX_TOKEN=your_token_here
```

### Modifying Mock Data

Edit `data/mock.ts` to add/modify machines:
```typescript
{
  id: 'MH-011',
  model: 'NewModel-X1',
  status: 'Active',
  utilizationPercentage: 75,
  idleHours: 20,
  lastReported: '2025-10-26T10:00:00Z',
  lat: 18.5204,
  lng: 73.8567,
  chcName: 'CHC New Location',
}
```

### Adjusting Warning Thresholds

Modify `components/MachineList.tsx`:
```typescript
const isUnderutilized = (machine: CRMMachine) => {
  return machine.utilizationPercentage < 40 || machine.idleHours > 96;
  // Change 40 and 96 to your desired thresholds
};
```

## 🎯 Features Demonstrated

### Part 1: Data Structure ✅
- TypeScript interfaces for type safety
- Mock data with diverse machine profiles

### Part 2: Authentication ✅
- Login gate with state management
- Conditional rendering in layout

### Part 3: Dashboard Layout ✅
- Responsive grid system
- Summary metrics cards
- Real-time clock display

### Part 4: Live Map ✅
- Interactive visualization
- Color-coded status markers
- Click-to-view details

### Part 5: Analytics Table ✅
- Searchable machine list
- Conditional formatting
- Warning indicators

### Part 6: AI Insights ✅
- Serverless API route
- Automated recommendations
- Attention-grabbing alerts

## 📱 Responsive Design

- **Mobile (< 640px)**: Single-column stacked layout
- **Tablet (640px - 1024px)**: Optimized spacing and font sizes
- **Desktop (> 1024px)**: Two-column layout with sidebar + main content

## 🔄 Future Enhancements

1. **Real-time Data**: WebSocket integration for live updates
2. **Database Integration**: Replace mock data with actual DB
3. **User Authentication**: Implement proper auth (NextAuth.js)
4. **Advanced Analytics**: Charts and graphs (Chart.js, Recharts)
5. **Export Functionality**: PDF/CSV report generation
6. **Notifications**: Push notifications for critical alerts
7. **Multi-language Support**: i18n implementation
8. **Dark Mode**: Theme toggle functionality

## 📄 License

This is a prototype project for demonstration purposes.

## 👥 Support

For questions or issues, please refer to the Next.js documentation:
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

**Built with ❤️ using Next.js 16 and Tailwind CSS 4**
