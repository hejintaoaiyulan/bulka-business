<script setup>

import {ref} from 'vue'
import {Toast} from "../../utils";
import UvInput from "../../uni_modules/uv-input/components/uv-input/uv-input.vue";
import {changePwd, forgetPwd} from "../../api/user";
import {useUserStore} from "../../model/user";
import {getSMSCode, verifySms} from "../../api/public";
import { useNavigationTitle } from "@/utils/navigationTitle";
useNavigationTitle("登錄密碼修改");



const tabs = [{name: '驗證碼重置', key: 1}, {name: '舊密碼重置', key: 2}]
const tips = ref('')
const oldCode = ref()
const isCheckOldMobile = ref(false)
const userStore = useUserStore()

const currentType = ref(0)

const formData = ref({
  old_pwd: '',
  new_pwd: '',
  re_new_pwd: '',
  code: ''
})

const codeChange = (text) => {
  tips.value = text
}

const getCode = () => {
  if(oldCode.value.canGetCode)
  getSMSCode({prefix: userStore.userInfo.prefix, mobile: userStore.userInfo.mobile, type: 'forget'}).then(res => {
    oldCode.value?.start()
    Toast.success('驗證碼已發送')
  })
}

const handleChangeType = (evt) => {
  console.log(evt)
  currentType.value = evt.index
}

const handleNext = () => {
  if(currentType.value === 1) {
    if (!formData.value.old_pwd) {
      return Toast.info('請輸入舊密碼')
    }
    isCheckOldMobile.value = true
  }

  if(currentType.value === 0) {
    if(!formData.value.code) {
      return Toast.info('請輸入驗證碼')
    }
     verifySms({
       prefix: userStore.userInfo.prefix,
       mobile: userStore.userInfo.mobile,
       type: 'forget',
       code: formData.value.code
     }).then(res => {
       formData.value.verify_code = res.data.verify_code || ''
       isCheckOldMobile.value = true
     })
  }
}

const handleSubmit = () => {
  if (!formData.value.new_pwd) {
    return Toast.info('請輸入新密碼')
  }
  if (!formData.value.re_new_pwd) {
    return Toast.info('請再次輸入新密碼')
  }
  if (formData.value.re_new_pwd !== formData.value.new_pwd) {
    return Toast.info('兩次輸入密碼不一致')
  }
  if(currentType.value === 1)
  changePwd({new_pwd: formData.value.new_pwd, old_pwd: formData.value.new_pwd}).then(() => {
    Toast.info('修改密碼成功')
    setTimeout(() => {
      userStore.logOut()
    }, 1000)
  })
  if(currentType.value === 0) {
    forgetPwd({
      password: formData.value.new_pwd,
      verify_code: formData.value.verify_code,
    }).then(() => {
      Toast.info('修改密碼成功')
      setTimeout(() => {
        userStore.logOut()
      }, 1000)
    })
  }
}

const handlePrev = () => {
  isCheckOldMobile.value = false
  formData.value = {
    new_pwd: '',
    old_pwd: '',
    re_new_pwd: '',
    code: ''
  }
}
</script>

<template>
  <view class="container">
    <view v-if="!isCheckOldMobile">
      <view class="tabs">
        <uv-tabs :list="tabs" :current="currentType" @change="handleChangeType" :scrollable="false"
                 line-color="transparent" active-style="color: #000" inactive-style="color: #999"></uv-tabs>
      </view>
      <view class="content" v-if="currentType === 0">
        <view class="old-mobile form-item">原手機號碼：{{userStore.userInfo.mobile}}</view>
        <view class="form-item">
          <uv-input placeholder="請輸入驗證碼" v-model="formData.code">
            <template v-slot:suffix>
              <uv-code ref="oldCode" @change="codeChange" seconds="60" change-text="x秒後重新獲取"
                       unique-key="oldCode"></uv-code>
              <uv-button size="mini" :text="tips" type="success" @click="getCode"></uv-button>
            </template>
          </uv-input>
        </view>
      </view>
      <view class="content" v-else>
        <view class="form-item old-mobile">輸入舊密碼</view>
        <view class="form-item">
          <uv-input placeholder="請輸入舊密碼" type="password" v-model="formData.old_pwd"></uv-input>
        </view>
      </view>
      <view class="submit-button">
        <view>
          <uv-button type="primary" @click="handleNext" style="width: 100%">下一步</uv-button>
        </view>
      </view>
    </view>
    <view v-else>
      <view class="form">
        <view class="form-item">
          <view class="form-label">輸入新密碼</view>
          <view class="form-value">
            <uv-input placeholder="輸入新密碼" type="password" v-model="formData.new_pwd"/>
          </view>
        </view>
        <view class="form-item">
          <view class="form-label">再次確認密碼</view>
          <view class="form-value">
            <uv-input placeholder="再次輸入密碼" type="password" v-model="formData.re_new_pwd"/>
          </view>
        </view>
      </view>
      <view class="submit-button button">
        <view>
          <uv-button @click="handlePrev" style="width: 100%">上一步</uv-button>
        </view>
        <view>
          <uv-button type="primary" @click="handleSubmit" style="width: 100%">確認</uv-button>
        </view>
      </view>
    </view>
  </view>
</template>

<style scoped lang="scss">
.container {
  padding: 30rpx;
}

.old-mobile {
  color: #333;
  font-size: 28rpx;
}

.content {
  //padding: 30rpx;
  .form-item {
    margin-top: 40rpx;
  }
}

.submit-button {
  margin-top: 50rpx;
  display: flex;
  align-items: center;
  column-gap: 20rpx;
  >view {
    flex: 1;
  }
}

.tabs {
  padding-bottom: 20rpx;
  border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
}

.form {
  margin-top: 50rpx;

  .form-item {
    margin-top: 40rpx;

    .form-label {
      color: #333;
    }

    .form-value {
      width: 100%;
      margin-top: 20rpx;
    }
  }
}
</style>
