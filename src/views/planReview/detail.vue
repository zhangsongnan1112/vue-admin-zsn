<template>
    <div class="plan-detail-root">
    <transition name="plan-modal-fade">
        <div v-if="visible && !showAddMedication" class="plan-detail-mask" role="dialog" aria-modal="true" aria-label="诊疗方案详情">
            <section class="plan-detail-dialog">
                <header class="dialog-header">
                    <h2>诊疗方案详情</h2>
                    <button type="button" class="close-button" aria-label="关闭" @click="close">
                        ×
                    </button>
                </header>

                <main class="dialog-body">
                    <section class="info-section">
                        <h3 class="section-bar">患者信息</h3>
                        <dl class="patient-grid">
                            <div>
                                <dt>姓名：</dt>
                                <dd>{{ form.patient.name }}</dd>
                            </div>
                            <div>
                                <dt>性别：</dt>
                                <dd>{{ form.patient.gender }}</dd>
                            </div>
                            <div>
                                <dt>年龄：</dt>
                                <dd>{{ form.patient.age }}</dd>
                            </div>
                            <div>
                                <dt>手机号：</dt>
                                <dd>{{ form.patient.phone }}</dd>
                            </div>
                            <div>
                                <dt>申请编号：</dt>
                                <dd>{{ form.patient.applyNo }}</dd>
                            </div>
                            <div>
                                <dt>提交时间：</dt>
                                <dd>{{ form.patient.submitTime }}</dd>
                            </div>
                        </dl>
                    </section>

                    <section class="info-section">
                        <h3 class="section-bar">病史摘要</h3>
                        <dl class="history-grid">
                            <div>
                                <dt>过敏史：</dt>
                                <dd>{{ form.medicalHistory.allergy }}</dd>
                            </div>
                            <div>
                                <dt>既往史：</dt>
                                <dd>{{ form.medicalHistory.previous }}</dd>
                            </div>
                            <div>
                                <dt>特殊时期：</dt>
                                <dd>{{ form.medicalHistory.specialPeriod }}</dd>
                            </div>
                            <div>
                                <dt>肝肾功能：</dt>
                                <dd>{{ form.medicalHistory.liverKidney }}</dd>
                            </div>
                            <div class="history-description">
                                <dt>病情描述：</dt>
                                <dd>{{ form.medicalHistory.description }}</dd>
                            </div>
                        </dl>
                    </section>

                    <section class="plan-section">
                        <h3 class="section-bar">诊疗方案</h3>

                        <label class="field-block">
                            <span>诊断结论</span>
                            <textarea v-model="form.diagnosis" class="text-control diagnosis-control"
                                rows="1"></textarea>
                        </label>

                        <label class="field-block">
                            <span>病情程度</span>
                            <textarea v-model="form.severity" class="text-control" rows="2"></textarea>
                        </label>

                        <div class="drug-heading">建议用药</div>
                        <article v-for="(drug, index) in form.drugs" :key="drug.id" class="drug-card">
                            <div class="drug-title-row">
                                <div class="drug-title-fields">
                                    <span v-if="drug.prescription" class="prescription-tag">
                                        处方药
                                    </span>
                                    <input v-model="drug.name" class="plain-input drug-name" aria-label="药品名称" />
                                    <input v-model="drug.specification" class="plain-input drug-specification"
                                        aria-label="药品规格" />
                                </div>
                                <button v-if="form.drugs.length > 1" type="button" class="delete-drug"
                                    @click="removeDrug(index)">
                                    删除
                                </button>
                            </div>

                            <div class="drug-grid">
                                <label>
                                    <span>用药方法：</span>
                                    <div class="custom-select" :class="{ open: isDropdownOpen(index, 'method') }" @click.stop="toggleDropdown(index, 'method')">
                                        <span class="custom-select-text">{{ drug.method || '请选择' }}</span>
                                        <i class="custom-select-arrow"></i>
                                        <div v-show="isDropdownOpen(index, 'method')" class="custom-select-dropdown">
                                            <div v-for="item in methodOptions" :key="item"
                                                class="custom-select-option"
                                                :class="{ selected: drug.method === item }"
                                                @click.stop="selectOption(drug, 'method', item)">
                                                {{ item }}
                                            </div>
                                        </div>
                                    </div>
                                </label>
                                <label>
                                    <span>单次用量：</span>
                                    <input v-model="drug.dosage" class="input-control" />
                                </label>
                                <label>
                                    <span>药品单位：</span>
                                    <div class="custom-select" :class="{ open: isDropdownOpen(index, 'unit') }" @click.stop="toggleDropdown(index, 'unit')">
                                        <span class="custom-select-text">{{ drug.unit || '请选择' }}</span>
                                        <i class="custom-select-arrow"></i>
                                        <div v-show="isDropdownOpen(index, 'unit')" class="custom-select-dropdown">
                                            <div v-for="item in unitOptions" :key="item"
                                                class="custom-select-option"
                                                :class="{ selected: drug.unit === item }"
                                                @click.stop="selectOption(drug, 'unit', item)">
                                                {{ item }}
                                            </div>
                                        </div>
                                    </div>
                                </label>
                                <label>
                                    <span>用药频率：</span>
                                    <div class="custom-select" :class="{ open: isDropdownOpen(index, 'frequency') }" @click.stop="toggleDropdown(index, 'frequency')">
                                        <span class="custom-select-text">{{ drug.frequency || '请选择' }}</span>
                                        <i class="custom-select-arrow"></i>
                                        <div v-show="isDropdownOpen(index, 'frequency')" class="custom-select-dropdown">
                                            <div v-for="item in frequencyOptions" :key="item"
                                                class="custom-select-option"
                                                :class="{ selected: drug.frequency === item }"
                                                @click.stop="selectOption(drug, 'frequency', item)">
                                                {{ item }}
                                            </div>
                                        </div>
                                    </div>
                                </label>
                            </div>
                        </article>

                        <button type="button" class="add-drug" @click="addDrug">
                            <span>+</span>
                            添加药品
                        </button>

                        <label class="field-block">
                            <span>辅助检查</span>
                            <textarea v-model="form.auxiliaryExamination" class="text-control" rows="2"></textarea>
                        </label>

                        <label class="field-block">
                            <span>健康指导</span>
                            <textarea v-model="form.healthGuidance" class="text-control" rows="3"></textarea>
                        </label>

                        <label class="field-block">
                            <span>就诊指征</span>
                            <textarea v-model="form.visitIndication" class="text-control" rows="2"></textarea>
                        </label>
                    </section>


                </main>

                <footer class="dialog-footer">
                    <button type="button" class="secondary-button" @click="cancel">
                        暂不处理
                    </button>
                    <button type="button" class="primary-button" @click="approve">
                        审核通过
                    </button>
                </footer>
            </section>
        </div>
    </transition>

    <AddMedication :show.sync="showAddMedication" @confirm="onMedicationConfirm" />
    </div>
</template>

<script>
import AddMedication from './addMedication.vue'

export default {
    name: 'PlanReviewDetailPc',
    components: { AddMedication },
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
            form: this.createForm(this.data),
            openDropdown: null,
            showAddMedication: false,
            methodOptions: ['口服', '外用', '静脉注射', '肌肉注射', '吸入', '含服'],
            unitOptions: ['片', '粒', '克', '毫克', '支', '盒', '袋', '瓶', '毫升'],
            frequencyOptions: ['1次/天', '2次/天', '3次/天', '隔日一次', '必要时', '睡前'],
        }
    },
    computed: {
        visible: {
            get() {
                return this.show
            },
            set(value) {
                this.$emit('change', value)
            },
        },
    },
    watch: {
        show(value) {
            if (value) {
                this.form = this.createForm(this.data)
            }
        },
        data: {
            deep: true,
            handler(value) {
                if (this.show) {
                    this.form = this.createForm(value)
                }
            },
        },
    },
    methods: {
        clone(value) {
            return JSON.parse(JSON.stringify(value))
        },
        toggleDropdown(index, field) {
            const key = index + '_' + field
            this.openDropdown = this.openDropdown === key ? null : key
        },
        isDropdownOpen(index, field) {
            return this.openDropdown === index + '_' + field
        },
        selectOption(drug, field, value) {
            drug[field] = value
            this.openDropdown = null
        },
        handleClickOutside(e) {
            if (this.openDropdown && !e.target.closest('.custom-select')) {
                this.openDropdown = null
            }
        },
        defaultForm() {
            return {
                patient: {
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
                    description: '经期阵发性下腹痛1-2天可忍受',
                },
                diagnosis: '考虑轻度原发性痛经，经期阵发性下腹痛1-2天可忍受，B超未见异常',
                severity:
                    '轻度—经期下腹阵痛1-2天，可忍受，B超正常，无器质性病变证据。若持续不重视或逐渐加重，可能影响生活质量，也需警惕继发性痛经的可能。',
                drugs: [
                    {
                        id: 1,
                        prescription: true,
                        name: '甲硝锉片',
                        specification: '0.2G*12S*2板',
                        method: '口服',
                        dosage: '1片',
                        unit: '片',
                        frequency: '3次/天',
                    },
                    {
                        id: 2,
                        prescription: false,
                        name: '布洛芬缓释胶囊',
                        specification: '0.3G*10S*2板',
                        method: '口服',
                        dosage: '1粒',
                        unit: '粒',
                        frequency: '2次/天',
                    },
                ],
                auxiliaryExamination:
                    '妇科B超已做且正常，暂无需额外检查。若疼痛加重或出现新症状，建议复查妇科B超并完善相关检查。',
                healthGuidance: '经期注意腹部保暖，避免生冷饮食和剧烈运动；疼痛时可局部热敷缓解；保持规律作息和适度运动。',
                visitIndication: '若痛经程度加重影响日常生活、疼痛持续时间超过3天，或出现非经期下腹痛，建议线下妇科门诊就诊。',
            }
        },
        createForm(source = {}) {
            const defaults = this.defaultForm()
            const input = this.clone(source || {})
            return {
                ...defaults,
                ...input,
                patient: {
                    ...defaults.patient,
                    ...(input.patient || input.patientInfo || {}),
                },
                medicalHistory: {
                    ...defaults.medicalHistory,
                    ...(input.medicalHistory || {}),
                },
                drugs: this.clone(input.drugs || input.drugList || defaults.drugs),
            }
        },
        addDrug() {
            this.showAddMedication = true
        },
        onMedicationConfirm(selectedDrugs) {
            selectedDrugs.forEach((drug, index) => {
                this.form.drugs.push({
                    id: Date.now() + index,
                    prescription: true,
                    name: drug.name,
                    specification: drug.spec,
                    method: '',
                    dosage: '',
                    unit: '',
                    frequency: '',
                })
            })
        },
        removeDrug(index) {
            if (this.form.drugs.length > 1) {
                this.form.drugs.splice(index, 1)
            }
        },
        close() {
            this.visible = false
            this.$emit('close')
        },
        cancel() {
            this.$emit('cancel')
            this.visible = false
        },
        approve() {
            this.$emit('approve', this.clone(this.form))
            this.visible = false
        },
    },
    mounted() {
        document.addEventListener('click', this.handleClickOutside)
    },
    beforeDestroy() {
        document.removeEventListener('click', this.handleClickOutside)
    },
}
</script>

<!-- prettier-ignore -->
<style lang="scss" scoped>
/* 大写 PX 可绕过项目的 pxtorem，确保桌面端尺寸与 Figma 一致。 */
$primary: #02b955;
$text-main: #343552;
$text-strong: #111334;
$text-muted: #666883;
$line: #eef0f5;
$control-line: #ECEEF5;
$control-bg: #fafbfc;

.plan-detail-mask {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 2000;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    padding: 30PX;
    background: rgba(0, 0, 0, 0.5);
}

.plan-detail-dialog {
    display: flex;
    flex-direction: column;
    width: 984PX;
    height: 1301PX;
    max-height: calc(100vh - 60PX);
    overflow: hidden;
    border-radius: 12PX;
    background: #fff;
    color: $text-main;
    font: 14PX/1.5 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

.dialog-header {
    display: flex;
    flex: 0 0 64PX;
    align-items: center;
    justify-content: space-between;
    box-sizing: border-box;
    height: 64PX;
    padding: 0 20PX;
}

.dialog-header h2 {
    margin: 0;
    color: #424345;
    font-size: 18PX;
    font-weight: 500;
    line-height: 18PX;
}

.close-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28PX;
    height: 28PX;
    padding: 0;
    border: 0;
    outline: none;
    background: transparent;
    color: #a1a3a9;
    font: 24PX/28PX Arial, sans-serif;
    cursor: pointer;
}

.dialog-body {
    flex: 1;
    box-sizing: border-box;
    min-height: 0;
    overflow-y: auto;
    padding: 0 32PX 20PX;
}

.info-section {
    margin-bottom: 12PX;
    border: 1PX solid $line;
    border-radius: 6PX 6PX 0 0;
}

.section-bar {
    box-sizing: border-box;
    height: 36PX;
    margin: 0;
    padding: 0 16PX;
    border-bottom: 1PX solid $line;
    background: #f7fbff;
    color: $text-main;
    font-size: 14PX;
    font-weight: 500;
    line-height: 36PX;
}

.patient-grid,
.history-grid {
    display: grid;
    margin: 0;
    padding: 14PX 16PX;
    row-gap: 14PX;
}

.patient-grid {
    grid-template-columns: repeat(3, 1fr);
}

.history-grid {
    grid-template-columns: repeat(4, 1fr);
}

.patient-grid>div,
.history-grid>div {
    display: flex;
    min-width: 0;
}

.history-grid .history-description {
    grid-column: 1 / -1;
}

dt {
    flex: 0 0 auto;
    font-weight: 400;
}

dd {
    min-width: 0;
    margin: 0;
    font-weight: 500;
    overflow-wrap: anywhere;
}

.plan-section {
    padding-bottom: 20PX;
    border: 1PX solid $line;
    border-radius: 6PX 6PX 0 0;
}

.field-block {
    display: block;
    margin: 14PX 16PX 0;
}

.field-block>span,
.drug-heading {
    display: block;
    margin-bottom: 9PX;
    color: $text-main;
    font-weight: 500;
}

.text-control,
.input-control {
    box-sizing: border-box;
    width: 100%;
    border: 1PX solid $control-line;
    outline: none;
    background: $control-bg;
    color: $text-main;
}

.text-control {
    min-height: 38PX;
    padding: 8PX 10PX;
    resize: none;
    font: inherit;
    line-height: 20PX;
    background: #F9FBFF;
    border-radius: 4PX;
    border: none;
}

.diagnosis-control {
    color: $primary;
    font-weight: 500;
    background: #F1FDF6;
    border-radius: 4PX;
    font-family: PingFangSC-Medium;
    font-weight: 500;
    font-size: 14PX;
    color: #02B955;
}

.drug-heading {
    margin: 14PX 16PX 9PX;
}

.drug-card {
    box-sizing: border-box;
    margin: 0 16PX 14PX;
    padding: 14PX 16PX 16PX;
    border: 1PX solid $control-line;
    background: #fff;
    border-radius: 8PX;
}

.drug-title-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 16PX;
    margin-bottom: 14PX;
}

.drug-title-fields {
    display: flex;
    align-items: center;
    min-width: 0;
}

.prescription-tag {
    display: inline-block;
    flex: 0 0 auto;
    box-sizing: border-box;
    height: 16PX;
    margin-right: 6PX;
    padding: 2PX 5PX;
    color: #fff;
    font-size: 10PX;
    font-weight: 400;
    line-height: 12PX;
    background: #F93A4A;
    border-radius: 2PX;
}

.plain-input {
    box-sizing: border-box;
    height: 24PX;
    border: 1PX solid transparent;
    outline: none;
    background: transparent;
    color: $text-strong;
    font: inherit;
}

.drug-name {
    width: 160PX;
    font-weight: 500;
}

.drug-specification {
    width: 180PX;
    color: $text-muted;
    font-size: 12PX;
}

.delete-drug {
    flex: 0 0 auto;
    border: 0;
    background: transparent;
    color: #ff4d5a;
    font: inherit;
    cursor: pointer;
}

.drug-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14PX 20PX;
}

.drug-grid label {
    display: grid;
    grid-template-columns: 74PX minmax(0, 1fr);
    align-items: center;
    min-width: 0;
    color: $text-strong;
    font-weight: 500;
}

.input-control {
    height: 32PX;
    padding: 0 12PX;
    font: 12PX/32PX 'PingFang SC', 'Microsoft YaHei', sans-serif;
    border: none;
    background: #F7F8FA;
    border-radius: 4PX;
}

.custom-select {
    position: relative;
    display: flex;
    align-items: center;
    height: 32PX;
    padding: 0 28PX 0 12PX;
    background: #F7F8FA;
    border-radius: 4PX;
    cursor: pointer;
    user-select: none;
}

.custom-select-text {
    flex: 1;
    font-size: 12PX;
    line-height: 32PX;
    color: #333;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.custom-select-text:empty::before {
    content: '请选择';
    color: #bbb;
}

.custom-select-arrow {
    position: absolute;
    right: 10PX;
    top: 50%;
    width: 10PX;
    height: 6PX;
    margin-top: -3PX;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%23999' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center no-repeat;
    transition: transform 0.2s ease;
}

.custom-select.open .custom-select-arrow {
    transform: rotate(180deg);
}

.custom-select-dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    z-index: 100;
    margin-top: 4PX;
    max-height: 160PX;
    overflow-y: auto;
    background: #fff;
    border-radius: 6PX;
    box-shadow: 0 4PX 16PX rgba(0, 0, 0, 0.12);

    &::-webkit-scrollbar {
        width: 4PX;
    }

    &::-webkit-scrollbar-track {
        background: transparent;
    }

    &::-webkit-scrollbar-thumb {
        border-radius: 2PX;
        background: #d9d9d9;

        &:hover {
            background: #bfbfbf;
        }
    }
}

.custom-select-option {
    padding: 10PX 12PX;
    font-size: 13PX;
    color: #333;
    line-height: 1.4;
    cursor: pointer;
    transition: background 0.15s;

    &:hover {
        background: #edfff5;
    }

    &:active {
        background: #d6f7e4;
    }

    &.selected {
        color: #02B955;
        font-weight: 500;
        background: #f6fef9;
    }
}

.text-control:focus,
.input-control:focus,
.plain-input:focus {
    border: none;
    outline: none;
}

.add-drug {
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: calc(100% - 32PX);
    height: 42PX;
    margin: 0 16PX;
    border: 0;
    background: #edfff5;
    color: $primary;
    font: 16PX/42PX 'PingFang SC', 'Microsoft YaHei', sans-serif;
    cursor: pointer;
}

.add-drug span {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18PX;
    height: 18PX;
    margin-right: 12PX;
    border-radius: 50%;
    background: $primary;
    color: #fff;
    font-size: 14PX;
    line-height: 1;
}

.dialog-footer {
    display: flex;
    flex: 0 0 64PX;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    height: 64PX;
    gap: 12PX;
    background: #fff;
}

.primary-button,
.secondary-button {
    box-sizing: border-box;
    width: 110PX;
    height: 34PX;
    border-radius: 22PX;
    font: 14PX/32PX 'PingFang SC', 'Microsoft YaHei', sans-serif;
    cursor: pointer;
}

.primary-button {
    border: 1PX solid $primary;
    background: $primary;
    color: #fff;
}

.secondary-button {
    border: 1PX solid #e4e7ed;
    background: #fff;
    color: $text-muted;
}

.close-button:hover,
.delete-drug:hover,
.plain-input:hover {
    background: #f7f9fc;
}

.primary-button:hover {
    background: #00a94d;
}

.secondary-button:hover {
    border-color: $primary;
    color: $primary;
}

.dialog-body::-webkit-scrollbar {
    width: 6PX;
}

.dialog-body::-webkit-scrollbar-track {
    background: transparent;
}

.dialog-body::-webkit-scrollbar-thumb {
    border-radius: 3PX;
    background: #d9d9d9;

    &:hover {
        background: #bfbfbf;
    }
}

.plan-modal-fade-enter-active,
.plan-modal-fade-leave-active {
    transition: opacity 0.2s ease;
}

.plan-modal-fade-enter,
.plan-modal-fade-leave-to {
    opacity: 0;
}
</style>
