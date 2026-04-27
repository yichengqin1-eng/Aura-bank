<template>
  <AppShell>
    <TopBar title="转账与国际汇款" subtitle="极速、安全、无缝的高端资金流转通道" />

    <div class="transfer-layout">
      <div class="card glass large-transfer-form">
        <div class="card-header" style="margin-bottom: 32px;">
          <h3>发起新转账</h3>
          <div class="premium-badge"><i class="fa-solid fa-shield-halved"></i> U 盾安全守护中</div>
        </div>

        <div class="form-row">
          <label>转出账户</label>
          <div class="account-selector">
            <div style="display: flex; align-items: center; gap: 16px;">
              <div class="tx-icon soft-green"><i class="fa-regular fa-credit-card"></i></div>
              <div class="account-info">
                <h4>Aura 黑金储蓄卡 (8888)</h4>
                <p>可用余额: ¥ 2,850,000.00</p>
              </div>
            </div>
            <i class="fa-solid fa-chevron-down" style="color: var(--text-muted);"></i>
          </div>
        </div>

        <div class="form-row">
          <label for="payeeName">收款人姓名 / 账号</label>
          <input
            id="payeeName"
            v-model="form.payeeName"
            type="text"
            class="form-input"
            placeholder="输入姓名、银行卡号或手机号匹配..."
          />
        </div>

        <div class="form-row amount-row">
          <label for="transferAmount">转账金额 (CNY)</label>
          <div class="amount-strip">
            <span>¥</span>
            <input
              id="transferAmount"
              v-model="form.amount"
              type="number"
              class="amount-display"
              placeholder="0.00"
            />
          </div>
        </div>

        <div class="form-row">
          <label for="transferRemark">转账附言 (选填)</label>
          <input id="transferRemark" v-model="form.remark" type="text" class="form-input" placeholder="添加备注信息..." />
        </div>

        <div v-if="errorMessage" class="inline-alert">{{ errorMessage }}</div>

        <div style="display: flex; gap: 16px; margin-top: 48px;">
          <button class="btn btn-secondary" type="button" style="flex: 1;">存入草稿</button>
          <button class="btn btn-primary" type="button" style="flex: 2; font-size: 16px; padding: 16px;" :disabled="submitting" @click="submitTransfer">
            <i v-if="submitting" class="fa-solid fa-spinner fa-spin"></i>
            <span>{{ submitting ? '正在处理...' : '下一步：验证密码验证码' }}</span>
          </button>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 24px;">
        <div class="card glass transfer-card">
          <div class="card-header">
            <h3>最近转账联系人</h3>
            <button class="text-btn" type="button">管理</button>
          </div>
          <div class="contacts-grid">
            <div v-for="contact in quickContacts" :key="contact.name" class="contact-tile" @click="form.payeeName = contact.name">
              <div class="contact large-contact" :title="contact.name"><img :src="contact.avatar" :alt="contact.name" /></div>
              <span>{{ contact.name }}</span>
            </div>
            <div class="contact-tile">
              <div class="contact add-new large-contact" title="添加"><i class="fa-solid fa-plus"></i></div>
              <span>添加联系人</span>
            </div>
          </div>
        </div>

        <div class="card glass">
          <div class="card-header">
            <h3>转账说明与限额</h3>
          </div>
          <div class="limit-list">
            <div v-for="[label, value] in transferLimits" :key="label" class="limit-row">
              <span>{{ label }}</span>
              <span class="limit-value">{{ value }}</span>
            </div>
          </div>
          <div class="notice-box"><strong>提示：</strong> {{ transferNotice }}</div>
        </div>
      </div>
    </div>

    <ToastStack :toasts="toasts" />
  </AppShell>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import AppShell from '../components/AppShell.vue';
import ToastStack from '../components/ToastStack.vue';
import TopBar from '../components/TopBar.vue';
import { quickContacts, transferLimits, transferNotice } from '../data/appData';
import { createTransaction } from '../services/firebase';

const router = useRouter();
const submitting = ref(false);
const errorMessage = ref('');
const toasts = ref([]);
const form = reactive({
  payeeName: '',
  amount: '',
  remark: '',
});

function formatMoney(value) {
  return Number(value).toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function pushToast(message, type = 'info') {
  const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  toasts.value.push({ id, message, type });
  window.setTimeout(() => {
    toasts.value = toasts.value.filter((toast) => toast.id !== id);
  }, 2800);
}

async function submitTransfer() {
  const amount = Number.parseFloat(form.amount);
  if (!form.payeeName || !form.amount || Number.isNaN(amount) || amount <= 0) {
    errorMessage.value = '请输入有效的收款人和金额。';
    return;
  }

  errorMessage.value = '';
  submitting.value = true;

  try {
    await createTransaction({
      name: form.payeeName,
      icon: 'fa-solid fa-money-bill-transfer',
      date:
        new Date().toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' }) +
        ', ' +
        new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      category: '转账汇款',
      status: 'completed',
      statusText: '交易成功',
      amount: -amount,
      remark: form.remark,
    });

    pushToast(`转账成功，已汇出 ¥ ${formatMoney(amount)}`, 'success');
    window.setTimeout(() => {
      router.push('/');
    }, 900);
  } catch (error) {
    errorMessage.value = `转账失败，请稍后重试：${error.message}`;
    pushToast('本次转账未能完成。', 'error');
  } finally {
    submitting.value = false;
  }
}
</script>
