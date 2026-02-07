export interface TimeSeriesData {
  date: string;
  value: number;
}

export interface QuerySource {
  name: string;
  percentage: number;
  count: number;
  color: string;
}

export interface DashboardData {
  users: {
    total: number;
    active: number;
    inactive: number;
  };
  uniqueLogins: number;
  queriesExecuted: number;
  avgResponseTimeWorkflow: number;
  firewallApiCalls: number;
  avgResponseTimeFirewall: number;
  uniqueLoginsTimeSeries: TimeSeriesData[];
  queriesExecutedTimeSeries: TimeSeriesData[];
  avgResponseTimeWorkflowTimeSeries: TimeSeriesData[];
  firewallApiCallsTimeSeries: TimeSeriesData[];
  avgResponseTimeFirewallTimeSeries: TimeSeriesData[];
  queriesBySource: QuerySource[];
}

// Generate time series data with realistic patterns
const generateColumnData = (days: number, baseValue: number, variance: number): TimeSeriesData[] => {
  const data: TimeSeriesData[] = [];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const today = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    // Format: "Jan 14" or "Feb 5"
    const monthName = months[date.getMonth()];
    const day = date.getDate();
    const dateStr = `${monthName} ${day}`;
    
    // Add some variation
    const value = baseValue + Math.random() * variance;
    data.push({ 
      date: dateStr, 
      value: Math.max(0, Math.round(value * 10) / 10)
    });
  }
  
  return data;
};

const generateAreaData = (days: number, baseValue: number, variance: number): TimeSeriesData[] => {
  const data: TimeSeriesData[] = [];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const today = new Date();
  
  let previousValue = baseValue;
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    const monthName = months[date.getMonth()];
    const day = date.getDate();
    const dateStr = `${monthName} ${day}`;
    
    // Create smoother transitions
    const change = (Math.random() - 0.5) * variance * 0.3;
    previousValue = Math.max(0, previousValue + change);
    
    data.push({ 
      date: dateStr, 
      value: Math.round(previousValue * 10) / 10
    });
  }
  
  return data;
};

// Mock dashboard data
export const fetchDashboardData = async (days: number = 90): Promise<DashboardData> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  return {
    users: {
      total: 577,
      active: 543,
      inactive: 34,
    },
    uniqueLogins: 374,
    queriesExecuted: 371.8,
    avgResponseTimeWorkflow: 10.5,
    firewallApiCalls: 12.5,
    avgResponseTimeFirewall: 2.47,
    uniqueLoginsTimeSeries: generateColumnData(days, 4, 3),
    queriesExecutedTimeSeries: generateAreaData(days, 4.5, 2),
    avgResponseTimeWorkflowTimeSeries: generateAreaData(days, 12, 4),
    firewallApiCallsTimeSeries: generateColumnData(days, 150, 80),
    avgResponseTimeFirewallTimeSeries: generateAreaData(days, 2.5, 1.5),
    queriesBySource: [
      { name: 'Slack', percentage: 97, count: 1243, color: '#E91E63' },
      { name: 'Microsoft Teams', percentage: 3, count: 38, color: '#5E35B1' },
      { name: 'AWS Cloud', percentage: 73, count: 934, color: '#FF9800' },
      { name: 'Google Cloud', percentage: 2.1, count: 27, color: '#4285F4' },
      { name: 'Oracle', percentage: 99, count: 1268, color: '#F44336' },
      { name: 'G Suite Gmail', percentage: 0, count: 809, color: '#9E9E9E' },
    ],
  };
};
