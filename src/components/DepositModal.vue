<template>
  <transition name="modal">
    <div v-if="modelValue" class="modal-overlay" @click.self="$emit('update:modelValue', false)">
      <div class="modal-panel glass">
        <div class="card-header">
          <h3>存入资金</h3>
          <button class="icon-btn text-btn" type="button" @click="$emit('update:modelValue', false)">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <p class="modal-copy">输入本次希望存入的金额，确认后会写入交易流水并刷新首页统计。</p>
        <div class="input-group">
          <label for="depositAmount">金额 (CNY)</label>
          <div class="amount-input">
            <span>¥</span>
            <input
              id="depositAmount"
              :value="amount"
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              @input="$emit('update:amount', $event.target.value)"
            />
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn btn-secondary" type="button" @click="$emit('update:modelValue', false)">
            取消
          </button>
          <button class="btn btn-primary" type="button" :disabled="loading" @click="$emit('confirm')">
            <i v-if="loading" class="fa-solid fa-spinner fa-spin"></i>
            <span>{{ loading ? '处理中...' : '确认存入' }}</span>
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
defineProps({
  modelValue: { type: Boolean, default: false },
  amount: { type: String, default: '' },
  loading: { type: Boolean, default: false },
});

defineEmits(['update:modelValue', 'update:amount', 'confirm']);
</script>
