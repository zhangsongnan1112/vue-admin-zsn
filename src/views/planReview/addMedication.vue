<template>
  <div v-if="visible" class="native-modal-overlay">
    <div class="native-modal" style="width: 900px;">
      <div class="native-modal-header">
        <span class="native-modal-title">添加药品</span>
        <button class="native-modal-close" @click="handleClose">&times;</button>
      </div>
      <div class="native-modal-body">
        <!-- 搜索栏 -->
        <div class="search-row">
          <input
            v-model="searchKeyword"
            placeholder="请输入药品名称或关键字搜索"
            class="native-input search-input"
          />
          <button class="btn-search" @click="handleSearch">搜索</button>
        </div>

        <div class="main-content">
          <!-- 左侧分类 -->
          <div class="category-sidebar">
            <div
              v-for="cat in categories"
              :key="cat.value"
              :class="['cat-item', activeCategory === cat.value ? 'active' : '']"
              @click="activeCategory = cat.value"
            >
              {{ cat.label }}
            </div>
          </div>

          <!-- 右侧药品列表 -->
          <div class="drug-list">
            <div
              v-for="drug in drugList"
              :key="drug.id"
              class="drug-item"
            >
              <div class="drug-left">
                <div class="drug-img-wrap">
                  <img v-if="drug.img" :src="drug.img" class="drug-img" />
                  <div v-else class="drug-img-placeholder" />
                </div>
                <div class="drug-info">
                  <div class="drug-name-row">
                    <span class="tag-rx">处方药</span>
                    <span class="drug-name">{{ drug.name }}</span>
                  </div>
                  <div class="drug-spec">{{ drug.spec }}</div>
                  <div class="drug-expiry">最早有效期: {{ drug.expiryDate }}</div>
                  <div class="drug-manufacturer">{{ drug.manufacturer }}</div>
                  <div class="drug-price">
                    <span class="price-label">渠道零售价:</span>
                    <span class="price-value">¥{{ drug.price }}</span>
                  </div>
                </div>
              </div>
              <div class="drug-right">
                <div class="drug-link">药品说明书</div>
                <div class="add-btn-wrap">
                  <div class="add-btn" @click="addDrug(drug)">+</div>
                </div>
                <div class="drug-stock">剩余{{ drug.stock }}</div>
              </div>
            </div>

            <!-- 分页 -->
            <div class="pagination-row">
              <button
                class="page-nav-btn"
                :disabled="page <= 1"
                @click="handlePageChange(page - 1)"
              >&laquo;</button>
              <button
                v-for="p in totalPages"
                :key="p"
                :class="['page-num-btn', page === p ? 'active' : '']"
                @click="handlePageChange(p)"
              >{{ p }}</button>
              <button
                class="page-nav-btn"
                :disabled="page >= totalPages"
                @click="handlePageChange(page + 1)"
              >&raquo;</button>
              <span class="page-jump-label">跳至</span>
              <input
                v-model="jumpPage"
                class="page-jump-input"
                @keyup.enter="handleJump"
              />
              <span class="page-jump-label">页</span>
            </div>
          </div>
        </div>
      </div>
      <div class="native-modal-footer">
        <button class="btn-done" @click="handleDone">完成</button>
      </div>
    </div>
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
          { id: 1, name: '硝苯地平缓释片(I)', spec: '10MG*30片', expiryDate: '2025-04-30', manufacturer: '亚宝药业集团股份有限公司', price: '18.50', stock: '580', img: '' },
          { id: 2, name: '胰激肽原酶肠溶片(怡开)', spec: '120单位*24片', expiryDate: '2025-06-15', manufacturer: '常州千红生化制药股份有限公司', price: '36.80', stock: '306', img: '' },
          { id: 3, name: '苯磺酸氨氯地平片(络活喜)', spec: '5MG*7片', expiryDate: '2025-08-20', manufacturer: '辉瑞制药有限公司', price: '29.50', stock: '420', img: '' },
          { id: 4, name: '阿托伐他汀钙片(立普妥)', spec: '20MG*7片', expiryDate: '2025-03-15', manufacturer: '辉瑞制药有限公司', price: '55.20', stock: '215', img: '' },
        ],
        liver: [
          { id: 5, name: '恩替卡韦分散片(润众)', spec: '0.5MG*7片', expiryDate: '2025-09-10', manufacturer: '正大天晴药业集团股份有限公司', price: '42.60', stock: '320', img: '' },
          { id: 6, name: '水飞蓟宾胶囊(水林佳)', spec: '35MG*30粒', expiryDate: '2025-05-25', manufacturer: '天津天士力制药股份有限公司', price: '28.90', stock: '450', img: '' },
          { id: 7, name: '复方甘草酸苷片(美能)', spec: '25MG*100片', expiryDate: '2024-12-30', manufacturer: '卫材（中国）药业有限公司', price: '65.30', stock: '180', img: '' },
        ],
        tonic: [
          { id: 8, name: '六味地黄丸', spec: '360丸/瓶', expiryDate: '2026-01-15', manufacturer: '北京同仁堂科技发展股份有限公司', price: '22.80', stock: '680', img: '' },
          { id: 9, name: '阿胶(东阿阿胶)', spec: '250G/盒', expiryDate: '2025-11-20', manufacturer: '东阿阿胶股份有限公司', price: '890.00', stock: '95', img: '' },
          { id: 10, name: '复方阿胶浆', spec: '20ML*48支', expiryDate: '2025-07-10', manufacturer: '东阿阿胶股份有限公司', price: '168.00', stock: '230', img: '' },
        ],
        children: [
          { id: 11, name: '小儿氨酚黄那敏颗粒', spec: '6G*10袋', expiryDate: '2025-10-05', manufacturer: '华润三九医药股份有限公司', price: '12.50', stock: '560', img: '' },
          { id: 12, name: '布洛芬混悬液(美林)', spec: '100ML/瓶', expiryDate: '2025-06-30', manufacturer: '上海强生制药有限公司', price: '19.80', stock: '340', img: '' },
          { id: 13, name: '小儿消积止咳口服液', spec: '10ML*6支', expiryDate: '2025-04-15', manufacturer: '鲁南制药集团股份有限公司', price: '28.60', stock: '280', img: '' },
        ],
        gynecology: [
          { id: 14, name: '益母草颗粒', spec: '15G*10袋', expiryDate: '2025-09-20', manufacturer: '广州白云山和记黄埔中药有限公司', price: '15.80', stock: '490', img: '' },
          { id: 15, name: '妇科千金片', spec: '0.32G*108片', expiryDate: '2025-11-01', manufacturer: '株洲千金药业股份有限公司', price: '32.50', stock: '370', img: '' },
          { id: 16, name: '逍遥丸', spec: '200丸/瓶', expiryDate: '2026-02-28', manufacturer: '河南宛西制药股份有限公司', price: '18.90', stock: '520', img: '' },
        ],
        ent: [
          { id: 17, name: '鼻渊通窍颗粒', spec: '15G*10袋', expiryDate: '2025-05-18', manufacturer: '山东新时代药业有限公司', price: '38.20', stock: '260', img: '' },
          { id: 18, name: '西瓜霜润喉片', spec: '0.6G*24片', expiryDate: '2025-12-10', manufacturer: '桂林三金药业股份有限公司', price: '8.50', stock: '720', img: '' },
          { id: 19, name: '妥布霉素地塞米松滴眼液', spec: '5ML/支', expiryDate: '2025-03-25', manufacturer: '爱尔康（中国）眼科产品有限公司', price: '26.80', stock: '190', img: '' },
        ],
        digestive: [
          { id: 20, name: '奥美拉唑肠溶胶囊(洛赛克)', spec: '20MG*7粒', expiryDate: '2025-08-05', manufacturer: '阿斯利康制药有限公司', price: '45.60', stock: '310', img: '' },
          { id: 21, name: '多潘立酮片(吗丁啉)', spec: '10MG*30片', expiryDate: '2025-07-22', manufacturer: '西安杨森制药有限公司', price: '16.50', stock: '440', img: '' },
          { id: 22, name: '铝碳酸镁咀嚼片(达喜)', spec: '0.5G*20片', expiryDate: '2025-10-15', manufacturer: '拜耳医药保健有限公司', price: '22.30', stock: '350', img: '' },
        ],
        mask: [
          { id: 23, name: '医用外科口罩(稳健)', spec: '10只/袋', expiryDate: '2026-06-30', manufacturer: '稳健医疗用品股份有限公司', price: '5.80', stock: '1200', img: '' },
          { id: 24, name: 'N95防护口罩(3M)', spec: '5只/盒', expiryDate: '2026-03-15', manufacturer: '3M中国有限公司', price: '28.00', stock: '650', img: '' },
        ],
        detox: [
          { id: 25, name: '连花清瘟胶囊', spec: '0.35G*24粒', expiryDate: '2025-09-30', manufacturer: '石家庄以岭药业股份有限公司', price: '14.80', stock: '880', img: '' },
          { id: 26, name: '板蓝根颗粒', spec: '10G*20袋', expiryDate: '2025-12-25', manufacturer: '广州白云山和记黄埔中药有限公司', price: '9.90', stock: '950', img: '' },
          { id: 27, name: '蒲地蓝消炎口服液', spec: '10ML*10支', expiryDate: '2025-06-10', manufacturer: '济川药业集团有限公司', price: '35.60', stock: '400', img: '' },
        ],
        diabetes: [
          { id: 28, name: '盐酸二甲双胍缓释片(格华止)', spec: '0.5G*30片', expiryDate: '2025-11-20', manufacturer: '默克制药（上海）有限公司', price: '23.50', stock: '560', img: '' },
          { id: 29, name: '格列美脲片(亚莫利)', spec: '2MG*15片', expiryDate: '2025-05-18', manufacturer: '赛诺菲（中国）投资有限公司', price: '48.90', stock: '280', img: '' },
          { id: 30, name: '胰岛素注射液(诺和灵)', spec: '3ML:300IU', expiryDate: '2025-08-30', manufacturer: '诺和诺德（中国）制药有限公司', price: '65.00', stock: '170', img: '' },
        ],
        neurology: [
          { id: 31, name: '甲钴胺片(弥可保)', spec: '0.5MG*20片', expiryDate: '2025-10-25', manufacturer: '卫材（中国）药业有限公司', price: '28.60', stock: '390', img: '' },
          { id: 32, name: '盐酸氟桂利嗪胶囊(西比灵)', spec: '5MG*20粒', expiryDate: '2025-04-10', manufacturer: '西安杨森制药有限公司', price: '32.80', stock: '240', img: '' },
          { id: 33, name: '银杏叶片', spec: '19.2MG*36片', expiryDate: '2025-09-15', manufacturer: '江苏康缘药业股份有限公司', price: '25.90', stock: '460', img: '' },
        ],
        antiviral: [
          { id: 34, name: '磷酸奥司他韦胶囊(达菲)', spec: '75MG*10粒', expiryDate: '2025-06-20', manufacturer: '罗氏制药有限公司', price: '218.00', stock: '120', img: '' },
          { id: 35, name: '利巴韦林片', spec: '0.1G*24片', expiryDate: '2025-03-30', manufacturer: '浙江亚太药业股份有限公司', price: '8.50', stock: '600', img: '' },
          { id: 36, name: '盐酸金刚烷胺片', spec: '0.1G*24片', expiryDate: '2025-07-15', manufacturer: '上海信谊药厂有限公司', price: '12.30', stock: '380', img: '' },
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
        (drug) =>
          drug.name.toLowerCase().includes(kw) ||
          drug.manufacturer.toLowerCase().includes(kw) ||
          drug.spec.toLowerCase().includes(kw),
      )
    },
    total() {
      return this.drugList.length
    },
    totalPages() {
      return Math.ceil(this.total / this.pageSize)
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
      const idx = this.selectedDrugs.findIndex((d) => d.id === drug.id)
      if (idx === -1) {
        this.selectedDrugs.push(drug)
        this.$message.success(`已添加 ${drug.name}`)
      } else {
        this.$message.warning(`${drug.name} 已添加`)
      }
    },
    handleDone() {
      this.$emit('confirm', this.selectedDrugs)
      this.visible = false
    },
    handleClose() {
      this.selectedDrugs = []
    },
  },
}
</script>

<style lang="scss" scoped>
// 原生模态框
.native-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}

.native-modal {
  display: flex;
  flex-direction: column;
  max-height: 80vh;
  background: #fff;
  border-radius: 8PX;
  box-shadow: 0 4PX 24PX rgba(0, 0, 0, 0.15);
  overflow: hidden;
}

.native-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16PX 20PX;
  flex-shrink: 0;
}

.native-modal-title {
  font-size: 16PX;
  font-weight: 600;
  color: #333;
}

.native-modal-close {
  width: 28PX;
  height: 28PX;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18PX;
  color: #999;
  background: none;
  border: none;
  cursor: pointer;
  border-radius: 4PX;
  transition: all 0.2s;

  &:hover {
    color: #333;
    background: #f5f5f5;
  }
}

.native-modal-body {
  flex: 1;
  overflow-y: auto;
  padding: 0 16PX 20PX;
}

.native-modal-footer {
  padding: 12PX 20PX;
  border-top: 1PX solid #e8e8e8;
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
}

// 搜索栏
.search-row {
  display: flex;
  gap: 8PX;
  margin-bottom: 16PX;

  .native-input {
    flex: 1;
    height: 32PX;
    padding: 0 12PX;
    font-size: 13PX;
    color: #333;
    border: 1PX solid #dcdfe6;
    border-radius: 4PX;
    outline: none;
    transition: border-color 0.2s;

    &::placeholder {
      color: #c0c4cc;
    }

    &:focus {
      border-color: #00b96b;
    }
  }

  .btn-search {
    height: 32PX;
    padding: 0 16PX;
    font-size: 13PX;
    color: #fff;
    background: #00b96b;
    border: 1PX solid #00b96b;
    border-radius: 4PX;
    cursor: pointer;
    outline: none;
    transition: all 0.2s;

    &:hover {
      background: #33c98a;
      border-color: #33c98a;
    }
  }
}

.main-content {
  display: flex;
  height: 460PX;
  border: 1PX solid #e8e8e8;
  border-radius: 4PX;
  overflow: hidden;
}

.category-sidebar {
  width: 130PX;
  border-right: 1PX solid #e8e8e8;
  overflow-y: auto;
  background: #fafafa;

  .cat-item {
    padding: 10PX 12PX;
    font-size: 13PX;
    color: #666;
    cursor: pointer;
    transition: all 0.2s;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    &:hover {
      color: #00b96b;
      background: #f0f9f4;
    }

    &.active {
      color: #00b96b;
      background: #e8f7f0;
      font-weight: 600;
      border-left: 3PX solid #00b96b;
    }
  }
}

.drug-list {
  flex: 1;
  overflow-y: auto;
  padding: 12PX 16PX;
  background: #fff;
}

.drug-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 12PX 0;
  border-bottom: 1PX solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }
}

.drug-left {
  display: flex;
  gap: 10PX;
  flex: 1;
  min-width: 0;
}

.drug-img-wrap {
  width: 60PX;
  height: 60PX;
  flex-shrink: 0;
  border: 1PX solid #e8e8e8;
  border-radius: 4PX;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;

  .drug-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .drug-img-placeholder {
    width: 100%;
    height: 100%;
    background: #f5f5f5;
  }
}

.drug-info {
  flex: 1;
  min-width: 0;
}

.drug-name-row {
  display: flex;
  align-items: center;
  gap: 6PX;
  margin-bottom: 4PX;

  .tag-rx {
    display: inline-block;
    padding: 1PX 4PX;
    font-size: 11PX;
    color: #f5222d;
    border: 1PX solid #ffa39e;
    border-radius: 2PX;
    line-height: 1.3;
    flex-shrink: 0;
  }

  .drug-name {
    font-size: 14PX;
    font-weight: 600;
    color: #333;
  }
}

.drug-spec {
  font-size: 12PX;
  color: #999;
  margin-bottom: 2PX;
}

.drug-expiry {
  font-size: 12PX;
  color: #999;
  margin-bottom: 2PX;
}

.drug-manufacturer {
  font-size: 12PX;
  color: #999;
  margin-bottom: 4PX;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.drug-price {
  font-size: 12PX;

  .price-label {
    color: #999;
  }

  .price-value {
    color: #f5222d;
    font-weight: 600;
  }
}

.drug-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6PX;
  flex-shrink: 0;
  margin-left: 16PX;
}

.drug-link {
  font-size: 12PX;
  color: #999;
  cursor: pointer;

  &:hover {
    color: #00b96b;
  }
}

.add-btn-wrap {
  .add-btn {
    width: 28PX;
    height: 28PX;
    border-radius: 50%;
    background: #00b96b;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 18PX;
    line-height: 1;
    transition: all 0.2s;

    &:hover {
      background: #33c98a;
    }
  }
}

.drug-stock {
  font-size: 12PX;
  color: #999;
}

.pagination-row {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 4PX;
  margin-top: 12PX;
  padding-top: 8PX;
  border-top: 1PX solid #f0f0f0;

  .page-nav-btn {
    min-width: 28PX;
    height: 28PX;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12PX;
    color: #666;
    background: #f4f4f5;
    border: 1PX solid #dcdfe6;
    border-radius: 4PX;
    cursor: pointer;
    outline: none;
    transition: all 0.2s;

    &:hover:not(:disabled) {
      color: #00b96b;
      border-color: #00b96b;
    }

    &:disabled {
      color: #c0c4cc;
      cursor: not-allowed;
      background: #fafafa;
    }
  }

  .page-num-btn {
    min-width: 28PX;
    height: 28PX;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12PX;
    color: #666;
    background: #f4f4f5;
    border: 1PX solid #dcdfe6;
    border-radius: 4PX;
    cursor: pointer;
    outline: none;
    transition: all 0.2s;

    &:hover {
      color: #00b96b;
      border-color: #00b96b;
    }

    &.active {
      color: #fff;
      background: #00b96b;
      border-color: #00b96b;
    }
  }

  .page-jump-label {
    margin-left: 4PX;
    font-size: 12PX;
    color: #666;
  }

  .page-jump-input {
    width: 40PX;
    height: 28PX;
    padding: 0 6PX;
    font-size: 12PX;
    color: #333;
    text-align: center;
    border: 1PX solid #dcdfe6;
    border-radius: 4PX;
    outline: none;

    &:focus {
      border-color: #00b96b;
    }
  }
}

.btn-done {
  height: 36PX;
  padding: 0 24PX;
  font-size: 14PX;
  color: #fff;
  background: #00b96b;
  border: 1PX solid #00b96b;
  border-radius: 20PX;
  cursor: pointer;
  outline: none;
  transition: all 0.2s;

  &:hover {
    background: #33c98a;
    border-color: #33c98a;
  }
}
</style>
