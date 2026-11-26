<script setup>
import GoodsItem from "@/components/GoodsItem.vue";
import LineChart1 from "@/pages/index/modules/LineChart1.vue";
import { ref, computed } from "vue";
import { onShow, onPullDownRefresh } from "@dcloudio/uni-app";
import { getShopToDayStatistics } from "@/api/shop";
import { Toast } from "@/utils";
import { $t } from "@/i18n-helper";
import { useNavigationTitle } from "@/utils/navigationTitle";
useNavigationTitle("統計數據");

const info = ref({});

// 第一個數據
const chartData1 = computed(() => {
  return {
    xData: info.value.column2,
    data: [
      {
        name: $t("點擊量"),
        data: info.value.goodsPv || [],
      },
      {
        name: $t("下單量"),
        data: info.value.orderNum || [],
      },
    ],
  };
});

const chartData2 = computed(() => {
  return {
    xData: info.value.column2,
    data: [
      {
        name: $t("連招1次點擊量"),
        data: info.value.activity1 || [],
      },
      {
        name: $t("連招2次點擊量"),
        data: info.value.activity2 || [],
      },
      {
        name: $t("連招3次點擊量"),
        data: info.value.activity3 || [],
      },
      {
        name: $t("連招4次點擊量"),
        data: info.value.activity4 || [],
      },
    ],
  };
});

const chartData3 = computed(() => {
  return {
    xData: info.value.column2,
    data: [
      {
        name: $t("連招1次下單量"),
        data: info.value.activityOrder1 || [],
      },
      {
        name: $t("連招2次下單量"),
        data: info.value.activityOrder2 || [],
      },
      {
        name: $t("連招3次下單量"),
        data: info.value.activityOrder3 || [],
      },
      {
        name: $t("連招4次下單量"),
        data: info.value.activityOrder4 || [],
      },
    ],
  };
});

// 獲取數據詳情
const getInfo = () => {
  getShopToDayStatistics()
    .then((res) => {
      info.value = res.data || {};
    })
    .catch((err) => {
      Toast.info(err.message || "獲取數據失敗");
    })
    .finally(() => {
      uni.stopPullDownRefresh();
    });
};
onShow(() => {
  getInfo();
});

onPullDownRefresh(() => {
  getInfo();
});
</script>

<template>
  <view class="container">
    <view class="content safe-pb">
      <view class="card">
        <view class="card-title"> {{ $t("試食商品數據") }} </view>
        <view class="card-content">
          <view class="goods-list">
            <uv-empty v-if="!info.goods.length" />
            <view v-for="goods in info.goods" :key="goods.id">
              <GoodsItem avatar-size="110rpx" :goods="goods">
                <template v-slot:tag>
                  <view class="tag">{{ goods.goods_desc }}</view>
                </template>
                <template v-slot:footer>
                  <view class="footer">
                    <view class="price">HK$ {{ goods.sale_price }}</view>
                    <view class="numbers">
                      <text>{{ $t("點擊量") }} {{ goods.pv }}</text>
                      <text>|</text>
                      <text> {{ $t("下單量") }}{{ goods.order_num }}</text>
                    </view>
                  </view>
                </template>
              </GoodsItem>
            </view>
          </view>
        </view>
      </view>

      <view class="card">
        <view class="card-title"> {{ $t("商品數據") }} </view>
        <view class="card-sub-title"> {{ $t("統計用戶每日商品點擊數以及下單數") }} </view>
        <view class="card-content">
          <LineChart1 :data="chartData1" />
        </view>
      </view>

      <view class="card">
        <view class="card-title"> {{ $t("連招數據") }} </view>
        <view class="card-sub-title"> {{ $t("統計用戶每日點擊連招次數彙總") }} </view>
        <view class="card-content">
          <LineChart1 :data="chartData2" />
        </view>
        <view class="card-sub-title"> {{ $t("統計用戶每日點擊連招下單彙總") }} </view>
        <view class="card-content">
          <LineChart1 :data="chartData3" />
        </view>
      </view>
    </view>
  </view>
</template>

<style scoped lang="scss">
:global(page) {
  height: 100%;
  background-color: #f8f8f8;
}

.container {
  height: 100%;
  background-color: #f8f8f8;
  padding: 20rpx;
}

.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 24rpx;

  .price {
    color: #e64340;
  }

  .numbers {
    color: #999;
    display: flex;
    align-items: center;
    column-gap: 20rpx;
  }
}

.tag {
  color: #999;
  font-size: 24rpx;
  margin: 15rpx 0;
}

.goods-list {
  > view {
    padding: 20rpx 0;

    &:not(:last-child) {
      border-bottom: 1rpx solid rgba(0, 0, 0, 0.05);
    }
  }
}

.card {
  padding: 20rpx;
  border-radius: 10rpx;
  background-color: #fff;
  margin-bottom: 20rpx;

  .card-title {
    font-size: 30rpx;
    color: #333;
    line-height: 60rpx;
    font-weight: bold;
    display: flex;
    justify-content: space-between;
  }

  .card-sub-title {
    color: #999;
    font-size: 24rpx;
    line-height: 40rpx;
    margin-bottom: 20rpx;
  }
}
</style>
