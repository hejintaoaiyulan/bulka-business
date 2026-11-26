<script setup>

import UvButton from "../../../uni_modules/uv-button/components/uv-button/uv-button.vue";
import { useNavigationTitle } from "@/utils/navigationTitle";
useNavigationTitle("添加成功");




const handleBack = () => {
  uni.navigateBack({});
};
</script>

<template>
  <view class="container">
    <view class="success-content">
      <image src="/static/pass.png" style="width: 40%; height: 100rpx" mode="widthFix" />
      <view class="tips">{{ $t("已上傳成功") }}</view>
    </view>
    <view class="home-button">
      <uv-button class="operation-item" @click="handleBack">{{ $t("返回首頁") }}</uv-button>
    </view>
  </view>
</template>

<style scoped lang="scss">
.success-content {
  margin-top: 40rpx;
  text-align: center;
  padding: 30rpx;
}
.tips {
  margin: 20rpx 0;
}
.home-button {
  margin-top: 60rpx;
  padding: 30rpx;
}
.operation-item {
  :global(.uv-button) {
    background-color: #000 !important;
    color: #fff !important;
  }
}
</style>
