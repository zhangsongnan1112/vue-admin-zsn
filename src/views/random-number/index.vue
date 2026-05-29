<template>
  <div class="random-number-container">
    <el-button type="primary" @click="generateRandom">生成随机数</el-button>
    <div v-if="randomNumber !== null" class="number-display">
      {{ randomNumber }}
    </div>
  </div>
</template>

<script>
export default {
  name: 'RandomNumber',
  data() {
    return {
      randomNumber: null
    }
  },
  methods: {
    generateRandom() {
      this.randomNumber = Math.floor(Math.random() * 100) + 1
    }
  }
}
</script>

<style scoped>
.random-number-container {
  padding: 20px;
}
.number-display {
  margin-top: 20px;
  font-size: 48px;
  font-weight: bold;
  color: #409EFF;
}
</style>
