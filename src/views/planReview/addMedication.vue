<template>
  <div v-if="visible" class="medication-overlay">
    <section class="medication-modal" role="dialog" aria-modal="true" aria-label="添加药品">
      <header class="medication-header">
        <h2>添加药品</h2>
        <button type="button" class="modal-close" aria-label="关闭" @click="handleClose">×</button>
      </header>

      <main class="medication-body">
        <div class="search-row">
          <div class="search-field">
            <span class="search-icon" aria-hidden="true"></span>
            <input
              v-model="searchKeyword"
              type="text"
              placeholder="请输入药品首拼或关键字搜索"
              @keyup.enter="handleSearch"
            />
          </div>
          <button type="button" class="search-button" @click="handleSearch">搜索</button>
        </div>

        <section class="content-panel">
          <aside class="category-sidebar">
            <button
              v-for="cat in categories"
              :key="cat.value"
              type="button"
              :class="['category-item', { active: activeCategory === cat.value }]"
              @click="handleCategoryChange(cat.value)"
            >
              {{ cat.label }}
            </button>
          </aside>

          <section class="drug-panel">
            <div class="drug-list">
              <article v-for="drug in pagedDrugList" :key="drug.id" class="drug-item">
                <div class="drug-main">
                  <div class="drug-image" :class="'package-' + (drug.packageTone || 'red')">
                    <img v-if="drug.img" :src="drug.img" :alt="drug.name" />
                    <template v-else>
                      <span class="package-line long"></span>
                      <span class="package-line short"></span>
                      <span class="package-mark"></span>
                    </template>
                  </div>

                  <div class="drug-info">
                    <div class="drug-title-row">
                      <span class="rx-tag">处方药</span>
                      <span class="drug-name" :title="drug.name">{{ drug.name }}</span>
                      <span class="drug-dot" aria-hidden="true"></span>
                    </div>
                    <div class="drug-meta">{{ drug.spec }}</div>
                    <div class="drug-meta">最早有效期： {{ drug.expiryDate }}</div>
                    <div class="drug-meta manufacturer" :title="drug.manufacturer">
                      {{ drug.manufacturer }}
                    </div>
                    <div class="drug-price">渠道零售价： ￥{{ drug.price }}</div>
                  </div>
                </div>

                <div class="drug-actions">
                  <button type="button" class="manual-link">
                    <span aria-hidden="true">?</span>
                    药品说明书
                  </button>
                  <span class="add-button-wrapper">
                    <button type="button" class="add-button" aria-label="添加药品" @click="addDrug(drug)">+</button>
                    <span class="add-count-badge" v-if="getDrugCount(drug) > 0">{{ getDrugCount(drug) }}</span>
                  </span>
                  <div class="drug-stock">剩余{{ drug.stock }}</div>
                </div>
              </article>

              <div v-if="pagedDrugList.length === 0" class="empty-state">暂无匹配药品</div>
            </div>

            <footer class="pagination-row">
              <button type="button" class="page-nav" :disabled="page <= 1" @click="handlePageChange(page - 1)">
                ‹
              </button>
              <button type="button" class="page-number active">{{ page }}</button>
              <button type="button" class="page-nav" :disabled="page >= totalPages" @click="handlePageChange(page + 1)">
                ›
              </button>
              <span class="jump-label">前往</span>
              <input v-model="jumpPage" class="jump-input" @keyup.enter="handleJump" />
              <span class="jump-label">页</span>
            </footer>
          </section>
        </section>
      </main>

      <footer class="medication-footer">
        <button type="button" class="done-button" @click="handleDone">完成</button>
      </footer>
    </section>
  </div>
</template>

<script>
export default {
  name: 'AddMedication',
  model: {
    prop: 'show',
    event: 'update:show',
  },
  props: {
    show: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      searchKeyword: '',
      activeCategory: 'cardiovascular',
      page: 1,
      pageSize: 10,
      jumpPage: '',
      categories: [
        { label: '心脑血管用药', value: 'cardiovascular' },
        { label: '肝胆用药', value: 'liver' },
        { label: '滋补调养', value: 'tonic' },
        { label: '儿童用药', value: 'children' },
        { label: '妇科用药', value: 'gynecology' },
        { label: '五官用药', value: 'ent' },
        { label: '消化系统', value: 'digestive' },
        { label: '口罩专区', value: 'mask' },
        { label: '清热解毒', value: 'detox' },
        { label: '糖尿病用药', value: 'diabetes' },
        { label: '神经系统用药', value: 'neurology' },
        { label: '抗病毒药', value: 'antiviral' },
      ],
      allDrugs: {
        cardiovascular: [
          {
            id: 1,
            name: '硝苯地平缓释片(I)',
            spec: '10MG*30片',
            expiryDate: '2021-04-30',
            manufacturer: '亚宝药业集团股份有限公司委托北京亚宝生物药业有限公司',
            price: '2',
            stock: '580',
            img: '',
            packageTone: 'red',
          },
          {
            id: 2,
            name: '胰激肽原酶肠溶片(怡开)',
            spec: '12片*2板/袋',
            expiryDate: '2021-05-17',
            manufacturer: '常州千红生化制药股份有限公司',
            price: '5.3',
            stock: '306',
            img: '',
            packageTone: 'blue',
          },
          {
            id: 3,
            name: '苯磺酸氨氯地平片(络活喜)',
            spec: '5MG*7片',
            expiryDate: '2025-08-20',
            manufacturer: '辉瑞制药有限公司',
            price: '29.50',
            stock: '420',
            img: '',
          },
          {
            id: 4,
            name: '阿托伐他汀钙片(立普妥)',
            spec: '20MG*7片',
            expiryDate: '2025-03-15',
            manufacturer: '辉瑞制药有限公司',
            price: '55.20',
            stock: '215',
            img: '',
          },
        ],
        liver: [
          {
            id: 5,
            name: '恩替卡韦分散片(润众)',
            spec: '0.5MG*7片',
            expiryDate: '2025-09-10',
            manufacturer: '正大天晴药业集团股份有限公司',
            price: '42.60',
            stock: '320',
            img: '',
          },
          {
            id: 6,
            name: '水飞蓟宾胶囊(水林佳)',
            spec: '35MG*30粒',
            expiryDate: '2025-05-25',
            manufacturer: '天津天士力制药股份有限公司',
            price: '28.90',
            stock: '450',
            img: '',
          },
          {
            id: 7,
            name: '复方甘草酸苷片(美能)',
            spec: '25MG*100片',
            expiryDate: '2024-12-30',
            manufacturer: '卫材（中国）药业有限公司',
            price: '65.30',
            stock: '180',
            img: '',
          },
        ],
        tonic: [
          {
            id: 8,
            name: '六味地黄丸',
            spec: '360丸/瓶',
            expiryDate: '2026-01-15',
            manufacturer: '北京同仁堂科技发展股份有限公司',
            price: '22.80',
            stock: '680',
            img: '',
          },
          {
            id: 9,
            name: '阿胶(东阿阿胶)',
            spec: '250G/盒',
            expiryDate: '2025-11-20',
            manufacturer: '东阿阿胶股份有限公司',
            price: '890.00',
            stock: '95',
            img: '',
          },
          {
            id: 10,
            name: '复方阿胶浆',
            spec: '20ML*48支',
            expiryDate: '2025-07-10',
            manufacturer: '东阿阿胶股份有限公司',
            price: '168.00',
            stock: '230',
            img: '',
          },
        ],
        children: [
          {
            id: 11,
            name: '小儿氨酚黄那敏颗粒',
            spec: '6G*10袋',
            expiryDate: '2025-10-05',
            manufacturer: '华润三九医药股份有限公司',
            price: '12.50',
            stock: '560',
            img: '',
          },
          {
            id: 12,
            name: '布洛芬混悬液(美林)',
            spec: '100ML/瓶',
            expiryDate: '2025-06-30',
            manufacturer: '上海强生制药有限公司',
            price: '19.80',
            stock: '340',
            img: '',
          },
          {
            id: 13,
            name: '小儿消积止咳口服液',
            spec: '10ML*6支',
            expiryDate: '2025-04-15',
            manufacturer: '鲁南制药集团股份有限公司',
            price: '28.60',
            stock: '280',
            img: '',
          },
        ],
        gynecology: [
          {
            id: 14,
            name: '益母草颗粒',
            spec: '15G*10袋',
            expiryDate: '2025-09-20',
            manufacturer: '广州白云山和记黄埔中药有限公司',
            price: '15.80',
            stock: '490',
            img: '',
          },
          {
            id: 15,
            name: '妇科千金片',
            spec: '0.32G*108片',
            expiryDate: '2025-11-01',
            manufacturer: '株洲千金药业股份有限公司',
            price: '32.50',
            stock: '370',
            img: '',
          },
          {
            id: 16,
            name: '逍遥丸',
            spec: '200丸/瓶',
            expiryDate: '2026-02-28',
            manufacturer: '河南宛西制药股份有限公司',
            price: '18.90',
            stock: '520',
            img: '',
          },
        ],
        ent: [
          {
            id: 17,
            name: '鼻渊通窍颗粒',
            spec: '15G*10袋',
            expiryDate: '2025-05-18',
            manufacturer: '山东新时代药业有限公司',
            price: '38.20',
            stock: '260',
            img: '',
          },
          {
            id: 18,
            name: '西瓜霜润喉片',
            spec: '0.6G*24片',
            expiryDate: '2025-12-10',
            manufacturer: '桂林三金药业股份有限公司',
            price: '8.50',
            stock: '720',
            img: '',
          },
          {
            id: 19,
            name: '妥布霉素地塞米松滴眼液',
            spec: '5ML/支',
            expiryDate: '2025-03-25',
            manufacturer: '爱尔康（中国）眼科产品有限公司',
            price: '26.80',
            stock: '190',
            img: '',
          },
        ],
        digestive: [
          {
            id: 20,
            name: '奥美拉唑肠溶胶囊(洛赛克)',
            spec: '20MG*7粒',
            expiryDate: '2025-08-05',
            manufacturer: '阿斯利康制药有限公司',
            price: '45.60',
            stock: '310',
            img: '',
          },
          {
            id: 21,
            name: '多潘立酮片(吗丁啉)',
            spec: '10MG*30片',
            expiryDate: '2025-07-22',
            manufacturer: '西安杨森制药有限公司',
            price: '16.50',
            stock: '440',
            img: '',
          },
          {
            id: 22,
            name: '铝碳酸镁咀嚼片(达喜)',
            spec: '0.5G*20片',
            expiryDate: '2025-10-15',
            manufacturer: '拜耳医药保健有限公司',
            price: '22.30',
            stock: '350',
            img: '',
          },
        ],
        mask: [
          {
            id: 23,
            name: '医用外科口罩(稳健)',
            spec: '10只/袋',
            expiryDate: '2026-06-30',
            manufacturer: '稳健医疗用品股份有限公司',
            price: '5.80',
            stock: '1200',
            img: '',
          },
          {
            id: 24,
            name: 'N95防护口罩(3M)',
            spec: '5只/盒',
            expiryDate: '2026-03-15',
            manufacturer: '3M中国有限公司',
            price: '28.00',
            stock: '650',
            img: '',
          },
        ],
        detox: [
          {
            id: 25,
            name: '连花清瘟胶囊',
            spec: '0.35G*24粒',
            expiryDate: '2025-09-30',
            manufacturer: '石家庄以岭药业股份有限公司',
            price: '14.80',
            stock: '880',
            img: '',
          },
          {
            id: 26,
            name: '板蓝根颗粒',
            spec: '10G*20袋',
            expiryDate: '2025-12-25',
            manufacturer: '广州白云山和记黄埔中药有限公司',
            price: '9.90',
            stock: '950',
            img: '',
          },
          {
            id: 27,
            name: '蒲地蓝消炎口服液',
            spec: '10ML*10支',
            expiryDate: '2025-06-10',
            manufacturer: '济川药业集团有限公司',
            price: '35.60',
            stock: '400',
            img: '',
          },
        ],
        diabetes: [
          {
            id: 28,
            name: '盐酸二甲双胍缓释片(格华止)',
            spec: '0.5G*30片',
            expiryDate: '2025-11-20',
            manufacturer: '默克制药（上海）有限公司',
            price: '23.50',
            stock: '560',
            img: '',
          },
          {
            id: 29,
            name: '格列美脲片(亚莫利)',
            spec: '2MG*15片',
            expiryDate: '2025-05-18',
            manufacturer: '赛诺菲（中国）投资有限公司',
            price: '48.90',
            stock: '280',
            img: '',
          },
          {
            id: 30,
            name: '胰岛素注射液(诺和灵)',
            spec: '3ML:300IU',
            expiryDate: '2025-08-30',
            manufacturer: '诺和诺德（中国）制药有限公司',
            price: '65.00',
            stock: '170',
            img: '',
          },
        ],
        neurology: [
          {
            id: 31,
            name: '甲钴胺片(弥可保)',
            spec: '0.5MG*20片',
            expiryDate: '2025-10-25',
            manufacturer: '卫材（中国）药业有限公司',
            price: '28.60',
            stock: '390',
            img: '',
          },
          {
            id: 32,
            name: '盐酸氟桂利嗪胶囊(西比灵)',
            spec: '5MG*20粒',
            expiryDate: '2025-04-10',
            manufacturer: '西安杨森制药有限公司',
            price: '32.80',
            stock: '240',
            img: '',
          },
          {
            id: 33,
            name: '银杏叶片',
            spec: '19.2MG*36片',
            expiryDate: '2025-09-15',
            manufacturer: '江苏康缘药业股份有限公司',
            price: '25.90',
            stock: '460',
            img: '',
          },
        ],
        antiviral: [
          {
            id: 34,
            name: '磷酸奥司他韦胶囊(达菲)',
            spec: '75MG*10粒',
            expiryDate: '2025-06-20',
            manufacturer: '罗氏制药有限公司',
            price: '218.00',
            stock: '120',
            img: '',
          },
          {
            id: 35,
            name: '利巴韦林片',
            spec: '0.1G*24片',
            expiryDate: '2025-03-30',
            manufacturer: '浙江亚太药业股份有限公司',
            price: '8.50',
            stock: '600',
            img: '',
          },
          {
            id: 36,
            name: '盐酸金刚烷胺片',
            spec: '0.1G*24片',
            expiryDate: '2025-07-15',
            manufacturer: '上海信谊药厂有限公司',
            price: '12.30',
            stock: '380',
            img: '',
          },
        ],
      },
      selectedDrugs: [],
    }
  },
  computed: {
    visible: {
      get() {
        return this.show
      },
      set(val) {
        this.$emit('update:show', val)
      },
    },
    drugList() {
      const list = this.allDrugs[this.activeCategory] || []
      if (!this.searchKeyword.trim()) return list
      const kw = this.searchKeyword.trim().toLowerCase()
      return list.filter(
        drug =>
          drug.name.toLowerCase().includes(kw) ||
          drug.manufacturer.toLowerCase().includes(kw) ||
          drug.spec.toLowerCase().includes(kw),
      )
    },
    total() {
      return this.drugList.length
    },
    totalPages() {
      return Math.max(1, Math.ceil(this.total / this.pageSize))
    },
    pagedDrugList() {
      const start = (this.page - 1) * this.pageSize
      return this.drugList.slice(start, start + this.pageSize)
    },
  },
  watch: {
    activeCategory() {
      this.page = 1
      this.searchKeyword = ''
    },
    searchKeyword() {
      this.page = 1
    },
  },
  methods: {
    handleCategoryChange(value) {
      this.activeCategory = value
    },
    handleSearch() {
      this.page = 1
    },
    handlePageChange(val) {
      if (val >= 1 && val <= this.totalPages) {
        this.page = val
      }
    },
    handleJump() {
      const p = parseInt(this.jumpPage, 10)
      if (p >= 1 && p <= this.totalPages) {
        this.page = p
      }
      this.jumpPage = ''
    },
    addDrug(drug) {
      this.selectedDrugs.push(drug)
      this.$message.success(`已添加 ${drug.name}`)
    },
    getDrugCount(drug) {
      return this.selectedDrugs.filter(d => d.id === drug.id).length
    },
    handleDone() {
      this.$emit('confirm', this.selectedDrugs)
      this.visible = false
    },
    handleClose() {
      this.selectedDrugs = []
      this.visible = false
    },
  },
}
</script>

<style lang="scss" scoped>
$green: #31bd63;
$text: #31364c;
$muted: #9aa2b7;
$line: #edf0f7;

.medication-overlay {
  position: fixed;
  inset: 0;
  z-index: 2600;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.48);
}

.medication-modal,
.medication-body,
.content-panel,
.drug-panel,
.drug-list,
.drug-item,
.drug-info {
  box-sizing: border-box;
}

.medication-modal {
  display: flex;
  flex-direction: column;
  width: 956PX;
  height: 758PX;
  max-width: calc(100vw - 24PX);
  max-height: calc(100vh - 24PX);
  overflow: hidden;
  border-radius: 10PX;
  background: #fff;
  color: $text;
  font-family: PingFang SC, Microsoft YaHei, Arial, sans-serif;
}

.medication-header {
  display: flex;
  flex: 0 0 70PX;
  align-items: center;
  justify-content: space-between;
  padding: 0 18PX 0 20PX;

  h2 {
    margin: 0;
    color: #383d4b;
    font-size: 18PX;
    font-weight: 500;
    line-height: 24PX;
  }
}

.modal-close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30PX;
  height: 30PX;
  padding: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: #aeb3c0;
  font: 26PX/30PX Arial, sans-serif;
  cursor: pointer;
}

.medication-body {
  flex: 1;
  min-height: 0;
  padding: 0 20PX;
}

.search-row {
  display: flex;
  height: 38PX;
  margin-bottom: 8PX;
}

.search-field {
  position: relative;
  flex: 1;
  min-width: 0;
  background: #f6f8fc;
  border-radius: 8PX 0 0 8PX;

  input {
    box-sizing: border-box;
    width: 100%;
    height: 38PX;
    padding: 0 14PX 0 34PX;
    border: 0;
    outline: none;
    background: transparent;
    color: #34384a;
    font-size: 12PX;
    line-height: 38PX;

    &::placeholder {
      color: #a8afc2;
    }
  }
}

.search-icon {
  position: absolute;
  top: 50%;
  left: 15PX;
  width: 10PX;
  height: 10PX;
  border: 1PX solid #a8afc2;
  border-radius: 50%;
  transform: translateY(-50%);

  &::after {
    position: absolute;
    right: -4PX;
    bottom: -3PX;
    width: 5PX;
    height: 1PX;
    background: #a8afc2;
    content: '';
    transform: rotate(45deg);
    transform-origin: left center;
  }
}

.search-button {
  flex: 0 0 70PX;
  height: 38PX;
  padding: 0;
  border: 0;
  border-radius: 0 8PX 8PX 0;
  outline: none;
  background: $green;
  color: #fff;
  font-size: 12PX;
  cursor: pointer;
}

.content-panel {
  display: flex;
  height: 576PX;
  overflow: hidden;
  border: 1PX solid $line;
  border-radius: 0 0 10PX 10PX;
  background: #fff;
}

.category-sidebar {
  flex: 0 0 119PX;
  height: 100%;
  overflow-y: auto;
  border-right: 1PX solid $line;
  background: #f8fbff;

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

.category-item {
  display: block;
  width: 100%;
  height: 43PX;
  padding: 0 8PX;
  border: 0;
  outline: none;
  background: transparent;
  color: #31364c;
  font-size: 12PX;
  line-height: 43PX;
  text-align: center;
  white-space: nowrap;
  cursor: pointer;

  &.active {
    color: $green;
    font-weight: 600;
  }
}

.drug-panel {
  position: relative;
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  background: #fff;
}

.drug-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;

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

.drug-item {
  display: flex;
  justify-content: space-between;
  min-height: 126PX;
  padding: 20PX 24PX 14PX 16PX;
  border-bottom: 1PX solid #f1f3f8;
}

.drug-main {
  display: flex;
  flex: 1;
  min-width: 0;
}

.drug-image {
  position: relative;
  flex: 0 0 58PX;
  width: 58PX;
  height: 31PX;
  margin: 13PX 12PX 0 0;
  overflow: hidden;
  border: 1PX solid #eef0f5;
  border-radius: 1PX;
  background: linear-gradient(90deg, #f4f6f9 0%, #fff 56%, #f6f7fb 100%);
  box-shadow: 0 1PX 3PX rgba(35, 45, 75, 0.08);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &.package-red .package-mark {
    background: #f7394e;
  }

  &.package-blue .package-mark {
    background: #4ba9dd;
  }
}

.package-line {
  position: absolute;
  left: 8PX;
  height: 2PX;
  border-radius: 2PX;
  background: #ccd4e3;

  &.long {
    top: 10PX;
    width: 25PX;
  }

  &.short {
    top: 16PX;
    width: 18PX;
  }
}

.package-mark {
  position: absolute;
  top: 0;
  right: 0;
  width: 18PX;
  height: 100%;

  &::after {
    position: absolute;
    top: 8PX;
    left: 5PX;
    width: 7PX;
    height: 7PX;
    border: 1PX solid rgba(255, 255, 255, 0.8);
    border-radius: 50%;
    content: '';
  }
}

.drug-info {
  flex: 1;
  min-width: 0;
}

.drug-title-row {
  display: flex;
  align-items: center;
  height: 18PX;
  margin-bottom: 4PX;
}

.rx-tag {
  flex: 0 0 auto;
  height: 16PX;
  margin-right: 5PX;
  padding: 0 4PX;
  border-radius: 2PX;
  background: #f93b4b;
  color: #fff;
  font-size: 10PX;
  line-height: 16PX;
}

.drug-name {
  max-width: 320PX;
  overflow: hidden;
  color: #282d42;
  font-size: 14PX;
  font-weight: 600;
  line-height: 18PX;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.drug-dot {
  flex: 0 0 auto;
  width: 8PX;
  height: 8PX;
  margin-left: 14PX;
  border-radius: 50%;
  background: #a6a8ad;
}

.drug-meta {
  height: 18PX;
  color: $muted;
  font-size: 12PX;
  line-height: 18PX;
}

.manufacturer {
  max-width: 570PX;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.drug-price {
  height: 18PX;
  color: #ff4054;
  font-size: 12PX;
  line-height: 18PX;
}

.drug-actions {
  display: flex;
  flex: 0 0 105PX;
  flex-direction: column;
  align-items: flex-end;
}

.manual-link {
  display: flex;
  align-items: center;
  height: 18PX;
  padding: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: #9aa2b7;
  font-size: 12PX;
  line-height: 18PX;
  cursor: pointer;

  span {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 12PX;
    height: 12PX;
    margin-right: 4PX;
    border: 1PX solid #9aa2b7;
    border-radius: 50%;
    font-size: 10PX;
    line-height: 12PX;
  }
}

.add-button-wrapper {
  position: relative;
  display: inline-block;
  margin-top: 28PX;
}

.add-count-badge {
  position: absolute;
  top: -6PX;
  right: -6PX;
  min-width: 14PX;
  height: 14PX;
  padding: 0 3PX;
  border-radius: 7PX;
  background: #ff4054;
  color: #fff;
  font-size: 10PX;
  line-height: 14PX;
  text-align: center;
  font-weight: 500;
}

.add-button {
  width: 18PX;
  height: 18PX;
  padding: 0;
  border: 0;
  border-radius: 50%;
  outline: none;
  background: $green;
  color: #fff;
  font-size: 16PX;
  font-weight: 600;
  line-height: 17PX;
  text-align: center;
  cursor: pointer;
}

.drug-stock {
  margin-top: 13PX;
  color: #9aa2b7;
  font-size: 12PX;
  line-height: 18PX;
}

.empty-state {
  padding-top: 140PX;
  color: $muted;
  font-size: 14PX;
  text-align: center;
}

.pagination-row {
  display: flex;
  flex: 0 0 57PX;
  align-items: center;
  justify-content: flex-end;
  padding: 0 26PX 11PX 0;
}

.page-nav,
.page-number,
.jump-input {
  box-sizing: border-box;
  height: 30PX;
  border-radius: 5PX;
  font-size: 14PX;
  text-align: center;
}

.page-nav {
  width: 30PX;
  margin-left: 8PX;
  border: 1PX solid #dfe4ee;
  outline: none;
  background: #fff;
  color: #c5cad6;
  cursor: pointer;

  &:disabled {
    background: #fff;
    color: #d8dde8;
    cursor: not-allowed;
  }
}

.page-number {
  width: 30PX;
  margin-left: 8PX;
  border: 1PX solid $green;
  background: $green;
  color: #fff;
  line-height: 28PX;
}

.jump-label {
  margin-left: 13PX;
  color: #8d94a6;
  font-size: 12PX;
  line-height: 30PX;
}

.jump-input {
  width: 47PX;
  margin-left: 9PX;
  border: 0;
  outline: none;
  background: #f6f8fc;
  color: #9aa2b7;
}

.medication-footer {
  display: flex;
  flex: 0 0 72PX;
  align-items: center;
  justify-content: flex-end;
  padding: 0 20PX;
}

.done-button {
  width: 76PX;
  height: 36PX;
  padding: 0;
  border: 0;
  border-radius: 18PX;
  outline: none;
  background: $green;
  color: #fff;
  font-size: 14PX;
  line-height: 36PX;
  cursor: pointer;
}
</style>