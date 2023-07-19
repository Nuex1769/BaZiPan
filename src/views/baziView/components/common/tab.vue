<template>
  <div class="tab-list">
    <div class="tab-item" :class="{ 'active-tab': activeTab == item.value }" v-for="(item, index) in tabList" :key="index" @click="tabChange(item.value)">
      {{ item.label }}
    </div>
  </div>
</template>

<script>
export default {
  props: {
    tabList: {
      type: Array,
      default: () => {
        return [
          { label: '基本信息', value: 1 },
          { label: '基本盘面', value: 2 },
          { label: '专业细盘', value: 3 }
        ]
      }
    },
    value: {
      type: String | Number,
      default: 3
    }
  },
  data() {
    return {
      activeTab: 3
    }
  },
  created() {
    this.activeTab = this.value
  },
  methods: {
    tabChange(val) {
      this.activeTab = val
      this.$emit('change', val)
    }
  }
}
</script>

<style lang="scss">
.tab-list {
  display: flex;
  align-items: center;
  height: 44px;
  background: #111111;

  .tab-item {
    flex: 1;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #d8d8d8;
    font-size: 14px;
    font-weight: 500;
  }

  .active-tab {
    position: relative;
    color: #d8bf8f;
  }

  .active-tab::after {
    content: '';
    position: absolute;
    bottom: 6px;
    left: 50%;
    transform: translateX(-50%);
    width: 20px;
    height: 3px;
    background: #d8bf8fff;
  }
}
</style>
