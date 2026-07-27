<template>
  <el-dialog
    :visible.sync="visible"
    title="添加药品"
    width="900px"
    :close-on-click-modal="false"
    custom-class="add-medication-dialog"
    @close="handleClose"
  >
    <div class="medication-modal-body">
      <!-- 搜索栏 -->
      <div class="search-row">
        <el-input
          v-model="searchKeyword"
          placeholder="请输入药品名称或关键字搜索"
          size="small"
          clearable
          class="search-input"
        />
        <el-button type="primary" size="small" class="btn-search" @click="handleSearch">搜索</el-button>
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
                <div class="add-btn" @click="addDrug(drug)">
                  <i class="el-icon-plus" />
                </div>
              </div>
              <div class="drug-stock">剩余{{ drug.stock }}</div>
            </div>
          </div>

          <!-- 分页 -->
          <div class="pagination-row">
            <el-pagination
              :current-page="page"
              :page-size="pageSize"
              :total="total"
              layout="prev, pager, next, jumper"
              small
              @current-change="handlePageChange"
            />
          </div>
        </div>
      </div>
    </div>

    <div slot="footer" class="dialog-footer">
      <el-button type="primary" class="btn-done" @click="handleDone">完成</el-button>
    </div>
  </el-dialog>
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
      total: 2,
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
      drugList: [
        {
          id: 1,
          name: '硝苯地平缓释片(I)',
          spec: '10MG*30片',
          expiryDate: '2021-04-30',
          manufacturer: '亚宝药业集团股份有限公司委托北京亚宝生物药业有限公司',
          price: '2',
          stock: '580',
          img: '',
        },
        {
          id: 2,
          name: '胰激肽原酶肠溶片(怡开)',
          spec: '12片*2板/板',
          expiryDate: '2021-05-17',
          manufacturer: '常州千红生化制药股份有限公司',
          price: '6.3',
          stock: '306',
          img: '',
        },
      ],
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
  },
  methods: {
    handleSearch() {
      console.log('搜索关键词:', this.searchKeyword)
    },
    handlePageChange(val) {
      this.page = val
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
.add-medication-dialog {
  ::v-deep .el-dialog__header {
    border-bottom: 1PX solid #e8e8e8;
    padding: 16PX 20PX;

    .el-dialog__title {
      font-size: 16PX;
      font-weight: 600;
      color: #333;
    }
  }

  ::v-deep .el-dialog__body {
    padding: 0;
  }

  ::v-deep .el-dialog__footer {
    border-top: 1PX solid #e8e8e8;
    padding: 12PX 20PX;
  }
}

.medication-modal-body {
  padding: 0 16PX 20PX;
}

.search-row {
  display: flex;
  gap: 8PX;
  margin-bottom: 16PX;

  .search-input {
    flex: 1;

    ::v-deep .el-input__inner {
      border-radius: 4PX;
    }
  }

  .btn-search {
    background: #00b96b;
    border-color: #00b96b;
    border-radius: 4PX;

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
    font-size: 14PX;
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
  margin-top: 12PX;
  padding-top: 8PX;
  border-top: 1PX solid #f0f0f0;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;

  .btn-done {
    background: #00b96b;
    border-color: #00b96b;
    border-radius: 20.3px;

    &:hover {
      background: #33c98a;
      border-color: #33c98a;
    }
  }
}
</style>
