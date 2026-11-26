<script setup>
import { useNavigationTitle } from "@/utils/navigationTitle";
useNavigationTitle("賬戶安全中心");




</script>

<template>
<view class="container">
  <uv-cell-group>
    <uv-cell title="修改手機綁定" arrow-direction="right" :isLink="true" title-style="line-height: 90rpx" url="/pages/settings/change-mobile"></uv-cell>
    <uv-cell title="登錄密碼修改" arrow-direction="right" :isLink="true" title-style="line-height: 90rpx" url="/pages/settings/change-pwd"></uv-cell>
  </uv-cell-group>
</view>
</template>

<style scoped lang="scss">

</style>
