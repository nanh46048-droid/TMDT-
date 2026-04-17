export const analyticsService = {
  async getKpiSummary() {
    return {
      totalSales: 1254,
      totalOrders: 43,
      netProfit: 11270,
      netProfitMargin: 59,
      avgOrderValue: 29,
    };
  },

  async getChartData() {
    return {
      salesVolume: [
        { name: '1 Oct', thisMonth: 400, lastMonth: 240 },
        { name: '5 Oct', thisMonth: 520, lastMonth: 700 },
        { name: '10 Oct', thisMonth: 600, lastMonth: 900 },
        { name: '15 Oct', thisMonth: 780, lastMonth: 650 },
        { name: '20 Oct', thisMonth: 900, lastMonth: 800 },
        { name: '25 Oct', thisMonth: 1050, lastMonth: 950 },
        { name: '30 Oct', thisMonth: 1254, lastMonth: 1025 },
      ],
      orderVolume: [
        { name: '1 Oct', thisMonth: 10, lastMonth: 6 },
        { name: '5 Oct', thisMonth: 18, lastMonth: 22 },
        { name: '10 Oct', thisMonth: 25, lastMonth: 35 },
        { name: '15 Oct', thisMonth: 30, lastMonth: 28 },
        { name: '20 Oct', thisMonth: 38, lastMonth: 42 },
        { name: '25 Oct', thisMonth: 42, lastMonth: 38 },
        { name: '30 Oct', thisMonth: 43, lastMonth: 35 },
      ],
    };
  },

  async getRevenueDetails() {
    return {
      totalRevenue: 1254000,
      targetRevenue: 1500000,
      growthRate: 15.4,
      monthlyRevenue: [
        { month: 'Jan', revenue: 65000, expenses: 40000 },
        { month: 'Feb', revenue: 78000, expenses: 44000 },
        { month: 'Mar', revenue: 60000, expenses: 38000 },
        { month: 'Apr', revenue: 85000, expenses: 48000 },
        { month: 'May', revenue: 95000, expenses: 51000 },
        { month: 'Jun', revenue: 110000, expenses: 55000 },
        { month: 'Jul', revenue: 130000, expenses: 62000 },
        { month: 'Aug', revenue: 125000, expenses: 60000 },
        { month: 'Sep', revenue: 145000, expenses: 66000 },
        { month: 'Oct', revenue: 160000, expenses: 70000 },
        { month: 'Nov', revenue: 195000, expenses: 85000 },
        { month: 'Dec', revenue: 220000, expenses: 95000 },
      ],
      revenueByCategory: [
        { name: 'Electronics', value: 450000, color: '#3b82f6' },
        { name: 'Fashion', value: 320000, color: '#f59e0b' },
        { name: 'Home & Living', value: 250000, color: '#10b981' },
        { name: 'Beauty', value: 134000, color: '#ec4899' },
        { name: 'Others', value: 100000, color: '#6366f1' }
      ],
      recentTransactions: [
        { id: 'TRX-9482', user: 'Nguyen Van A', amount: 1250, status: 'completed', date: '2023-10-30T10:24:00Z' },
        { id: 'TRX-9483', user: 'Tran Thi B', amount: 340, status: 'completed', date: '2023-10-30T11:05:00Z' },
        { id: 'TRX-9484', user: 'Le Van C', amount: 4500, status: 'pending', date: '2023-10-30T14:30:00Z' },
        { id: 'TRX-9485', user: 'Pham D', amount: 890, status: 'completed', date: '2023-10-31T09:12:00Z' },
        { id: 'TRX-9486', user: 'Hoang E', amount: 2100, status: 'failed', date: '2023-10-31T15:45:00Z' },
      ]
    };
  },

  async getReportsData() {
    return {
      metrics: {
        returnRate: 2.4,
        conversionRate: 4.8,
        totalTraffic: 48500,
        avgSessionDuration: '3m 24s'
      },
      campaignPerformance: [
        { name: 'Khuyến mãi Hè', spend: 4000, revenue: 12000 },
        { name: 'Black Friday', spend: 8000, revenue: 35000 },
        { name: 'Xả kho T10', spend: 2000, revenue: 5000 },
        { name: 'Tết Nguyên Đán', spend: 10000, revenue: 42000 },
        { name: 'Sinh nhật Store', spend: 5000, revenue: 18000 },
      ],
      recentReports: [
        { id: 'REP-001', name: 'Báo cáo doanh thu tháng 10', date: '2023-11-01', author: 'Admin', type: 'Tài chính', status: 'Hoàn thành' },
        { id: 'REP-002', name: 'Phân tích hành vi khách hàng', date: '2023-11-02', author: 'Marketing Dept', type: 'UX/UI', status: 'Đang xử lý' },
        { id: 'REP-003', name: 'Hiệu suất chiến dịch Black Friday', date: '2023-11-28', author: 'Admin', type: 'Marketing', status: 'Hoàn thành' },
        { id: 'REP-004', name: 'Thống kê hoàn trả hàng Q3', date: '2023-10-05', author: 'Support Team', type: 'Chăm sóc KH', status: 'Hoàn thành' },
        { id: 'REP-005', name: 'Dự báo doanh số cuối năm', date: '2023-11-15', author: 'Analytics AI', type: 'Dự báo', status: 'Lỗi' },
      ]
    };
  },

  async getCustomerDemographics() {
    return {
      kpis: {
        totalCustomers: 12450,
        avgHeight: 168.4,
        avgWeight: 65.2,
      },
      heightDistribution: [
        { range: '< 150cm', count: 450 },
        { range: '150 - 159cm', count: 2800 },
        { range: '160 - 169cm', count: 4500 },
        { range: '170 - 179cm', count: 3200 },
        { range: '180 - 189cm', count: 1200 },
        { range: '>= 190cm', count: 300 }
      ],
      weightDistribution: [
        { range: '< 50kg', count: 1200 },
        { range: '50 - 59kg', count: 3500 },
        { range: '60 - 69kg', count: 4100 },
        { range: '70 - 79kg', count: 2200 },
        { range: '80 - 89kg', count: 950 },
        { range: '>= 90kg', count: 500 }
      ],
      recentCustomers: [
        { id: 'CUST-3921', name: 'Nguyễn Văn A', height: 175, weight: 72 },
        { id: 'CUST-3922', name: 'Trần Thị Mỹ Duyên', height: 158, weight: 55 },
        { id: 'CUST-3923', name: 'Lê Hoàng Phong', height: 182, weight: 88 },
        { id: 'CUST-3924', name: 'Phạm Thu Trang', height: 162, weight: 51 },
        { id: 'CUST-3925', name: 'Võ Minh Thắng', height: 169, weight: 68 },
        { id: 'CUST-3926', name: 'Đặng Tuấn Anh', height: 178, weight: 75 },
      ]
    };
  }
};
