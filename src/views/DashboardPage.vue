<template>
  <AppShell>
    <TopBar
      title="上午好 <span>裴先生</span>"
      subtitle="欢迎回到您的专属私人财富空间，市场一切安好。"
      search-placeholder="搜索交易记录、资产或专属服务..."
      :show-badge="true"
    />

    <div class="dashboard-grid">
      <div class="card glass premium-card">
        <div class="card-header">
          <h3>总资产折合 (CNY)</h3>
          <div class="premium-badge"><i class="fa-solid fa-shield-halved"></i> 资金最高级别保障中</div>
        </div>
        <div class="balance-display">
          <h2>¥ {{ totals.assetsWhole }}.<span>{{ totals.assetsDecimal }}</span></h2>
          <div class="trend positive">
            <i class="fa-solid fa-arrow-trend-up"></i>
            <span>+4.2% 与上月相比</span>
          </div>
        </div>
        <div class="balance-actions">
          <button class="btn btn-primary" type="button" @click="showDepositModal = true">
            <i class="fa-solid fa-plus"></i> 存入资金
          </button>
          <RouterLink class="btn btn-secondary" to="/transfer">
            <i class="fa-solid fa-paper-plane"></i> 全球汇款
          </RouterLink>
        </div>
      </div>

      <div class="card glass stat-card">
        <div class="stat-icon income"><i class="fa-solid fa-arrow-down-long"></i></div>
        <div class="stat-info">
          <p>本月入账合计</p>
          <h4>¥ {{ formatMoney(totals.income) }}</h4>
        </div>
      </div>

      <div class="card glass stat-card">
        <div class="stat-icon expense"><i class="fa-solid fa-arrow-up-long"></i></div>
        <div class="stat-info">
          <p>本月支出合计</p>
          <h4>¥ {{ formatMoney(totals.expense) }}</h4>
        </div>
      </div>

      <div class="card glass stat-card">
        <div class="stat-icon investment"><i class="fa-solid fa-gem"></i></div>
        <div class="stat-info">
          <p>累计投资净收益</p>
          <h4>+ ¥ 645,890.00</h4>
        </div>
      </div>
    </div>

    <div class="secondary-grid">
      <div class="card glass chart-card">
        <div class="card-header">
          <h3>资产走势全览（近 6 个月）</h3>
          <select v-model="selectedAsset" class="custom-select">
            <option>全部资产</option>
            <option>活期存款</option>
            <option>专享理财</option>
          </select>
        </div>
        <div class="chart-container">
          <canvas ref="wealthChartRef"></canvas>
        </div>
      </div>

      <div class="card glass transfer-card">
        <div class="card-header">
          <h3>极速转账</h3>
          <button class="text-btn" type="button">管理收款人</button>
        </div>
        <div class="transfer-form">
          <div class="recent-contacts">
            <div v-for="contact in quickContacts" :key="contact.name" class="contact" :title="contact.name">
              <img :src="contact.avatar" :alt="contact.name" />
            </div>
            <div class="contact add-new" title="添加新收款人"><i class="fa-solid fa-plus"></i></div>
          </div>
          <div class="input-group">
            <label>转账金额</label>
            <div class="amount-input">
              <span>¥</span>
              <input v-model="quickTransferAmount" type="number" placeholder="0.00" />
            </div>
          </div>
          <RouterLink class="btn btn-primary full-width" to="/transfer">立即确认</RouterLink>
        </div>
      </div>
    </div>

    <div class="card glass transactions-card">
      <div class="card-header">
        <h3>近期资金动向</h3>
        <button class="text-btn" type="button">查看完整账单</button>
      </div>
      <div class="table-responsive">
        <table class="transactions-table">
          <thead>
            <tr>
              <th>交易对象 / 说明</th>
              <th>日期</th>
              <th>类别</th>
              <th>交易状态</th>
              <th>金额</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="loadingTransactions">
              <td colspan="5" class="table-empty">正在连接 Aura 专属安全通道...</td>
            </tr>
            <tr v-else-if="transactions.length === 0">
              <td colspan="5" class="table-empty">暂无交易记录</td>
            </tr>
            <tr v-for="tx in transactions" :key="tx.id || `${tx.name}-${tx.date}`">
              <td>
                <div class="tx-user">
                  <div class="tx-icon"><i :class="tx.icon"></i></div>
                  <div>
                    <div class="tx-title">{{ tx.name }}</div>
                    <div class="tx-date">{{ tx.date }}</div>
                  </div>
                </div>
              </td>
              <td>{{ splitDate(tx.date) }}</td>
              <td>{{ tx.category }}</td>
              <td><span class="tx-status" :class="`status-${tx.status}`">{{ tx.statusText }}</span></td>
              <td class="tx-amount" :class="{ positive: tx.amount > 0 }">
                {{ tx.amount > 0 ? '+ ¥ ' : '- ¥ ' }}{{ formatMoney(Math.abs(tx.amount)) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <DepositModal
      v-model="showDepositModal"
      :amount="depositAmount"
      :loading="depositing"
      @update:amount="depositAmount = $event"
      @confirm="submitDeposit"
    />
    <ToastStack :toasts="toasts" />
  </AppShell>
</template>

<script setup>
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue';
import { RouterLink } from 'vue-router';
import AppShell from '../components/AppShell.vue';
import DepositModal from '../components/DepositModal.vue';
import ToastStack from '../components/ToastStack.vue';
import TopBar from '../components/TopBar.vue';
import { dashboardTrendLabels, dashboardTrendValues, quickContacts } from '../data/appData';
import { createTransaction, fetchTransactions } from '../services/firebase';

const wealthChartRef = ref(null);
const wealthChart = ref(null);
const selectedAsset = ref('全部资产');
const quickTransferAmount = ref('');
const showDepositModal = ref(false);
const depositAmount = ref('');
const depositing = ref(false);
const loadingTransactions = ref(true);
const transactions = ref([]);
const toasts = ref([]);
const totals = reactive({
  assets: 1267,
  income: 3000,
  expense: 1732.73,
  assetsWhole: '1,267',
  assetsDecimal: '00',
});

function formatMoney(value) {
  return Number(value).toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function updateAssetDisplay(value) {
  const [whole, decimal] = formatMoney(value).split('.');
  totals.assetsWhole = whole;
  totals.assetsDecimal = decimal;
}

function splitDate(date) {
  return (date || '').split(',')[0];
}

function pushToast(message, type = 'info') {
  const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  toasts.value.push({ id, message, type });
  window.setTimeout(() => {
    toasts.value = toasts.value.filter((toast) => toast.id !== id);
  }, 2800);
}

async function loadTransactions() {
  loadingTransactions.value = true;
  transactions.value = await fetchTransactions();

  let assets = 1267;
  let income = 3000;
  let expense = 1732.73;

  transactions.value.forEach((tx) => {
    if (!tx.amount) return;
    assets += tx.amount;
    if (tx.amount > 0) income += tx.amount;
    if (tx.amount < 0) expense += Math.abs(tx.amount);
  });

  totals.assets = assets;
  totals.income = income;
  totals.expense = expense;
  updateAssetDisplay(assets);
  loadingTransactions.value = false;
}

async function submitDeposit() {
  const amount = Number.parseFloat(depositAmount.value);
  if (!amount || amount <= 0) {
    pushToast('请输入有效的存入金额。', 'error');
    return;
  }

  depositing.value = true;
  try {
    await createTransaction({
      name: 'Aura 专享资金存入',
      icon: 'fa-solid fa-piggy-bank',
      date:
        new Date().toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' }) +
        ', ' +
        new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      category: '资金转入',
      status: 'completed',
      statusText: '资金入账',
      amount,
    });
    depositAmount.value = '';
    showDepositModal.value = false;
    pushToast(`已成功存入 ¥ ${formatMoney(amount)}`, 'success');
    await loadTransactions();
  } catch (error) {
    pushToast(`存入失败：${error.message}`, 'error');
  } finally {
    depositing.value = false;
  }
}

function initChart() {
  if (!wealthChartRef.value || !window.Chart) return;
  const ctx = wealthChartRef.value.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 0, 300);
  gradient.addColorStop(0, 'rgba(31, 92, 74, 0.22)');
  gradient.addColorStop(1, 'rgba(31, 92, 74, 0.02)');

  window.Chart.defaults.color = '#66706a';
  window.Chart.defaults.font.family = "'Outfit', sans-serif";

  wealthChart.value = new window.Chart(ctx, {
    type: 'line',
    data: {
      labels: dashboardTrendLabels,
      datasets: [
        {
          label: '总资产走势',
          data: dashboardTrendValues,
          borderColor: '#1f5c4a',
          backgroundColor: gradient,
          borderWidth: 3,
          pointBackgroundColor: '#ffffff',
          pointBorderColor: '#1f5c4a',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6,
          fill: true,
          tension: 0.4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(255, 255, 255, 0.96)',
          titleColor: '#1f1f1f',
          bodyColor: '#1f1f1f',
          borderColor: 'rgba(210, 218, 210, 1)',
          borderWidth: 1,
          padding: 12,
          displayColors: false,
          callbacks: {
            label(context) {
              return `¥ ${context.parsed.y.toLocaleString('zh-CN')}`;
            },
          },
        },
      },
      scales: {
        y: {
          beginAtZero: false,
          grid: { color: 'rgba(210, 218, 210, 1)', drawBorder: false },
          ticks: {
            callback(value) {
              return `${(value / 10000).toFixed(0)}万`;
            },
          },
        },
        x: { grid: { display: false, drawBorder: false } },
      },
      interaction: { intersect: false, mode: 'index' },
    },
  });
}

onMounted(async () => {
  updateAssetDisplay(totals.assets);
  initChart();
  await loadTransactions();
});

onBeforeUnmount(() => {
  wealthChart.value?.destroy();
});
</script>
