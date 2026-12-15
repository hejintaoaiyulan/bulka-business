<script setup>
import { ref } from "vue";
import { onShow } from "@dcloudio/uni-app";
import { getEntranceCode, rotateEntranceCode } from "@/api/shop";
import { useNavigationTitle } from "@/utils/navigationTitle";
import { $t } from "@/i18n-helper";

useNavigationTitle("門店二維碼");

const codeInfo = ref(null);
const loading = ref(false);
const rotating = ref(false);
const saving = ref(false);

const loadCode = async () => {
  if (loading.value) return;
  loading.value = true;
  try {
    const res = await getEntranceCode();
    codeInfo.value = res.data || null;
  } catch (error) {
    uni.showToast({ title: error?.message || $t("獲取二維碼失敗"), icon: "none" });
  } finally {
    loading.value = false;
  }
};

onShow(loadCode);

const previewQr = () => {
  if (!codeInfo.value?.qr_image_url) return;
  uni.previewImage({
    urls: [codeInfo.value.qr_image_url],
    current: codeInfo.value.qr_image_url,
  });
};

const downloadPrintImage = () => {
  const imageUrl = codeInfo.value?.print_image_url;
  if (!imageUrl || saving.value) return;
  saving.value = true;
  uni.downloadFile({
    url: imageUrl,
    success: (download) => {
      if (download.statusCode !== 200 || !download.tempFilePath) {
        uni.showToast({ title: $t("下載印刷圖失敗"), icon: "none" });
        return;
      }
      uni.saveImageToPhotosAlbum({
        filePath: download.tempFilePath,
        success: () => uni.showToast({ title: $t("已保存到相冊"), icon: "success" }),
        fail: (error) => {
          uni.showToast({
            title: error?.errMsg?.includes("auth deny") ? $t("請允許訪問相冊後重試") : $t("保存印刷圖失敗"),
            icon: "none",
          });
        },
      });
    },
    fail: () => uni.showToast({ title: $t("下載印刷圖失敗"), icon: "none" }),
    complete: () => {
      saving.value = false;
    },
  });
};

const copyScanUrl = () => {
  const scanUrl = codeInfo.value?.scan_url;
  if (!scanUrl) return;
  uni.setClipboardData({
    data: scanUrl,
    success: () => uni.showToast({ title: $t("已複製二維碼連結"), icon: "success" }),
  });
};

const handleRotate = () => {
  if (!codeInfo.value || rotating.value) return;
  uni.showModal({
    title: $t("確認更換二維碼？"),
    content: $t("已張貼的舊碼和轉發出去的截圖都會失效。"),
    confirmText: $t("確認更換"),
    cancelText: $t("取消"),
    success: async ({ confirm }) => {
      if (!confirm) return;
      rotating.value = true;
      try {
        const res = await rotateEntranceCode({ version: codeInfo.value.version });
        codeInfo.value = res.data || null;
        uni.showToast({ title: $t("二維碼已更換"), icon: "success" });
      } catch (error) {
        uni.showToast({ title: error?.message || $t("更換失敗，已刷新二維碼"), icon: "none" });
        await loadCode();
      } finally {
        rotating.value = false;
      }
    },
  });
};
</script>

<template>
  <view class="page safe-pb">
    <view v-if="codeInfo" class="card">
      <view class="heading">{{ $t("門店二維碼") }}</view>
      <view class="hint">{{ $t("顧客掃描此碼即可直接進入您的店鋪") }}</view>
      <image class="qr-image" :src="codeInfo.qr_image_url" mode="aspectFit" @click="previewQr" />
      <view class="version">{{ $t("版本") }} {{ codeInfo.version }}</view>
      <view class="actions">
        <uv-button type="primary" :loading="saving" @click="downloadPrintImage">
          {{ $t("保存印刷海報") }}
        </uv-button>
        <uv-button plain @click="copyScanUrl">{{ $t("複製掃碼連結") }}</uv-button>
        <uv-button type="error" plain :loading="rotating" @click="handleRotate">
          {{ $t("更換二維碼") }}
        </uv-button>
      </view>
      <view class="print-hint">{{ $t("印刷海報為A5尺寸高清圖片，保存後可自行打印或交由打印店制作") }}</view>
    </view>
    <view v-else class="empty-state">
      <uv-loading-icon v-if="loading" />
      <view v-else>{{ $t("暫無二維碼") }}</view>
      <uv-button v-if="!loading" type="primary" @click="loadCode">{{ $t("重新獲取") }}</uv-button>
    </view>
  </view>
</template>

<style scoped lang="scss">
:global(page) {
  min-height: 100%;
  background: #f5f5f5;
}

.page {
  min-height: 100%;
  padding: 24rpx;
}

.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 36rpx 28rpx;
  border-radius: 20rpx;
  background: #fff;
}

.heading {
  font-size: 34rpx;
  font-weight: 600;
  color: #222;
}

.hint,
.print-hint {
  color: #888;
  font-size: 24rpx;
  line-height: 1.6;
  text-align: center;
}

.hint {
  margin-top: 12rpx;
}

.qr-image {
  width: 480rpx;
  height: 480rpx;
  margin-top: 24rpx;
}

.version {
  margin-top: 8rpx;
  color: #999;
  font-size: 24rpx;
}

.actions {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  width: 100%;
  margin-top: 30rpx;
}

.print-hint {
  margin-top: 24rpx;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24rpx;
  padding: 100rpx 24rpx;
  color: #888;
}
</style>
