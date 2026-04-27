<template>
  <AppShell>
    <TopBar
      title="资产全景分析"
      subtitle="多元化配置，稳健穿越周期"
      search-placeholder="搜索资产类目或账户..."
      :show-badge="true"
    />

    <div class="asset-overview">
      <div class="card glass asset-list-card">
        <div class="card-header">
          <h3>资产配置比例</h3>
          <button class="text-btn" type="button">下载分析报告</button>
        </div>
        <div class="asset-list">
          <div v-for="asset in assetsAllocation" :key="asset.name" class="asset-item">
            <div class="asset-info">
              <div class="asset-icon" :class="asset.iconClass"><i :class="asset.icon"></i></div>
              <div>
                <div class="asset-name">{{ asset.name }}</div>
                <div class="asset-desc">{{ asset.description }}</div>
              </div>
            </div>
            <div>
              <div class="asset-value">¥ {{ formatCurrency(asset.value) }}</div>
              <div class="asset-percent">占比 {{ asset.percent }}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="card glass">
        <div class="card-header">
          <h3>资产分布视图</h3>
        </div>
        <div class="asset-chart-container">
          <canvas ref="assetsChartRef"></canvas>
        </div>
      </div>
    </div>

    <div class="card glass">
      <div class="card-header">
        <h3>我的账户列表</h3>
        <button class="btn btn-primary compact-btn" type="button"><i class="fa-solid fa-plus"></i> 添加账户</button>
      </div>
      <div class="table-responsive">
        <table class="transactions-table">
          <thead>
            <tr>
              <th>账户类型</th>
              <th>账号尾号</th>
              <th>开户时间</th>
              <th>状态</th>
              <th>账户余额</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="account in accountList" :key="account.tail">
              <td>
                <div class="tx-user">
                  <div class="tx-icon" :class="account.iconStyle"><i :class="account.icon"></i></div>
                  <div>
                    <div class="tx-title">{{ account.title }}</div>
                    <div class="tx-date">{{ account.subtitle }}</div>
                  </div>
                </div>
              </td>
              <td>{{ account.tail }}</td>
              <td>{{ account.openedAt }}</td>
              <td><span class="tx-status status-completed">{{ account.status }}</span></td>
              <td class="tx-amount">{{ account.balance }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </AppShell>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import AppShell from '../components/AppShell.vue';
import TopBar from '../components/TopBar.vue';
import { accountList, assetsAllocation } from '../data/appData';

const assetsChartRef = ref(null);
const assetsChart = ref(null);

function formatCurrency(value) {
  return value.toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

onMounted(() => {
  if (!assetsChartRef.value || !window.Chart) return;
  const ctx = assetsChartRef.value.getContext('2d');
  window.Chart.defaults.color = '#66706a';
  window.Chart.defaults.font.family = "'Outfit', sans-serif";
  assetsChart.value = new window.Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: assetsAllocation.map((item) => item.name),
      datasets: [
        {
          data: assetsAllocation.map((item) => item.value),
          backgroundColor: ['#1f5c4a', '#2d7a61', '#44504a', '#8a908c'],
          borderColor: '#ffffff',
          borderWidth: 4,
          hoverOffset: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '75%',
      plugins: {
        legend: {
          position: 'right',
          labels: {
            padding: 20,
            usePointStyle: true,
            font: { size: 13 },
          },
        },
        tooltip: {
          backgroundColor: 'rgba(255, 255, 255, 0.96)',
          titleColor: '#1f1f1f',
          bodyColor: '#1f1f1f',
          borderColor: 'rgba(210, 218, 210, 1)',
          borderWidth: 1,
          padding: 12,
          callbacks: {
            label(context) {
              return ` ¥ ${context.parsed.toLocaleString('zh-CN')}`;
            },
          },
        },
      },
    },
  });
});

onBeforeUnmount(() => {
  assetsChart.value?.destroy();
});
</script>
