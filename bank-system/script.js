import { db, sendMessageToAI } from './firebase-config.js';
import { collection, getDocs, addDoc, query, orderBy, serverTimestamp } from 'firebase/firestore';

// 初始化图表和数据
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('wealthChart')) {
        initChart();
    }
    if (document.getElementById('assetsDoughnutChart')) {
        initAssetsChart();
    }
    if (document.getElementById('transactionsList')) {
        renderTransactions();
    }

    // 绑定转账提交事件
    const confirmTransferBtn = document.getElementById('confirmTransferBtn');
    if (confirmTransferBtn) {
        confirmTransferBtn.addEventListener('click', handleTransfer);
    }

    // 绑定存入资金事件
    const depositBtn = document.getElementById('depositBtn');
    if (depositBtn) {
        depositBtn.addEventListener('click', handleDeposit);
    }
});

async function handleTransfer() {
    const payeeName = document.getElementById('payeeName').value;
    const transferAmountStr = document.getElementById('transferAmount').value;
    const transferAmount = parseFloat(transferAmountStr);
    
    if (!payeeName || !transferAmountStr || isNaN(transferAmount) || transferAmount <= 0) {
        alert('请输入有效的收款人和金额');
        return;
    }
    
    try {
        const confirmBtn = document.getElementById('confirmTransferBtn');
        const originalText = confirmBtn.innerText;
        confirmBtn.innerText = '正在处理...';
        confirmBtn.disabled = true;

        await addDoc(collection(db, 'transactions'), {
            name: payeeName,
            icon: 'fa-solid fa-money-bill-transfer',
            date: new Date().toLocaleDateString('zh-CN', {month: 'numeric', day: 'numeric'}) + ', ' + new Date().toLocaleTimeString('zh-CN', {hour: '2-digit', minute:'2-digit'}),
            category: '转账汇款',
            status: 'completed',
            statusText: '交易成功',
            amount: -transferAmount,
            timestamp: serverTimestamp()
        });

        alert('转账成功！资金已汇出。');
        window.location.href = 'index.html'; // 返回首页看记录
    } catch (e) {
        console.error('Error handling transfer: ', e);
        alert('转账失败，请重试: ' + e.message);
        const confirmBtn = document.getElementById('confirmTransferBtn');
        confirmBtn.innerText = '下一步：验证密码验证码';
        confirmBtn.disabled = false;
    }
}

async function handleDeposit() {
    const amountStr = prompt('请输入您要存入的资金金额 (CNY):');
    if (!amountStr) return;
    
    const amount = parseFloat(amountStr);
    if (isNaN(amount) || amount <= 0) {
        alert('请输入有效的金额数字');
        return;
    }
    
    const depositBtn = document.getElementById('depositBtn');
    const originalText = depositBtn.innerHTML;
    depositBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> 处理中...';
    depositBtn.disabled = true;

    try {
        await addDoc(collection(db, 'transactions'), {
            name: 'Aura 专享资金存入',
            icon: 'fa-solid fa-piggy-bank',
            date: new Date().toLocaleDateString('zh-CN', {month: 'numeric', day: 'numeric'}) + ', ' + new Date().toLocaleTimeString('zh-CN', {hour: '2-digit', minute:'2-digit'}),
            category: '资金转入',
            status: 'completed',
            statusText: '资金入账',
            amount: amount,
            timestamp: serverTimestamp()
        });

        alert(`成功存入 ¥ ${amount.toLocaleString('zh-CN', {minimumFractionDigits: 2})}`);
        renderTransactions(); // 刷新交易列表和顶部的金额统计
    } catch (e) {
        console.error('Error handling deposit: ', e);
        alert('存入失败，请检查网络或权限设置');
    } finally {
        depositBtn.innerHTML = originalText;
        depositBtn.disabled = false;
    }
}

function initChart() {
    const ctx = document.getElementById('wealthChart').getContext('2d');
    
    // 创建渐变填充
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(31, 92, 74, 0.22)');
    gradient.addColorStop(1, 'rgba(31, 92, 74, 0.02)');
    
    // 全局基础设置
    Chart.defaults.color = '#66706a';
    Chart.defaults.font.family = "'Outfit', sans-serif";
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['10月', '11月', '12月', '1月', '2月', '本月'],
            datasets: [{
                label: '总资产走势',
                data: [15500000, 16800000, 16750000, 17200000, 17900000, 18654390],
                borderColor: '#1f5c4a',
                backgroundColor: gradient,
                borderWidth: 3,
                pointBackgroundColor: '#ffffff',
                pointBorderColor: '#1f5c4a',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                fill: true,
                tension: 0.4 // 平滑曲线
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(255, 255, 255, 0.96)',
                    titleColor: '#1f1f1f',
                    bodyColor: '#1f1f1f',
                    borderColor: 'rgba(210, 218, 210, 1)',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return '¥ ' + context.parsed.y.toLocaleString();
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    grid: {
                        color: 'rgba(210, 218, 210, 1)',
                        drawBorder: false
                    },
                    ticks: {
                        callback: function(value) {
                            return (value / 10000).toFixed(0) + '万';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false,
                        drawBorder: false
                    }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index',
            },
        }
    });
}

function initAssetsChart() {
    const ctx = document.getElementById('assetsDoughnutChart').getContext('2d');
    
    Chart.defaults.color = '#66706a';
    Chart.defaults.font.family = "'Outfit', sans-serif";
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['现金及活期', '稳健理财', '家族信托', '海外资产'],
            datasets: [{
                data: [4250000, 8600000, 4500000, 1304390],
                backgroundColor: [
                    '#1f5c4a',
                    '#2d7a61',
                    '#44504a',
                    '#8a908c'
                ],
                borderColor: '#ffffff',
                borderWidth: 4,
                hoverOffset: 6
            }]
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
                        font: {
                            size: 13
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(255, 255, 255, 0.96)',
                    titleColor: '#1f1f1f',
                    bodyColor: '#1f1f1f',
                    borderColor: 'rgba(210, 218, 210, 1)',
                    borderWidth: 1,
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            return ' ¥ ' + context.parsed.toLocaleString('zh-CN');
                        }
                    }
                }
            }
        }
    });
}

async function renderTransactions() {
    const tbody = document.getElementById('transactionsList');
    if (!tbody) return;
    
    tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 24px;">正在连接 Aura 专属安全通道...</td></tr>';
    
    let transactions = [];
    let dynamicAssets = 1267.00;
    let dynamicIncome = 3000.00;
    let dynamicExpense = 1732.73;

    try {
        const q = query(collection(db, "transactions"), orderBy("timestamp", "desc"));
        const querySnapshot = await getDocs(q);
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            transactions.push({ id: doc.id, ...data });

            // 计算动态金额
            if (data.amount) {
                dynamicAssets += data.amount;
                if (data.amount > 0) {
                    dynamicIncome += data.amount;
                } else {
                    dynamicExpense += Math.abs(data.amount);
                }
            }
        });
        
        // 更新顶部的总数字
        const totalAssetsEl = document.getElementById('totalAssets');
        const totalIncomeEl = document.getElementById('totalIncome');
        const totalExpenseEl = document.getElementById('totalExpense');

        if (totalAssetsEl) {
            const parts = dynamicAssets.toLocaleString('zh-CN', {minimumFractionDigits: 2, maximumFractionDigits: 2}).split('.');
            totalAssetsEl.innerHTML = `¥ ${parts[0]}.<span>${parts[1]}</span>`;
        }
        if (totalIncomeEl) {
            totalIncomeEl.innerText = `¥ ${dynamicIncome.toLocaleString('zh-CN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        }
        if (totalExpenseEl) {
            totalExpenseEl.innerText = `¥ ${dynamicExpense.toLocaleString('zh-CN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        }

    } catch (error) {
        console.error("Error fetching transactions: ", error);
        transactions = [
            {
                name: 'Apple Store 官方旗舰店',
                icon: 'fa-brands fa-apple',
                date: '今天, 14:32',
                category: '数码电子',
                status: 'completed',
                statusText: '交易成功',
                amount: -24999.00
            },
            {
                name: 'Aura 专享家族信托理财收益',
                icon: 'fa-solid fa-gem',
                date: '昨天, 09:15',
                category: '投资收益',
                status: 'completed',
                statusText: '资金入账',
                amount: 85890.00
            }
        ];
    }

    tbody.innerHTML = '';
    
    if (transactions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 24px;">暂无交易记录</td></tr>';
        return;
    }
    
    transactions.forEach(tx => {
        const isPositive = tx.amount > 0;
        const amountStr = (isPositive ? '+ ¥ ' : '- ¥ ') + Math.abs(tx.amount).toLocaleString('zh-CN', {minimumFractionDigits: 2});
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div class="tx-user">
                    <div class="tx-icon"><i class="${tx.icon}"></i></div>
                    <div>
                        <div class="tx-title">${tx.name}</div>
                        <div class="tx-date">${tx.date}</div>
                    </div>
                </div>
            </td>
            <td>${tx.date.split(',')[0]}</td>
            <td>${tx.category}</td>
            <td><span class="tx-status status-${tx.status}">${tx.statusText}</span></td>
            <td class="tx-amount ${isPositive ? 'positive' : ''}">${amountStr}</td>
        `;
        tbody.appendChild(tr);
    });
}

// AI Chatbox Logic
document.addEventListener('DOMContentLoaded', () => {
    const aiChatBtn = document.getElementById('aiChatBtn');
    const aiChatWindow = document.getElementById('aiChatWindow');
    const closeChatBtn = document.getElementById('closeChatBtn');
    const sendChatBtn = document.getElementById('sendChatBtn');
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');

    if (aiChatBtn && aiChatWindow) {
        // 1. 打开/关闭聊天窗口
        aiChatBtn.addEventListener('click', () => {
            aiChatWindow.classList.toggle('active');
            if (aiChatWindow.classList.contains('active')) {
                chatInput.focus();
            }
        });

        closeChatBtn.addEventListener('click', () => {
            aiChatWindow.classList.remove('active');
        });

        // 2. 发送消息的函数
        const sendMessage = async () => {
            const text = chatInput.value.trim();
            if (!text) return;

            // 渲染用户发送的消息
            appendMessage('user', text);
            chatInput.value = '';
            scrollToBottom();

            // 渲染 AI 等待状态
            const loadingId = 'loading-' + Date.now();
            const msgDiv = document.createElement('div');
            msgDiv.className = `message ai-message`;
            msgDiv.id = loadingId;
            msgDiv.innerHTML = `<div class="message-content"><i class="fa-solid fa-spinner fa-spin"></i> 正在思考中...</div>`;
            chatMessages.appendChild(msgDiv);
            scrollToBottom();

            try {
                // 调用真实 AI
                const replyText = await sendMessageToAI(text);
                
                // 替换掉 loading 状态，显示真实回复
                const loadingMsg = document.getElementById(loadingId);
                if (loadingMsg) {
                    // 支持简单的 markdown 加粗或换行
                    const formattedHtml = replyText.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                    loadingMsg.innerHTML = `<div class="message-content">${formattedHtml}</div>`;
                }
                scrollToBottom();
            } catch (err) {
                const loadingMsg = document.getElementById(loadingId);
                if (loadingMsg) {
                    loadingMsg.innerHTML = `<div class="message-content" style="color: var(--danger);">连接 AI 失败：${err.message}</div>`;
                }
            }
        };

        // 3. 绑定发送事件 (点击按钮或按回车)
        sendChatBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });

        // 通用渲染消息气泡方法
        function appendMessage(sender, text) {
            const msgDiv = document.createElement('div');
            msgDiv.className = `message ${sender}-message`;
            msgDiv.innerHTML = `<div class="message-content">${text}</div>`;
            chatMessages.appendChild(msgDiv);
        }

        // 自动滚动到最底部
        function scrollToBottom() {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    }
});
