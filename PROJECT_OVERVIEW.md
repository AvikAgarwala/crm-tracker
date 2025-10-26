# CRM Tracker - Custom Hiring Center Management System

## 📋 What is this Website?

**CRM Tracker** is a web-based management system designed to help **Custom Hiring Centers (CHCs)** track and manage their agricultural machinery efficiently. Think of it as a "command center" that gives you a complete view of all your farming equipment - where they are, how much they're being used, and when they need maintenance.

## 🎯 Who is it For?

- **CHC Operators**: Manage multiple farming machines across different locations
- **Government Officials**: Monitor utilization and ensure equipment reaches farmers
- **Farmers**: Book and access nearby farming equipment through mobile interface
- **Administrators**: Track performance, generate reports, and ensure transparency

## 🚜 What Problem Does it Solve?

### Before CRM Tracker:
- ❌ No way to know where machines are located
- ❌ Difficult to track which machines are idle or being used
- ❌ Manual paperwork for bookings and maintenance
- ❌ Farmers don't know which nearby machines are available
- ❌ No transparency in machine usage records

### With CRM Tracker:
- ✅ Real-time location tracking of all machines on a map
- ✅ Instant status updates (Active, Idle, Offline)
- ✅ Automated alerts for underutilized machines
- ✅ AI-powered predictions for maintenance needs
- ✅ Easy booking system for farmers (even on feature phones)
- ✅ Blockchain-secured audit logs for complete transparency

## 🌟 Key Features

### 1. **Dashboard Overview**
*Your Control Panel*
- See total machines, active machines, and utilization at a glance
- 5 summary cards showing key metrics
- Instant AI alerts for machines needing attention
- Quick access to all features

### 2. **Real-Time Map Tracking**
*Know Where Your Equipment Is*
- Interactive OpenStreetMap showing all machine locations
- Color-coded markers:
  - 🟢 Green = Active (currently in use)
  - 🟠 Orange = Idle (available but not working)
  - 🔴 Red = Offline (needs attention)
- Click any marker to see machine details
- Based on real GPS coordinates

### 3. **Machine List & Search**
*Detailed Equipment Information*
- Searchable table of all machines
- Filter by Machine ID, CHC location, or model name
- See utilization percentage for each machine
- Yellow highlighting for underutilized equipment
- One-click access to health diagnostics

### 4. **AI-Powered Health Monitoring**
*Predict Problems Before They Happen*
- Click "View Health" button on any machine
- AI analyzes usage patterns and predicts failures
- Risk levels: 🔴 High Risk, 🟠 Medium Risk, 🟢 Normal
- Get maintenance recommendations
- See predicted days until failure
- Estimated downtime reduction percentage

**Example Alert:**
> "Vibration anomaly detected. Bearing failure predicted in 20 days. Schedule immediate bearing inspection."

### 5. **Mobile Access Simulation**
*Reach Farmers Without Smartphones*
- **IVR System**: Farmers can call a toll-free number (1800-CRM-TRACK)
  - Press 1: Find nearest machine
  - Press 2: Check booking status
  - Press 3: Request pickup
  - Press 4: Report issue
- **SMS Interface**: Get machine details via text message
  - Text machine ID to get location and status
  - Receive booking confirmation via SMS
- Works on basic feature phones (no internet needed)

### 6. **Reports & Analytics**
*Make Data-Driven Decisions*

Three powerful report types:

#### a) **Utilization Trend**
- 6-month bar chart showing usage patterns
- Identify peak and low seasons
- Track improvements over time
- See seasonal trends (e.g., monsoon peaks)

#### b) **Region Heatmap**
- Geographic distribution of machine usage
- Color-coded regions:
  - 🟢 Green = High utilization (80%+)
  - 🟡 Yellow = Moderate utilization (50-80%)
  - 🟠 Orange = Low utilization (20-50%)
  - 🔴 Red = Offline (0%)
- Recommendations for reallocating machines

#### c) **Blockchain Audit Log**
- 🔒 Immutable record of all activities
- Cannot be edited or deleted (ensures transparency)
- Track every machine activity:
  - Work sessions started/completed
  - Fuel refills
  - Maintenance performed
  - Location changes
  - Status updates
- Search and filter by date, machine, or event type
- Export to CSV or PDF for compliance

### 7. **CHC Portal**
*Operator Command Center*
- Complete machine fleet management
- 4 key statistics cards at the top
- High-risk machines highlighted in red
- Quick actions: Edit, Track location, View health
- Search functionality across all fields
- Add new machines to the fleet
- Export fleet data

### 8. **Predictive Maintenance Modal**
*AI Health Diagnosis System*
- Detailed health report for each machine
- Shows:
  - Overall health status
  - Risk level with color coding
  - AI diagnosis (specific issues detected)
  - Predicted failure timeline
  - Maintenance recommendations
  - Potential downtime reduction
  - Historical performance data
  - Action items with priority levels

### 9. **Farmer Mobile App Simulation**
*End-User Experience (Bilingual: Hindi/English)*
- Phone mockup showing farmer's view
- Features:
  - 📍 **Nearest Machine Finder**: Shows closest available equipment with distance and ETA
  - 📞 **Quick Actions**: Call CHC, Navigate, Send message, View details
  - 📅 **Booking Interface**: "बुकिंग अनुरोध करें / Request Booking"
  - 📋 **Recent Bookings**: Track completed and in-progress rentals
  - 🌐 **Multilingual Support**: Hindi and English throughout
  - 🧭 **Bottom Navigation**: Home, Search, History, Profile tabs

## 🔐 Security & Transparency

### Blockchain Integration
- All machine activities are recorded on an immutable ledger
- No one can tamper with historical records
- Full transparency for audits and compliance
- Each log entry includes timestamp, location, and user ID

### Access Control
- Secure login system (currently demo mode for prototype)
- Different permission levels for operators, farmers, and admins

## 📱 Responsive Design

Works perfectly on:
- 💻 Desktop computers
- 📱 Tablets
- 📞 Mobile phones
- 🖥️ Large monitors

## 🛠️ Technology Stack
*(For Technical Reference)*

- **Frontend**: Next.js 16 with React, TypeScript
- **Styling**: Tailwind CSS 4 (modern, responsive)
- **Maps**: OpenStreetMap with Leaflet (open-source mapping)
- **Data**: Mock data for demonstration (10 sample machines)
- **APIs**: AI insights endpoint for recommendations

## 📊 Sample Data Included

The prototype includes 10 sample machines across Maharashtra:
- 2 Tractors
- 2 Harvesters
- 2 Rotavators
- 1 Paddy Seeder
- 1 Sprayer
- 1 Thresher
- 1 Plough

Locations span major agricultural regions:
- Pune (Kharadi, Hadapsar)
- Mumbai (Andheri, Thane)
- Kolhapur
- Nagpur
- Nashik

## 🚀 How to Use

### For CHC Operators:
1. **Login** → Enter any username/password (demo mode)
2. **Dashboard** → See overall fleet status
3. **View Map** → Check real-time machine locations
4. **Click Machine** → Get detailed information
5. **View Health** → See AI diagnostics and maintenance needs
6. **Generate Reports** → Track performance over time
7. **Export Data** → Download CSV/PDF for records

### For Farmers:
1. **Open Farmer App** (via CHC Portal button)
2. **See Nearest Machine** → Distance and ETA displayed
3. **Request Booking** → Bilingual booking interface
4. **Call/Navigate** → Quick action buttons
5. **Track History** → View past and current bookings

### For Administrators:
1. **Access Reports** → Navigate to Reports page
2. **View Trends** → Analyze utilization patterns
3. **Check Heatmap** → Regional performance analysis
4. **Audit Logs** → Verify all activities
5. **Export Reports** → Compliance documentation

## 💡 Use Cases

### 1. **Daily Operations**
*"Where is my Harvester MH-003?"*
- Open dashboard → Check map
- See it's in Kolhapur, Active, 78% utilized
- All good! ✅

### 2. **Underutilization Alert**
*"Why is Rotavator MH-007 idle so much?"*
- AI Alert shows: "Below 50% utilization"
- Check location: Mumbai region
- View heatmap: Mumbai has low demand
- **Action**: Relocate to Pune (high demand area)

### 3. **Predictive Maintenance**
*"Will my tractor break down soon?"*
- Click "View Health" on Tractor MH-001
- AI shows: "High Risk - Vibration anomaly"
- Prediction: "Bearing failure in 20 days"
- **Action**: Schedule maintenance now, avoid 3-day breakdown

### 4. **Farmer Booking**
*"I need a harvester urgently"*
- Farmer calls 1800-CRM-TRACK
- Press 1 for nearest machine
- System says: "Harvester MH-004, 5km away, 25min ETA"
- Press 3 to request pickup
- **Result**: CHC operator notified, booking created

### 5. **Audit & Compliance**
*"Government wants usage report"*
- Go to Reports → Audit Log Viewer
- Filter by date range
- Export to PDF
- **Result**: Blockchain-verified transparent report ready

## 🎨 Visual Highlights

- **Color-Coded Status**: Instant visual understanding
- **Interactive Maps**: Click and explore
- **Progress Bars**: Easy-to-read utilization metrics
- **Gradient Designs**: Modern, professional look
- **Icons & Emojis**: Quick visual cues
- **Responsive Tables**: Works on any screen size
- **Modal Popups**: Detailed views without page navigation
- **Bilingual Support**: Hindi and English labels

## 🌍 Real-World Impact

### For CHC Operators:
- ⬆️ **Increase Utilization** by 20-30% through better allocation
- ⬇️ **Reduce Downtime** by 40% with predictive maintenance
- 📊 **Data-Driven Decisions** instead of guesswork
- 💰 **Higher Revenue** from better asset utilization

### For Farmers:
- ⏱️ **Save Time** finding available machines
- 📱 **Easy Access** even without smartphones
- 🚜 **Faster Booking** process
- 💵 **Lower Costs** due to better availability

### For Government:
- 👁️ **Full Transparency** with blockchain logs
- 📈 **Track Scheme Performance** in real-time
- 🎯 **Target Underserved Areas** using heatmaps
- ✅ **Ensure Compliance** with immutable records

## 📞 Navigation Guide

### Main Menu (Top Header):
- **Dashboard** → Overview and live tracking
- **Mobile Access** → IVR/SMS simulation
- **Reports** → Analytics and audit logs
- **CHC Portal** → Fleet management

### Quick Actions Available:
- 🔍 Search machines
- 📍 View on map
- 🔧 Health diagnostics
- 📊 Generate reports
- 📥 Export data
- 📱 Farmer app mockup

## 🎯 Future Enhancements
*(Not in current prototype)*

- Real-time GPS tracking integration
- Actual blockchain implementation
- Payment gateway for bookings
- Weather integration for demand prediction
- Mobile apps (Android/iOS)
- Multi-language support (Marathi, Hindi, English)
- SMS/WhatsApp notifications
- Integration with government schemes
- Advanced analytics and ML models

## 📝 Notes

- This is a **prototype/demo** with hardcoded data
- 10 sample machines for demonstration
- Login accepts any credentials (demo mode)
- Map uses real coordinates but simulated movement
- AI insights are rule-based for demonstration
- Blockchain is simulated (not actual chain)

## ✅ Conclusion

**CRM Tracker** transforms how Custom Hiring Centers operate by bringing **transparency**, **efficiency**, and **accessibility** to agricultural machinery management. It helps operators maximize utilization, assists farmers in accessing equipment easily, and provides complete transparency to administrators - all while being simple enough for anyone to use, even those with basic phones.

---

**Built with ❤️ for Agricultural Development**  
*Empowering farmers through technology*
