<template>
  <div class="nav-header" :style="{ background: bgColor }" :class="{ 'white-header' : isWhite, 'layoutFixed' : isFixed,  'hidePT' : hidePT }">
    <div class="back" v-if="showBack" @click="back"></div>
    <span v-if="title">{{ title }}</span>
    <div class="right-btn" v-if="rightText" @click="rightEvent">{{ rightText }}</div>
  </div>
</template>

<script>
import { backApp } from '@/utils'
export default {
    props: {
        title: {
            type: String,
            default: ''
        },
        showBack: {
            type: Boolean,
            default: true
        },
        customBack: {
            type: Boolean,
            default: false
        },
        rightText: {
            type: String,
            default: ''
        },
        bgColor: {
            type: String,
            default: '#fff'
        },
        isWhite: {
            type: Boolean,
            default: false
        },
        isFixed: {
            type: Boolean,
            default: false
        },
        hidePT: {
            type: Boolean,
            default: false
        }
    },
    data(){
        return {

        }
    },
    methods: {
        back(){
            if(this.customBack){
                this.$emit('back')
            } else {
                backApp()
            }
        },
        rightEvent(){
            this.$emit('rightEvent')
        }
    }
}
</script>

<style lang="scss" scoped>
.nav-header{
    position: relative;
    height: 88px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 44px 16px 0 16px;
    box-sizing: border-box;
    // background: #fff;
    
    .back{
        position: absolute;
        left: 16px;
        width: 24px;
        height: 24px;
        background: url('../assets/img/common/back-icon.png') no-repeat center;
        background-size: 100% 100%;
    }

    span{
        color: #000000cc;
        font-size: 16px;
        font-weight: 500;
    }

    .right-btn{
        position: absolute;
        right: 16px;
        color: #00000066;
        font-size: 14px;
    }
}

.layoutFixed{
    position: fixed;
    top: 0;
    left: 0;
}

.hidePT{
    height: 44px;
    padding: 0 16px;
}

.white-header{
    span{
        color: #D8D8D8;
    }

    .back{
        background: url('../assets/img/common/white-back.png') no-repeat center;
        background-size: 100% 100%;
    }

    .right-btn{
        color: #999999;
    }
}
</style>