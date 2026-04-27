<template>
  <AppShell>
    <TopBar
      title="财富投资专区"
      subtitle="甄选全球优质资产，定制专属理财方案"
      search-placeholder="搜索基金、理财、信托产品..."
    />

    <div class="dashboard-grid">
      <div class="card glass premium-card" style="grid-column: span 2;">
        <div class="card-header">
          <h3><i class="fa-solid fa-fire" style="color: var(--danger); margin-right: 8px;"></i> 黑金 VIP 专享推荐</h3>
          <div class="premium-badge">本期额度紧张</div>
        </div>
        <div style="margin: 20px 0;">
          <h2 style="font-size: 24px; margin-bottom: 8px;">{{ featuredInvestment.title }}</h2>
          <p style="color: var(--text-muted); font-size: 14px;">{{ featuredInvestment.description }}</p>
        </div>
        <div style="display: flex; align-items: flex-end; gap: 24px; margin-bottom: 24px;">
          <div>
            <p style="color: var(--text-muted); font-size: 13px; margin-bottom: 4px;">{{ featuredInvestment.growthLabel }}</p>
            <div class="invest-rate" style="color: var(--success);">{{ featuredInvestment.growthValue }}</div>
          </div>
          <div>
            <p style="color: var(--text-muted); font-size: 13px; margin-bottom: 4px;">{{ featuredInvestment.minimumLabel }}</p>
            <div style="font-size: 20px; font-weight: 600;">{{ featuredInvestment.minimumValue }}</div>
          </div>
        </div>
        <div class="balance-actions" style="margin-top: 0;">
          <button class="btn btn-primary" type="button">立即认购</button>
          <button class="btn btn-secondary" type="button">查看产品说明书</button>
        </div>
      </div>

      <div v-for="card in investmentCards" :key="card.title" class="card glass invest-card">
        <div class="card-header" style="margin-bottom: 0;">
          <h3>{{ card.title }}</h3>
          <i :class="card.icon" :style="{ color: card.iconColor }"></i>
        </div>
        <div class="invest-tags">
          <span v-for="tag in card.tags" :key="tag" class="tag" :class="{ gold: tag === '专属定制' }">{{ tag }}</span>
        </div>
        <div style="margin-top: auto;">
          <p style="color: var(--text-muted); font-size: 13px; margin-bottom: 8px;">{{ card.rateLabel }}</p>
          <div class="invest-rate" :style="{ fontSize: '24px', color: card.rateColor || 'var(--danger)' }">
            {{ card.rateValue }}
          </div>
        </div>
        <div class="invest-meta">
          <span>{{ card.metaLeft }}</span>
          <span>{{ card.metaRight }}</span>
        </div>
      </div>
    </div>

    <div class="card glass transactions-card">
      <div class="card-header">
        <h3>市场热销公募基金</h3>
        <button class="text-btn" type="button">查看全部</button>
      </div>
      <div class="table-responsive">
        <table class="transactions-table">
          <thead>
            <tr>
              <th>基金名称及代码</th>
              <th>最新净值</th>
              <th>日涨跌幅</th>
              <th>近 1 年收益</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="fund in fundList" :key="fund.title">
              <td>
                <div class="tx-user">
                  <div class="tx-icon" :class="fund.iconStyle"><i :class="fund.icon"></i></div>
                  <div>
                    <div class="tx-title">{{ fund.title }}</div>
                    <div class="tx-date">{{ fund.subtitle }}</div>
                  </div>
                </div>
              </td>
              <td>{{ fund.price }}</td>
              <td><span class="tx-amount" :class="{ positive: fund.positive }">{{ fund.dayChange }}</span></td>
              <td><span class="tx-amount positive" style="font-size: 18px;">{{ fund.yearChange }}</span></td>
              <td><button class="text-btn outlined-btn" type="button">购买</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <AiChatWidget />
  </AppShell>
</template>

<script setup>
import AiChatWidget from '../components/AiChatWidget.vue';
import AppShell from '../components/AppShell.vue';
import TopBar from '../components/TopBar.vue';
import { featuredInvestment, fundList, investmentCards } from '../data/appData';
</script>
