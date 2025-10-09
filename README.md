# Interactive Analytics Dashboard

A modern, responsive data visualization dashboard built with React that displays real-time financial metrics and analytics through multiple chart types. Features live data updates, interactive tooltips, and a clean, professional interface.

![Dashboard Preview](./dashboardScreenShot.png)

## 🌟 Features

- **Real-time Data Updates**: Automatic data refresh every 3 seconds
- **Multiple Visualization Types**: Line charts, bar charts, pie charts, and area charts
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Interactive Elements**: Hover tooltips, legends, and dynamic data points
- **Key Metrics Display**: Summary cards showing important KPIs with trend indicators
- **Modern UI/UX**: Clean interface with smooth animations and intuitive navigation
- **Performance Optimized**: Fast loading and smooth rendering with Recharts

## 🚀 Demo

[Live Demo](https://dashboard-project-omega-weld.vercel.app)

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Charts Library**: Recharts
- **Icons**: Lucide React
- **Language**: JavaScript (ES6+)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- npm or yarn

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/sbcybersolutions/dataDashboardProject.git
   cd dataDashboardProject
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   Navigate to `http://localhost:5173`

## 📦 Available Scripts

In the project directory, you can run:

### `npm run dev`
Runs the app in development mode. Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

### `npm run build`
Builds the app for production to the `dist` folder. It correctly bundles React in production mode and optimizes the build for the best performance.

### `npm run preview`
Locally preview the production build.

### `npm run lint`
Runs ESLint to check for code quality issues.

## 🚢 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/dashboard-project)

**Method 1: Using Vercel CLI**
```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy to Vercel
vercel
```

**Method 2: Using GitHub Integration**
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Vercel auto-detects Vite configuration
6. Click "Deploy"

### Deploy to Netlify

**Method 1: Using Netlify CLI**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy to Netlify
netlify deploy --prod
```

**Method 2: Drag and Drop**
1. Run `npm run build`
2. Drag the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

**Method 3: GitHub Integration**
1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Click "Deploy"

Create a `netlify.toml` file in the root directory:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Deploy to GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to `package.json`:
   ```json
   "homepage": "https://yourusername.github.io/dashboard-project",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. Update `vite.config.js`:
   ```javascript
   export default defineConfig({
     base: '/dashboard-project/',
     plugins: [react(), tailwindcss()],
   })
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

## 📁 Project Structure

```
dashboard-project/
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── charts/        # Chart components
│   │   │   ├── LineChartCard.jsx
│   │   │   ├── BarChartCard.jsx
│   │   │   ├── PieChartCard.jsx
│   │   │   └── AreaChartCard.jsx
│   │   ├── Header.jsx     # Dashboard header
│   │   └── MetricCard.jsx # KPI metric cards
│   ├── data/
│   │   └── mockData.js    # Mock data generators
│   ├── hooks/
│   │   └── useRealtimeData.js  # Real-time data hook
│   ├── App.jsx            # Main application component
│   ├── index.css          # Global styles with Tailwind
│   └── main.jsx           # Application entry point
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Customization

### Update Data Sources

Replace mock data in `src/data/mockData.js` with your own data sources or API calls:

```javascript
// Example: Fetch from API
export const fetchRevenueData = async () => {
  const response = await fetch('https://api.example.com/revenue');
  return response.json();
};
```

### Modify Chart Types

Recharts supports many chart types. Import and use them:

```javascript
import { 
  ScatterChart, 
  RadarChart, 
  ComposedChart 
} from 'recharts';
```

Visit [Recharts documentation](https://recharts.org/) for more examples.

### Customize Theme Colors

Create or update `tailwind.config.js` for custom colors:

```javascript
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        },
      },
    },
  },
}
```

### Adjust Real-time Update Interval

Modify `src/hooks/useRealtimeData.js`:

```javascript
// Change from 3000ms to 5000ms (5 seconds)
export const useRealtimeData = (initialData, updateInterval = 5000) => {
  // ... rest of code
};
```

### Add Dark Mode

1. Install dependencies:
   ```bash
   npm install next-themes
   ```

2. Wrap your app with theme provider and add toggle button

## 🔮 Future Enhancements

- [ ] Dark mode toggle
- [ ] Date range picker for filtering data
- [ ] Export data to CSV/PDF
- [ ] User authentication and authorization
- [ ] Connect to real API endpoints (REST/GraphQL)
- [ ] Advanced filtering and sorting options
- [ ] Customizable dashboard layouts (drag-and-drop widgets)
- [ ] More chart types (Radar, Scatter, Funnel, Treemap)
- [ ] Data comparison tools (year-over-year, period-over-period)
- [ ] Email/notification system for alerts
- [ ] Multi-language support (i18n)
- [ ] Accessibility improvements (WCAG 2.1 AA compliance)
- [ ] Unit and integration tests
- [ ] Performance monitoring and analytics

## 🧪 Testing

Currently, this project doesn't include tests. To add testing:

**Install testing libraries:**
```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest jsdom
```

**Create test files:**
```javascript
// src/components/__tests__/MetricCard.test.jsx
import { render, screen } from '@testing-library/react';
import MetricCard from '../MetricCard';

test('renders metric card with title', () => {
  render(<MetricCard title="Revenue" value="$100K" change={5} />);
  expect(screen.getByText('Revenue')).toBeInTheDocument();
});
```

## 🐛 Known Issues

No known issues at this time. If you discover a bug, please [open an issue](https://github.com/yourusername/dashboard-project/issues).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. **Fork the Project**
2. **Create your Feature Branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit your Changes**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push to the Branch**
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open a Pull Request**

### Contribution Guidelines

- Follow the existing code style
- Write clear commit messages
- Update documentation as needed
- Add tests for new features
- Ensure all tests pass before submitting PR

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2025 Your Name

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 🏆 Achievements

This project demonstrates:
- ✅ Modern React development with hooks
- ✅ Component-based architecture
- ✅ State management best practices
- ✅ Data visualization techniques
- ✅ Responsive web design
- ✅ Performance optimization
- ✅ Clean, maintainable code
- ✅ Professional UI/UX design

## 📚 Resources

### Documentation
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Recharts Documentation](https://recharts.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)

### Tutorials
- [React Tutorial](https://react.dev/learn)
- [Tailwind CSS Tutorial](https://tailwindcss.com/docs/utility-first)
- [Data Visualization Best Practices](https://www.storytellingwithdata.com/)

## 👤 Author

**Your Name**

- 🌐 Portfolio: [SBCyber.net](https://SBCyber.net)
- 💼 LinkedIn: [Christian Salafia](https://linkedin.com/in/christiansalafia)
- 🐙 GitHub: [@sbcybersolutions](https://github.com/sbcybersolutions)
- 📧 Email: christian@sbcyber.net

## 🙏 Acknowledgments

- [Recharts](https://recharts.org/) for the powerful and flexible charting library
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Lucide](https://lucide.dev/) for the beautiful, consistent icons
- [Vite](https://vitejs.dev/) for the lightning-fast build tool
- [Vercel](https://vercel.com/) for seamless deployment
- The React community for continuous inspiration and support

---

**Made with ❤️ and React**

⭐ If you found this project helpful, please consider giving it a star!

[⬆ back to top](#interactive-analytics-dashboard)
