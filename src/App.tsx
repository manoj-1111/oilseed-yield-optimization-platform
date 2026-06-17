import { useState } from 'react';
import { 
  Sprout, 
  TrendingUp, 
  Droplets, 
  CloudRain, 
  BarChart3, 
  MapPin, 
  Calendar,
  AlertTriangle,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
  Settings,
  Bell,
  Search,
  Menu,
  Leaf,
  Wheat,
  Thermometer,
  Wind,
  Cloud,
  Download,
  Filter,
  Plus,
  ChevronRight,
  Target,
  Award,
  Clock,
  Users
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';

// Types
interface CropData {
  id: string;
  name: string;
  variety: string;
  field: string;
  plantedDate: string;
  expectedHarvest: string;
  healthScore: number;
  yieldEstimate: number;
  status: 'healthy' | 'warning' | 'critical';
}

interface FieldData {
  id: string;
  name: string;
  area: number;
  cropType: string;
  soilMoisture: number;
  soilPH: number;
  nitrogenLevel: number;
  phosphorusLevel: number;
  potassiumLevel: number;
}

interface WeatherData {
  temp: number;
  humidity: number;
  rainfall: number;
  forecast: string;
  windSpeed: number;
}

interface OptimizationTip {
  id: string;
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  category: 'irrigation' | 'fertilizer' | 'pest' | 'harvest';
}

// Mock Data
const cropData: CropData[] = [
  { id: '1', name: 'Canola', variety: 'Hybrid A1', field: 'Field A', plantedDate: '2024-03-15', expectedHarvest: '2024-08-20', healthScore: 92, yieldEstimate: 2.8, status: 'healthy' },
  { id: '2', name: 'Sunflower', variety: 'SunMax Pro', field: 'Field B', plantedDate: '2024-04-01', expectedHarvest: '2024-09-10', healthScore: 87, yieldEstimate: 2.4, status: 'healthy' },
  { id: '3', name: 'Soybean', variety: 'YieldMax 3000', field: 'Field C', plantedDate: '2024-03-20', expectedHarvest: '2024-08-25', healthScore: 78, yieldEstimate: 3.1, status: 'warning' },
  { id: '4', name: 'Canola', variety: 'Golden Seed', field: 'Field D', plantedDate: '2024-03-10', expectedHarvest: '2024-08-15', healthScore: 95, yieldEstimate: 3.0, status: 'healthy' },
];

const fieldData: FieldData[] = [
  { id: '1', name: 'Field A', area: 150, cropType: 'Canola', soilMoisture: 65, soilPH: 6.8, nitrogenLevel: 45, phosphorusLevel: 30, potassiumLevel: 180 },
  { id: '2', name: 'Field B', area: 200, cropType: 'Sunflower', soilMoisture: 58, soilPH: 7.2, nitrogenLevel: 52, phosphorusLevel: 28, potassiumLevel: 165 },
  { id: '3', name: 'Field C', area: 175, cropType: 'Soybean', soilMoisture: 42, soilPH: 6.5, nitrogenLevel: 38, phosphorusLevel: 25, potassiumLevel: 145 },
  { id: '4', name: 'Field D', area: 120, cropType: 'Canola', soilMoisture: 72, soilPH: 6.9, nitrogenLevel: 48, phosphorusLevel: 32, potassiumLevel: 175 },
];

const weatherData: WeatherData = {
  temp: 24,
  humidity: 68,
  rainfall: 12,
  forecast: 'Partly Cloudy',
  windSpeed: 15,
};

const optimizationTips: OptimizationTip[] = [
  { id: '1', title: 'Increase Irrigation in Field C', description: 'Soil moisture is below optimal levels (42%). Increase irrigation by 20% for next 5 days.', impact: 'high', category: 'irrigation' },
  { id: '2', title: 'Apply Nitrogen Fertilizer', description: 'Field C shows nitrogen deficiency. Apply 50kg/ha of nitrogen fertilizer.', impact: 'high', category: 'fertilizer' },
  { id: '3', title: 'Monitor for Aphids', description: 'Current weather conditions favor aphid development. Schedule pest inspection.', impact: 'medium', category: 'pest' },
  { id: '4', title: 'Optimal Harvest Window', description: 'Field D canola reaching maturity. Plan harvest within 7-10 days for maximum yield.', impact: 'high', category: 'harvest' },
];

const yieldHistoryData = [
  { month: 'Jan', canola: 2.1, sunflower: 1.8, soybean: 2.5 },
  { month: 'Feb', canola: 2.3, sunflower: 1.9, soybean: 2.6 },
  { month: 'Mar', canola: 2.5, sunflower: 2.1, soybean: 2.8 },
  { month: 'Apr', canola: 2.4, sunflower: 2.3, soybean: 2.7 },
  { month: 'May', canola: 2.6, sunflower: 2.5, soybean: 2.9 },
  { month: 'Jun', canola: 2.8, sunflower: 2.4, soybean: 3.1 },
];

const soilAnalysisData = [
  { name: 'Nitrogen', value: 45, optimal: 50 },
  { name: 'Phosphorus', value: 30, optimal: 35 },
  { name: 'Potassium', value: 175, optimal: 180 },
  { name: 'pH Level', value: 68, optimal: 70 },
];

const cropDistributionData = [
  { name: 'Canola', value: 45, color: '#84cc16' },
  { name: 'Sunflower', value: 30, color: '#fbbf24' },
  { name: 'Soybean', value: 25, color: '#22c55e' },
];

// Components
function StatCard({ title, value, change, changeType, icon: Icon, color }: any) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{value}</p>
          <div className={`flex items-center mt-2 ${changeType === 'positive' ? 'text-emerald-600' : 'text-red-500'}`}>
            {changeType === 'positive' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
            <span className="text-sm font-medium">{change}</span>
          </div>
        </div>
        <div className={`p-4 rounded-xl ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
}

function CropCard({ crop }: { crop: CropData }) {
  const statusColors = {
    healthy: 'bg-emerald-100 text-emerald-700',
    warning: 'bg-amber-100 text-amber-700',
    critical: 'bg-red-100 text-red-700',
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-all hover:border-emerald-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl">
            <Leaf className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">{crop.name}</h3>
            <p className="text-sm text-slate-500">{crop.variety}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[crop.status]}`}>
          {crop.status.charAt(0).toUpperCase() + crop.status.slice(1)}
        </span>
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-slate-500">Field</span>
          <span className="font-medium text-slate-700">{crop.field}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-500">Health Score</span>
          <span className="font-medium text-slate-700">{crop.healthScore}%</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-500">Yield Estimate</span>
          <span className="font-medium text-emerald-600">{crop.yieldEstimate} t/ha</span>
        </div>
        
        <div className="pt-3 border-t border-slate-100">
          <div className="flex justify-between text-xs text-slate-500 mb-1">
            <span>Planted: {crop.plantedDate}</span>
            <span>Harvest: {crop.expectedHarvest}</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-emerald-500 to-green-500 h-2 rounded-full" 
              style={{ width: `${crop.healthScore}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function OptimizationCard({ tip }: { tip: OptimizationTip }) {
  const impactColors = {
    high: 'bg-red-100 text-red-700 border-red-200',
    medium: 'bg-amber-100 text-amber-700 border-amber-200',
    low: 'bg-blue-100 text-blue-700 border-blue-200',
  };

  const categoryIcons = {
    irrigation: Droplets,
    fertilizer: Sprout,
    pest: AlertTriangle,
    harvest: Wheat,
  };

  const Icon = categoryIcons[tip.category];

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-all">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-slate-100 rounded-xl">
          <Icon className="w-5 h-5 text-slate-600" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-slate-900">{tip.title}</h4>
            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${impactColors[tip.impact]}`}>
              {tip.impact.toUpperCase()} IMPACT
            </span>
          </div>
          <p className="text-sm text-slate-600">{tip.description}</p>
        </div>
      </div>
    </div>
  );
}

function WeatherWidget() {
  return (
    <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 text-white">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-blue-100 text-sm">Current Weather</p>
          <p className="text-4xl font-bold mt-1">{weatherData.temp}°C</p>
        </div>
        <Cloud className="w-16 h-16 text-blue-200" />
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <Droplets className="w-5 h-5 mx-auto mb-1 text-blue-200" />
          <p className="text-xs text-blue-100">Humidity</p>
          <p className="font-semibold">{weatherData.humidity}%</p>
        </div>
        <div className="text-center">
          <CloudRain className="w-5 h-5 mx-auto mb-1 text-blue-200" />
          <p className="text-xs text-blue-100">Rainfall</p>
          <p className="font-semibold">{weatherData.rainfall}mm</p>
        </div>
        <div className="text-center">
          <Wind className="w-5 h-5 mx-auto mb-1 text-blue-200" />
          <p className="text-xs text-blue-100">Wind</p>
          <p className="font-semibold">{weatherData.windSpeed}km/h</p>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-blue-400/30">
        <p className="text-sm text-blue-100">Forecast: {weatherData.forecast}</p>
      </div>
    </div>
  );
}

function SoilAnalysisChart() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
      <h3 className="font-semibold text-slate-900 mb-4">Soil Nutrient Analysis</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={soilAnalysisData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis type="number" stroke="#64748b" />
          <YAxis dataKey="name" type="category" stroke="#64748b" width={80} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#fff', 
              border: '1px solid #e2e8f0', 
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
            }} 
          />
          <Legend />
          <Bar dataKey="value" name="Current" fill="#10b981" radius={[0, 4, 4, 0]} />
          <Bar dataKey="optimal" name="Optimal" fill="#94a3b8" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function YieldTrendChart() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-900">Yield Trends (t/ha)</h3>
        <div className="flex gap-2">
          <button className="px-3 py-1 text-xs font-medium bg-emerald-100 text-emerald-700 rounded-full">6M</button>
          <button className="px-3 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 rounded-full">1Y</button>
          <button className="px-3 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 rounded-full">All</button>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={yieldHistoryData}>
          <defs>
            <linearGradient id="colorCanola" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#84cc16" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#84cc16" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorSunflower" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorSoybean" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="month" stroke="#64748b" />
          <YAxis stroke="#64748b" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#fff', 
              border: '1px solid #e2e8f0', 
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
            }} 
          />
          <Legend />
          <Area type="monotone" dataKey="canola" name="Canola" stroke="#84cc16" fillOpacity={1} fill="url(#colorCanola)" strokeWidth={2} />
          <Area type="monotone" dataKey="sunflower" name="Sunflower" stroke="#fbbf24" fillOpacity={1} fill="url(#colorSunflower)" strokeWidth={2} />
          <Area type="monotone" dataKey="soybean" name="Soybean" stroke="#22c55e" fillOpacity={1} fill="url(#colorSoybean)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function CropDistributionChart() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
      <h3 className="font-semibold text-slate-900 mb-4">Crop Distribution</h3>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={cropDistributionData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
          >
            {cropDistributionData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#fff', 
              border: '1px solid #e2e8f0', 
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
            }} 
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-4 grid grid-cols-3 gap-4 text-center">
        {cropDistributionData.map((crop) => (
          <div key={crop.name}>
            <p className="text-2xl font-bold" style={{ color: crop.color }}>{crop.value}%</p>
            <p className="text-xs text-slate-500">{crop.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function FieldTable() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-slate-900">Field Overview</h3>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-emerald-600 bg-emerald-50 rounded-xl hover:bg-emerald-100 transition-colors">
            <Plus className="w-4 h-4" />
            Add Field
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Field</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Area (ha)</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Crop</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Soil Moisture</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">pH Level</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {fieldData.map((field) => (
              <tr key={field.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-100 rounded-lg">
                      <MapPin className="w-4 h-4 text-emerald-600" />
                    </div>
                    <span className="font-medium text-slate-900">{field.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600">{field.area}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 text-xs font-medium bg-slate-100 text-slate-700 rounded-full">{field.cropType}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-slate-100 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${field.soilMoisture > 60 ? 'bg-emerald-500' : field.soilMoisture > 45 ? 'bg-amber-500' : 'bg-red-500'}`}
                        style={{ width: `${field.soilMoisture}%` }}
                      />
                    </div>
                    <span className="text-sm text-slate-600">{field.soilMoisture}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600">{field.soilPH}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${field.soilMoisture > 55 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                    {field.soilMoisture > 55 ? 'Optimal' : 'Attention'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="text-emerald-600 hover:text-emerald-700 font-medium text-sm flex items-center gap-1">
                    View Details <ChevronRight className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Sidebar({ isOpen, onClose, activeTab, setActiveTab }: any) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'crops', label: 'Crop Management', icon: Wheat },
    { id: 'fields', label: 'Field Analytics', icon: MapPin },
    { id: 'optimization', label: 'Optimization', icon: Target },
    { id: 'reports', label: 'Reports', icon: Download },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 transform transition-transform duration-300 lg:transform-none ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">AgriYield Pro</h1>
              <p className="text-xs text-slate-500">Yield Optimization</p>
            </div>
          </div>
        </div>
        
        <nav className="px-4 py-4">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => {
                    setActiveTab(item.id);
                    onClose();
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    activeTab === item.id
                      ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg shadow-emerald-200'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <Award className="w-5 h-5 text-emerald-600" />
              <span className="font-semibold text-slate-900">Pro Plan</span>
            </div>
            <p className="text-xs text-slate-600 mb-3">Access all premium features</p>
            <button className="w-full py-2 text-xs font-medium bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors">
              Upgrade Now
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

function Header({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onMenuClick} className="lg:hidden p-2 hover:bg-slate-100 rounded-lg">
            <Menu className="w-5 h-5 text-slate-600" />
          </button>
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search fields, crops..."
              className="pl-10 pr-4 py-2 w-64 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="relative p-2 hover:bg-slate-100 rounded-lg">
            <Bell className="w-5 h-5 text-slate-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-slate-900">Farm Manager</p>
              <p className="text-xs text-slate-500">admin@agriyield.com</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function DashboardContent() {
  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Yield"
          value="2.7 t/ha"
          change="+12.5%"
          changeType="positive"
          icon={TrendingUp}
          color="bg-gradient-to-br from-emerald-500 to-green-600"
        />
        <StatCard
          title="Active Fields"
          value="4"
          change="+1"
          changeType="positive"
          icon={MapPin}
          color="bg-gradient-to-br from-blue-500 to-indigo-600"
        />
        <StatCard
          title="Avg Health Score"
          value="88%"
          change="+5.2%"
          changeType="positive"
          icon={Leaf}
          color="bg-gradient-to-br from-amber-500 to-orange-600"
        />
        <StatCard
          title="Optimization Tips"
          value="4"
          change="2 urgent"
          changeType="negative"
          icon={AlertTriangle}
          color="bg-gradient-to-br from-red-500 to-rose-600"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <YieldTrendChart />
          <FieldTable />
        </div>
        <div className="space-y-6">
          <WeatherWidget />
          <CropDistributionChart />
          <SoilAnalysisChart />
        </div>
      </div>

      {/* Crops Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-900">Active Crops</h2>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-emerald-600 bg-emerald-50 rounded-xl hover:bg-emerald-100 transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cropData.map((crop) => (
            <CropCard key={crop.id} crop={crop} />
          ))}
        </div>
      </div>

      {/* Optimization Tips */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-900">Optimization Recommendations</h2>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors">
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {optimizationTips.map((tip) => (
            <OptimizationCard key={tip.id} tip={tip} />
          ))}
        </div>
      </div>
    </div>
  );
}

function CropsContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Crop Management</h2>
          <p className="text-slate-500 mt-1">Monitor and manage all your oilseed crops</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-white bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl hover:shadow-lg hover:shadow-emerald-200 transition-all">
          <Plus className="w-4 h-4" />
          Add New Crop
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cropData.map((crop) => (
          <CropCard key={crop.id} crop={crop} />
        ))}
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h3 className="font-semibold text-slate-900 mb-4">Crop Performance Comparison</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={yieldHistoryData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #e2e8f0', 
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }} 
            />
            <Legend />
            <Bar dataKey="canola" name="Canola" fill="#84cc16" radius={[4, 4, 0, 0]} />
            <Bar dataKey="sunflower" name="Sunflower" fill="#fbbf24" radius={[4, 4, 0, 0]} />
            <Bar dataKey="soybean" name="Soybean" fill="#22c55e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function FieldsContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Field Analytics</h2>
          <p className="text-slate-500 mt-1">Detailed analysis of all your fields</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <YieldTrendChart />
        <SoilAnalysisChart />
      </div>

      <FieldTable />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-6 text-white">
          <Droplets className="w-8 h-8 mb-4 opacity-80" />
          <p className="text-emerald-100 text-sm">Avg Soil Moisture</p>
          <p className="text-3xl font-bold mt-1">59.25%</p>
          <p className="text-emerald-100 text-sm mt-2">Across all fields</p>
        </div>
        <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-6 text-white">
          <Thermometer className="w-8 h-8 mb-4 opacity-80" />
          <p className="text-amber-100 text-sm">Avg Soil pH</p>
          <p className="text-3xl font-bold mt-1">6.85</p>
          <p className="text-amber-100 text-sm mt-2">Optimal range</p>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 text-white">
          <Target className="w-8 h-8 mb-4 opacity-80" />
          <p className="text-blue-100 text-sm">Total Area</p>
          <p className="text-3xl font-bold mt-1">645 ha</p>
          <p className="text-blue-100 text-sm mt-2">Under cultivation</p>
        </div>
      </div>
    </div>
  );
}

function OptimizationContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Optimization Center</h2>
          <p className="text-slate-500 mt-1">AI-powered recommendations for maximum yield</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-white bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl hover:shadow-lg hover:shadow-emerald-200 transition-all">
          <Target className="w-4 h-4" />
          Run Analysis
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-8 h-8 text-emerald-600" />
          </div>
          <p className="text-3xl font-bold text-slate-900">+18.5%</p>
          <p className="text-slate-500 text-sm mt-1">Potential Yield Increase</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-center">
          <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-amber-600" />
          </div>
          <p className="text-3xl font-bold text-slate-900">4</p>
          <p className="text-slate-500 text-sm mt-1">Action Items</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-slate-900">12</p>
          <p className="text-slate-500 text-sm mt-1">Completed Tasks</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-center">
          <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-purple-600" />
          </div>
          <p className="text-3xl font-bold text-slate-900">7d</p>
          <p className="text-slate-500 text-sm mt-1">Avg Implementation</p>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Priority Recommendations</h3>
        <div className="space-y-4">
          {optimizationTips.map((tip) => (
            <OptimizationCard key={tip.id} tip={tip} />
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h3 className="font-semibold text-slate-900 mb-4">Optimization History</h3>
        <div className="space-y-4">
          {[
            { date: '2024-06-15', action: 'Applied nitrogen fertilizer to Field C', result: '+8% yield improvement', status: 'completed' },
            { date: '2024-06-10', action: 'Adjusted irrigation schedule for Field A', result: '+5% soil moisture', status: 'completed' },
            { date: '2024-06-05', action: 'Pest control treatment in Field B', result: 'Prevented crop damage', status: 'completed' },
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-slate-900">{item.action}</p>
                <p className="text-sm text-slate-500">{item.date} • {item.result}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ReportsContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Reports & Analytics</h2>
          <p className="text-slate-500 mt-1">Download and analyze your farm data</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-white bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl hover:shadow-lg hover:shadow-emerald-200 transition-all">
          <Download className="w-4 h-4" />
          Export All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: 'Yield Summary Report', description: 'Comprehensive yield analysis for all crops', date: 'Jun 2024', icon: BarChart3 },
          { title: 'Soil Health Report', description: 'Detailed soil nutrient analysis', date: 'Jun 2024', icon: Leaf },
          { title: 'Weather Impact Analysis', description: 'Weather effects on crop performance', date: 'May 2024', icon: Cloud },
          { title: 'Optimization Results', description: 'ROI from implemented recommendations', date: 'Jun 2024', icon: Target },
          { title: 'Field Performance', description: 'Individual field productivity metrics', date: 'Jun 2024', icon: MapPin },
          { title: 'Season Forecast', description: 'Predictive yield forecasts', date: 'Jul 2024', icon: Calendar },
        ].map((report, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-all cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-emerald-50 rounded-xl">
                <report.icon className="w-6 h-6 text-emerald-600" />
              </div>
              <Download className="w-5 h-5 text-slate-400 hover:text-emerald-600 transition-colors" />
            </div>
            <h3 className="font-semibold text-slate-900">{report.title}</h3>
            <p className="text-sm text-slate-500 mt-1">{report.description}</p>
            <p className="text-xs text-slate-400 mt-4">{report.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsContent() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Settings</h2>
        <p className="text-slate-500 mt-1">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-900 mb-4">Farm Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Farm Name</label>
              <input type="text" defaultValue="Green Valley Farms" className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
              <input type="text" defaultValue="Saskatchewan, Canada" className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Total Area (hectares)</label>
              <input type="number" defaultValue="645" className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-900 mb-4">Notifications</h3>
          <div className="space-y-4">
            {[
              { label: 'Weather Alerts', description: 'Get notified about severe weather', enabled: true },
              { label: 'Optimization Tips', description: 'Receive AI-powered recommendations', enabled: true },
              { label: 'Crop Health Alerts', description: 'Alerts for crop health issues', enabled: true },
              { label: 'Harvest Reminders', description: 'Reminders for optimal harvest times', enabled: false },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-900">{item.label}</p>
                  <p className="text-sm text-slate-500">{item.description}</p>
                </div>
                <button className={`w-12 h-6 rounded-full transition-colors ${item.enabled ? 'bg-emerald-500' : 'bg-slate-200'}`}>
                  <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${item.enabled ? 'translate-x-6' : 'translate-x-0.5'}`} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardContent />;
      case 'crops':
        return <CropsContent />;
      case 'fields':
        return <FieldsContent />;
      case 'optimization':
        return <OptimizationContent />;
      case 'reports':
        return <ReportsContent />;
      case 'settings':
        return <SettingsContent />;
      default:
        return <DashboardContent />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      
      <div className="flex-1 flex flex-col min-h-screen">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="flex-1 p-6 overflow-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
