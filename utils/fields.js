import { $t } from '@/i18n-helper'
export const PublishStatus = {
  list: [
    {
      name: $t('未上架'),
      value: 0
    },
    {
      name: $t('已上架'),
      value: 1
    },
    {
      name: $t('已下架'),
      value: 2
    }
  ],
  map: new Map(
    [
      [0, $t('未上架')],
      [1, $t('已上架')],
      [2, $t('已下架')]
    ]
  )
}

// 庫存是否緊張
export const StockStatus = {
  list: [
    { name: $t('是'), value: 1 },
    { name: $t('否'), value: 2 }
  ],
  map: new Map([
    [1, $t('是')],
    [2, $t('否')]
  ])
}

// 優惠活動狀態
export const ActivityStatus = {
  list: [
    {
      name: $t('未開始'),
      value: 1
    },
    {
      name: $t('進行中'),
      value: 2
    },
    {
      name: $t('已下架'),
      value: 3
    },
    {
      name: $t('已結束'),
      value: 4
    },
  ],
  map: new Map([
    [1, $t('未開始')],
    [2, $t('進行中')],
    [3, $t('已下架')],
    [4, $t('已結束')]
  ])
}

export const OrderStatusText = {
  map: new Map([
    [1, $t('用戶待支付')],
    [2, $t('已成功支付，正在等待商家接單')],
    [3, $t('商家已接單，請耐心等待出餐')],
    [4, $t('商家已出餐，請掃碼確認取餐')],
    [5, $t('用戶已完成取餐')],
    [6, $t('用戶已取消訂單，訂單金額將原路返回')]
  ])
}

// 銀行列表
export const BankMap = new Map([
  // ['工商銀行', { name: '工商銀行', icon: '/static/bank-icon/gsyh.png' }],
  // ['農業銀行', { name: '農業銀行', icon: '/static/bank-icon/nyyh.png' }],
  // ['中國銀行', { name: '中國銀行', icon: '/static/bank-icon/zgyh.png' }],
  // ['建設銀行', { name: '建設銀行', icon: '/static/bank-icon/jiansheyh.png' }],
  // ['交通銀行', { name: '交通銀行', icon: '/static/bank-icon/jtyh.png' }],
  // ['招商銀行', { name: '招商銀行', icon: '/static/bank-icon/zsyh.png' }],
  // ['民生銀行', { name: '民生銀行', icon: '/static/bank-icon/msyh.png' }],
  // ['廣發銀行', { name: '廣發銀行', icon: '/static/bank-icon/gfyh.png' }],
  // ['興業銀行', { name: '興業銀行', icon: '/static/bank-icon/xyyh.png' }],
  // ['中信銀行', { name: '中信銀行', icon: '/static/bank-icon/zxyh.png' }],
  // ['華夏銀行', { name: '華夏銀行', icon: '/static/bank-icon/hxyh.png' }],
  // ['浦發銀行', { name: '浦發銀行', icon: '/static/bank-icon/pfyh.png' }],
  // ['平安銀行', { name: '平安銀行', icon: '/static/bank-icon/payh.png' }],
  // ['光大銀行', { name: '光大銀行', icon: '/static/bank-icon/gdyh.png' }],
  // ['郵政儲蓄', { name: '郵政儲蓄', icon: '/static/bank-icon/yzcx.png' }],
  // ['郵儲銀行', { name: '郵儲銀行', icon: '/static/bank-icon/yzcx.png' }],
  // ['北京銀行', { name: '北京銀行', icon: '/static/bank-icon/bjyh.png' }],
  // ['上海銀行', { name: '上海銀行', icon: '/static/bank-icon/shyh.png' }],
  // ['南京銀行', { name: '南京銀行', icon: '/static/bank-icon/njyh.png' }],
  // ['寧波銀行', { name: '寧波銀行', icon: '/static/bank-icon/nbyh.png' }],


  ['匯豐銀行', { name: '匯豐銀行', icon: '' }],
  ['中銀香港', { name: '中銀香港', icon: '' }],
  ['恒生銀行', { name: '恒生銀行', icon: '' }],
  ['東亞銀行', { name: '東亞銀行', icon: '' }],
  ['大新銀行', { name: '大新銀行', icon: '' }],
  ['南洋商業銀行', { name: '南洋商業銀行', icon: '' }],
  ['上海商業銀行', { name: '上海商業銀行', icon: '' }],
  ['永亨銀行', { name: '永亨銀行', icon: '' }],
  ['創興銀行', { name: '創興銀行', icon: '' }],
  ['集友銀行', { name: '集友銀行', icon: '' }],
  ['工銀亞洲', { name: '工銀亞洲', icon: '' }],
  ['建銀亞洲', { name: '建銀亞洲', icon: '' }],
  ['交通銀行(香港)', { name: '交通銀行(香港)', icon: '' }],
  ['中信銀行國際', { name: '中信銀行國際', icon: '' }],
  ['招商永隆銀行', { name: '招商永隆銀行', icon: '' }],
  ['星展銀行(香港)', { name: '星展銀行(香港)', icon: '' }],
  ['富邦銀行(香港)', { name: '富邦銀行(香港)', icon: '' }],
  ['華僑銀行(香港)', { name: '華僑銀行(香港)', icon: '' }],
  ['大眾銀行(香港)', { name: '大眾銀行(香港)', icon: '' }],
  ['東莞銀行國際', { name: '東莞銀行國際', icon: '' }],
  ['花旗銀行(香港)', { name: '花旗銀行(香港)', icon: '' }],
  ['摩根士丹利亞洲銀行', { name: '摩根士丹利亞洲銀行', icon: '' }],
  ['眾安銀行', { name: '眾安銀行', icon: '' }],
  ['螞蟻銀行(香港)', { name: '螞蟻銀行(香港)', icon: '' }],
  ['天星銀行', { name: '天星銀行', icon: '' }],
  ['MOX銀行', { name: 'MOX銀行', icon: '' }],
  ['LIVI銀行', { name: 'LIVI銀行', icon: '' }],
  ['匯立銀行', { name: '匯立銀行', icon: '' }],
  ['平安壹賬通銀行', { name: '平安壹賬通銀行', icon: '' }],
  ['富融銀行', { name: '富融銀行', icon: '' }],
  ['新聯銀行(香港)', { name: '新聯銀行(香港)', icon: '' }],
  ['華昇銀行', { name: '華昇銀行', icon: '' }],
])