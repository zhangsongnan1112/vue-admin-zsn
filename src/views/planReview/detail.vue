<template>
  <transition name="fade">
    <div v-if="visible" class="modal-overlay" @click.self="closeOnOverlay">
      <transition name="slide-up">
        <div v-if="visible" class="modal-container">
          <!-- 弹框标题 -->
          <div class="modal-header">
            <span class="modal-title">诊疗方案详情</span>
            <span class="modal-close" @click="close">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M12 4L4 12M4 4l8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
            </span>
          </div>

          <!-- 弹框内容 -->
          <div class="modal-body">
            <!-- 患者信息 -->
            <div class="section">
              <div class="section-title">患者信息</div>
              <div class="info-grid">
                <div class="info-item">
                  <span class="info-label">姓名</span>
                  <span class="info-value">{{ patientInfo.name }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">性别</span>
                  <span class="info-value">{{ patientInfo.gender }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">年龄</span>
                  <span class="info-value">{{ patientInfo.age }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">手机号</span>
                  <span class="info-value">{{ patientInfo.phone }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">申请编号</span>
                  <span class="info-value">{{ patientInfo.applyNo }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">提交时间</span>
                  <span class="info-value">{{ patientInfo.submitTime }}</span>
                </div>
              </div>
            </div>

            <!-- 病史摘要 -->
            <div class="section">
              <div class="section-title">病史摘要</div>
              <div class="info-grid">
                <div class="info-item">
                  <span class="info-label">过敏史</span>
                  <span class="info-value">{{ medicalHistory.allergy }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">既往史</span>
                  <span class="info-value">{{ medicalHistory.previous }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">特殊时期</span>
                  <span class="info-value">{{ medicalHistory.specialPeriod }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">肝肾功能</span>
                  <span class="info-value">{{ medicalHistory.liverKidney }}</span>
                </div>
                <div class="info-item info-item-full">
                  <span class="info-label">病情描述</span>
                  <span class="info-value">{{ medicalHistory.description }}</span>
                </div>
              </div>
            </div>

            <!-- 诊疗方案 -->
            <div class="section">
              <div class="section-title">诊疗方案</div>
              <div class="readonly-block">
                {{ treatmentPlan.content }}
              </div>
            </div>

            <!-- 诊断结论 -->
            <div class="section">
              <div class="section-title">诊断结论</div>
              <div class="readonly-block diagnosis-block">
                {{ diagnosis.conclusion }}
              </div>
            </div>

            <!-- 病情程度 -->
            <div class="section">
              <div class="section-title">病情程度</div>
              <div class="readonly-block">
                {{ severity.content }}
              </div>
            </div>

            <!-- 建议用药 -->
            <div class="section">
              <div class="section-title">
                建议用药
                <span class="drug-count">（共{{ drugList.length }}条）</span>
              </div>

              <div
                v-for="(drug, index) in drugList"
                :key="index"
                class="drug-item"
              >
                <div class="drug-item-header">
                  <div class="drug-item-left">
                    <span
                      v-if="drug.type"
                      :class="['drug-type-tag', `tag-${drug.type}`]"
                    >{{ drug.type === 'western' ? '西药' : '中成药' }}</span>
                    <span class="drug-item-title">{{ drug.name }}</span>
                    <span class="drug-spec">{{ drug.spec }}</span>
                  </div>
                  <span
                    v-if="drugList.length > 1"
                    class="drug-item-delete"
                    @click="removeDrug(index)"
                  >删除</span>
                </div>
                <div class="drug-fields">
                  <!-- 用药方案 -->
                  <div class="field-row">
                    <label class="field-label">用药方案</label>
                    <div class="select-wrapper">
                      <select v-model="drug.scheme" class="field-select">
                        <option
                          v-for="opt in schemeOptions"
                          :key="opt.value"
                          :value="opt.value"
                        >{{ opt.text }}</option>
                      </select>
                      <span class="select-arrow">
                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1l4 4 4-4" stroke="#999" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                      </span>
                    </div>
                  </div>
                  <!-- 药品单位 -->
                  <div class="field-row">
                    <label class="field-label">药品单位</label>
                    <div class="select-wrapper">
                      <select v-model="drug.unit" class="field-select">
                        <option
                          v-for="opt in unitOptions"
                          :key="opt.value"
                          :value="opt.value"
                        >{{ opt.text }}</option>
                      </select>
                      <span class="select-arrow">
                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1l4 4 4-4" stroke="#999" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                      </span>
                    </div>
                  </div>
                  <!-- 单次用量 -->
                  <div class="field-row">
                    <label class="field-label">单次用量</label>
                    <input
                      v-model="drug.dosage"
                      type="number"
                      class="field-input dosage-input"
                      placeholder="请输入"
                    />
                    <span class="dosage-unit">{{ drug.unit }}</span>
                  </div>
                  <!-- 用药频率 -->
                  <div class="field-row">
                    <label class="field-label">用药频率</label>
                    <div class="select-wrapper">
                      <select v-model="drug.frequency" class="field-select">
                        <option
                          v-for="opt in frequencyOptions"
                          :key="opt.value"
                          :value="opt.value"
                        >{{ opt.text }}</option>
                      </select>
                      <span class="select-arrow">
                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1l4 4 4-4" stroke="#999" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 添加药品按钮 -->
              <div class="add-drug-btn" @click="addDrug">
                <span class="add-icon">+</span>
                <span>添加药品</span>
              </div>
            </div>

            <!-- 辅助检查 -->
            <div class="section">
              <div class="section-title">辅助检查</div>
              <div class="readonly-block">
                {{ auxiliaryExamination.content }}
              </div>
            </div>

            <!-- 健康指导 -->
            <div class="section">
              <div class="section-title">健康指导</div>
              <div class="readonly-block">
                {{ healthGuidance.content }}
              </div>
            </div>

            <!-- 就诊指针 -->
            <div class="section">
              <div class="section-title">就诊指针</div>
              <div class="readonly-block">
                {{ visitIndication.content }}
              </div>
            </div>
          </div>

          <!-- 底部按钮 -->
          <div class="modal-footer">
            <button class="btn btn-cancel" @click="handleCancel">暂不处理</button>
            <button class="btn btn-confirm" @click="handleApprove">审核通过</button>
          </div>
        </div>
      </transition>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'PlanReviewDetail',
  model: {
    prop: 'show',
    event: 'change',
  },
  props: {
    show: {
      type: Boolean,
      default: false,
    },
    data: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      patientInfo: {
        name: '宋文华',
        gender: '女',
        age: '39岁',
        phone: '158****0001',
        applyNo: 'SH2026072300000024',
        submitTime: '2026-07-28 08:35',
      },
      medicalHistory: {
        allergy: '无',
        previous: '无',
        specialPeriod: '无',
        liverKidney: '无',
        description:
          '经期阵发性下腹痛1~2天可忍受',
      },
      treatmentPlan: {
        content:
          '1. 药物缓解疼痛：非甾体抗炎药（如布洛芬、萘普生）经期前1~2天开始服用，持续至经后2~3天；\n2. 热敷理疗：下腹部热敷促进盆腔血液循环，每次15~20分钟，每日2~3次；\n3. 生活调理：避免生冷辛辣食物，注意保暖，适度运动，保持规律作息；\n4. 心理疏导：减轻精神压力，必要时进行心理咨询。',
      },
      diagnosis: {
        conclusion: '考虑经原发性痛经，经期阵发性下腹痛1~2天可忍受，B超未见异常',
      },
      severity: {
        content:
          '轻度—经期下腹痛1~2天、可忍受、B超正常、无器质性病变证据，若持续不重视或逐渐加重，可能影响生活质量，也需警惕继发性痛经的可能。',
      },
      auxiliaryExamination: {
        content:
          '妇科B超已做且正常，暂无需额外检查。\n\n若疼痛加重或出现新症状，建议复查妇科B超并完善CA125等肿瘤标志物检查。',
      },
      healthGuidance: {
        content:
          '经期注意腹部保暖，避免生冷饮食和剧烈运动；疼痛时可局部热敷缓解；保持规律作息和适度运动；若痛经逐渐加重或持续时间延长，需及时就诊排查器质性病变原因。',
      },
      visitIndication: {
        content:
          '若疼痛程度加重影响日常生活、疼痛持续时间超过3天、经量明显增多，或出现非经期下腹痛，建议线下妇科门诊就诊进一步评估。',
      },
      drugList: [
        {
          type: 'western',
          name: '甲硝锉片',
          spec: '0.2g*12s*2板',
          scheme: '口服',
          unit: '片',
          dosage: '1',
          frequency: '3次/天',
        },
        {
          type: '',
          name: '布洛芬缓释胶囊',
          spec: '0.3g*10s*2板',
          scheme: '口服',
          unit: '粒',
          dosage: '1',
          frequency: '2次/天',
        },
      ],
      schemeOptions: [
        { text: '口服', value: '口服' },
        { text: '静脉注射', value: '静脉注射' },
        { text: '肌肉注射', value: '肌肉注射' },
        { text: '外用', value: '外用' },
        { text: '吸入', value: '吸入' },
        { text: '含服', value: '含服' },
      ],
      unitOptions: [
        { text: '片', value: '片' },
        { text: '粒', value: '粒' },
        { text: '支', value: '支' },
        { text: '盒', value: '盒' },
        { text: '袋', value: '袋' },
        { text: '瓶', value: '瓶' },
        { text: 'mg', value: 'mg' },
        { text: 'ml', value: 'ml' },
      ],
      frequencyOptions: [
        { text: '每日一次', value: '每日一次' },
        { text: '每日两次', value: '每日两次' },
        { text: '每日三次', value: '每日三次' },
        { text: '隔日一次', value: '隔日一次' },
        { text: '每周一次', value: '每周一次' },
        { text: '必要时', value: '必要时' },
        { text: '睡前', value: '睡前' },
      ],
    }
  },
  computed: {
    visible: {
      get() {
        return this.show
      },
      set(val) {
        this.$emit('change', val)
      },
    },
  },
  methods: {
    close() {
      this.visible = false
    },
    closeOnOverlay() {
      this.visible = false
    },
    addDrug() {
      this.drugList.push({
        type: '',
        name: '新药品',
        spec: '',
        scheme: '口服',
        unit: '片',
        dosage: '',
        frequency: '每日一次',
      })
    },
    removeDrug(index) {
      this.drugList.splice(index, 1)
    },
    handleCancel() {
      this.$emit('cancel')
      this.visible = false
    },
    handleApprove() {
      this.$emit('approve', {
        patientInfo: this.patientInfo,
        drugList: this.drugList,
      })
      this.visible = false
    },
  },
}
</script>

<style lang="scss" scoped>
/* PX 大写绕过 postcss-pxtorem 转换，确保 PC 端尺寸不被缩小 */
$primary: #00b96b;
$primary-bg: #e8f7f0;
$border-color: #e8e8e8;
$text-main: #333;
$text-sub: #666;
$text-light: #999;

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}

.modal-container {
  width: 984PX;
  max-height: 85vh;
  background: #fff;
  border-radius: 8PX;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 8PX 32PX rgba(0, 0, 0, 0.16);
}

.modal-header {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16PX 24PX;
  border-bottom: 1PX solid $border-color;
  position: relative;

  .modal-title {
    font-size: 16PX;
    font-weight: 600;
    color: $text-main;
  }

  .modal-close {
    position: absolute;
    right: 16PX;
    top: 50%;
    transform: translateY(-50%);
    width: 28PX;
    height: 28PX;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 4PX;
    cursor: pointer;
    color: $text-light;
    transition: all 0.2s;

    &:hover {
      background: #f5f5f5;
      color: $text-main;
    }
  }
}

.modal-body {
  flex: 1;
  overflow-y: auto;
  padding: 0 24PX 24PX;
}

.section {
  margin-top: 20PX;

  &:first-child {
    margin-top: 0;
  }
}

.section-title {
  font-size: 14PX;
  font-weight: 600;
  color: $text-main;
  padding-left: 8PX;
  border-left: 3PX solid $primary;
  margin-bottom: 12PX;
  line-height: 1;

  .drug-count {
    font-size: 12PX;
    font-weight: 400;
    color: $text-light;
  }
}

// 信息网格
.info-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10PX 24PX;

  .info-item {
    display: flex;
    align-items: baseline;

    .info-label {
      flex-shrink: 0;
      color: $text-light;
      font-size: 13PX;
      width: 60PX;

      &::after {
        content: '：';
      }
    }

    .info-value {
      color: $text-main;
      font-size: 13PX;
      flex: 1;
      word-break: break-all;
    }

    &.info-item-full {
      grid-column: 1 / -1;

      .info-value {
        line-height: 1.6;
      }
    }
  }
}

// 只读块
.readonly-block {
  background: #fafafa;
  border: 1PX solid $border-color;
  border-radius: 4PX;
  padding: 12PX 16PX;
  font-size: 13PX;
  color: $text-main;
  line-height: 1.8;
  white-space: pre-wrap;

  &.diagnosis-block {
    background: $primary-bg;
    border-color: #b7e8d3;
    color: #1a7a4f;
    font-weight: 500;
  }
}

// 药品项
.drug-item {
  border: 1PX solid $border-color;
  border-radius: 6PX;
  margin-bottom: 10PX;
  overflow: hidden;

  .drug-item-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10PX 16PX;
    background: #fafafa;
    border-bottom: 1PX solid #f0f0f0;

    .drug-item-left {
      display: flex;
      align-items: center;
      gap: 8PX;
    }

    .drug-type-tag {
      flex-shrink: 0;
      font-size: 12PX;
      padding: 1PX 6PX;
      border-radius: 2PX;
      line-height: 1.4;

      &.tag-western {
        background: #fff1f0;
        color: #e74c3c;
        border: 1PX solid #ffccc7;
      }

      &.tag-chinese {
        background: $primary-bg;
        color: $primary;
        border: 1PX solid #b7e8d3;
      }
    }

    .drug-item-title {
      font-size: 13PX;
      font-weight: 600;
      color: $text-main;
    }

    .drug-spec {
      font-size: 12PX;
      color: $text-light;
    }

    .drug-item-delete {
      font-size: 12PX;
      color: #e74c3c;
      cursor: pointer;

      &:hover {
        text-decoration: underline;
      }
    }
  }

  .drug-fields {
    padding: 12PX 16PX;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8PX 24PX;

    .field-row {
      display: flex;
      align-items: center;

      .field-label {
        flex-shrink: 0;
        width: 64PX;
        font-size: 13PX;
        color: $text-sub;

        &::after {
          content: '：';
        }
      }

      .select-wrapper {
        flex: 1;
        position: relative;

        .field-select {
          width: 100%;
          height: 30PX;
          padding: 0 28PX 0 8PX;
          border: 1PX solid #d9d9d9;
          border-radius: 4PX;
          font-size: 13PX;
          color: $text-main;
          background: #fff;
          outline: none;
          cursor: pointer;
          appearance: none;
          -webkit-appearance: none;
          -moz-appearance: none;

          &:focus {
            border-color: $primary;
            box-shadow: 0 0 0 2PX rgba(0, 185, 107, 0.1);
          }
        }

        .select-arrow {
          position: absolute;
          right: 8PX;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
          display: flex;
          align-items: center;
        }
      }

      .field-input {
        flex: 1;
        height: 30PX;
        padding: 0 8PX;
        border: 1PX solid #d9d9d9;
        border-radius: 4PX;
        font-size: 13PX;
        color: $text-main;
        outline: none;

        &:focus {
          border-color: $primary;
          box-shadow: 0 0 0 2PX rgba(0, 185, 107, 0.1);
        }

        &::placeholder {
          color: #bfbfbf;
        }

        &.dosage-input {
          width: 60PX;
          flex: none;
        }
      }

      .dosage-unit {
        margin-left: 6PX;
        font-size: 13PX;
        color: $text-sub;
      }
    }
  }
}

// 添加药品按钮
.add-drug-btn {
  height: 36PX;
  line-height: 36PX;
  text-align: center;
  font-size: 13PX;
  color: $primary;
  background: $primary-bg;
  border: 1PX dashed $primary;
  border-radius: 4PX;
  cursor: pointer;
  margin-top: 4PX;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4PX;

  .add-icon {
    font-size: 16PX;
    line-height: 1;
  }

  &:hover {
    background: #d5f0e3;
  }
}

.modal-footer {
  flex-shrink: 0;
  display: flex;
  justify-content: flex-end;
  gap: 12PX;
  padding: 16PX 24PX;
  border-top: 1PX solid $border-color;
  background: #fff;

  .btn {
    height: 36PX;
    padding: 0 28PX;
    font-size: 14PX;
    border-radius: 4PX;
    cursor: pointer;
    border: 1PX solid transparent;
    transition: all 0.2s;
  }

  .btn-cancel {
    background: #fff;
    color: $text-sub;
    border-color: #d9d9d9;

    &:hover {
      color: $primary;
      border-color: $primary;
    }
  }

  .btn-confirm {
    background: $primary;
    color: #fff;
    border-color: $primary;

    &:hover {
      background: #33c98a;
      border-color: #33c98a;
    }
  }
}

// 过渡动画
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}

.slide-up-enter-active {
  transition: all 0.25s ease-out;
}
.slide-up-leave-active {
  transition: all 0.2s ease-in;
}
.slide-up-enter,
.slide-up-leave-to {
  opacity: 0;
  transform: translateY(20PX);
}
</style>
