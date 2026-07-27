<template>
  <div class="plan-review-page">
    <!-- 左侧侧边栏 -->
    <div class="sidebar">
      <div class="sidebar-logo">
        <img src="./logo.png" class="logo-icon" />
      </div>
      <div class="sidebar-menu">
        <div class="menu-item active">
          <span class="menu-label">诊疗方案审核</span>
        </div>
      </div>
    </div>

    <div class="main-content">
    <!-- 顶部标签切换 -->
    <div class="page-tabs">
      <div
        v-for="tab in tabList"
        :key="tab.value"
        :class="['tab-item', activeTab === tab.value ? 'active' : '']"
        @click="activeTab = tab.value"
      >
        {{ tab.label }}
        <span v-if="tab.value === 'pending'" class="tab-badge" :class="{ active: activeTab === tab.value }">{{ pendingData.length }}</span>
      </div>
    </div>

    <div class="page-content">
      <!-- 标题 -->
      <div class="page-title-row">
      <span class="page-title">审核列表页</span>
    </div>

    <!-- 统计卡片 -->
    <div class="stat-cards">
      <div class="stat-card">
        <div class="stat-num orange">3</div>
        <div class="stat-label">待审核</div>
      </div>
      <div class="stat-card">
        <div class="stat-num red">0</div>
        <div class="stat-label">即将超时(>5分钟)</div>
      </div>
      <div class="stat-card">
        <div class="stat-num green">26</div>
        <div class="stat-label">今日已审核</div>
      </div>
    </div>

    <!-- 搜索区域 -->
    <div class="search-bar">
      <div class="search-item">
        <span class="search-label">患者姓名</span>
        <input v-model="searchForm.patientName" placeholder="请输入" class="native-input" />
      </div>
      <div class="search-item">
        <span class="search-label">申请编号</span>
        <input v-model="searchForm.applyNo" placeholder="请输入" class="native-input" />
      </div>
      <div class="search-item">
        <span class="search-label">科室</span>
        <select v-model="searchForm.department" class="native-select">
          <option value="">全部</option>
          <option value="妇科">妇科</option>
          <option value="心内科">心内科</option>
          <option value="胸外科">胸外科</option>
        </select>
      </div>
      <div class="search-item">
        <span class="search-label">是否超时</span>
        <select v-model="searchForm.isTimeout" class="native-select">
          <option value="">全部</option>
          <option value="1">是</option>
          <option value="0">否</option>
        </select>
      </div>
      <div class="search-btns">
        <button class="btn-search" @click="handleSearch">搜索</button>
        <button class="btn-reset" @click="handleReset">重置</button>
      </div>
    </div>

    <!-- 数据表格 -->
    <div class="table-wrap">
      <div v-if="pagedTableData.length === 0" class="table-empty">暂无数据</div>
      <table v-else class="native-table">
        <thead>
          <tr>
            <th class="col-apply-no">申请编号</th>
            <th>科室</th>
            <th>患者信息</th>
            <th>初步诊断</th>
            <th>状态</th>
            <th>提交时间</th>
            <th>等待时长</th>
            <th>审核时间</th>
            <th>审核人</th>
            <th class="col-action">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in pagedTableData" :key="row.applyNo">
            <td class="col-apply-no" :title="row.applyNo">{{ row.applyNo }}</td>
            <td :title="row.department">{{ row.department }}</td>
            <td>
              <div class="patient-info">
                <div class="patient-name">{{ row.patientName }}</div>
                <div class="patient-meta">
                  {{ row.gender }} {{ row.age }}岁 手机号: {{ row.phone }}
                </div>
              </div>
            </td>
            <td :title="row.diagnosis"><span class="diagnosis-text">{{ row.diagnosis }}</span></td>
            <td>
              <span :class="['status-tag', row.status === 0 ? 'status-pending' : 'status-done']">{{ row.statusText }}</span>
            </td>
            <td>{{ row.submitTime }}</td>
            <td>{{ row.waitTime }}</td>
            <td>{{ row.auditTime || '--' }}</td>
            <td>{{ row.auditor || '--' }}</td>
            <td class="col-action">
              <button class="btn-audit" @click="openDetail(row)">审核</button>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- 分页 -->
      <div class="pagination-wrap">
        <span class="total-text">共{{ filteredTableData.length }}条</span>
        <div class="page-btns">
          <button
            v-for="p in totalPages"
            :key="p"
            :class="['page-btn', page === p ? 'active' : '']"
            @click="handlePageChange(p)"
          >
            {{ p }}
          </button>
        </div>
      </div>
    </div>
    </div>

    <!-- 方案审核详情弹框 -->
    <PlanReviewDetail
      v-model="showDetail"
      :data="currentItem"
      @cancel="handleCancel"
      @approve="handleApprove"
    />

    <!-- 添加药品弹窗 -->
    <!-- <AddMedication v-model="showAddMed"  /> -->
    </div>
  </div>
</template>

<script>
import PlanReviewDetail from './detail.vue'
import AddMedication from './addMedication.vue'

export default {
  name: 'PlanReview',
  components: { PlanReviewDetail, AddMedication },
  data() {
    return {
      activeTab: 'pending',
      tabList: [
        { label: '待审核', value: 'pending' },
        { label: '已审核', value: 'audited' },
        { label: '全部记录', value: 'all' },
      ],
      searchForm: {
        patientName: '',
        applyNo: '',
        department: '',
        isTimeout: '',
      },
      showDetail: false,
      currentItem: {},
      pendingData: [
        {
          applyNo: 'SH202607230000024',
          department: '妇科',
          patientName: '宋文华',
          gender: '女',
          age: 39,
          phone: '158****0001',
          diagnosis: '考虑轻度原发性痛经，经期阵发性下腹痛1~2天可忍受，B超未见异常',
          status: 0,
          statusText: '待审核',
          submitTime: '2026-07-28 08:35',
          waitTime: '1分钟',
          auditTime: '',
          auditor: '',
        },
        {
          applyNo: 'SH202607230000027',
          department: '心内科',
          patientName: '宋文华',
          gender: '女',
          age: 39,
          phone: '158****0001',
          diagnosis: '考虑冠心病稳定型心绞痛，胸骨后阵发性闷痛，活动时诱发，休息后缓解，持续5~10分钟，伴心慌',
          status: 0,
          statusText: '待审核',
          submitTime: '2026-07-28 10:12',
          waitTime: '3分钟',
          auditTime: '',
          auditor: '',
        },
        {
          applyNo: 'SH202607240000043',
          department: '胸外科',
          patientName: '宋文华',
          gender: '女',
          age: 39,
          phone: '158****0001',
          diagnosis: '考虑功能性胸闷(近期压力大、睡眠不足，无器质性肺部或心脏病变证据)',
          status: 0,
          statusText: '待审核',
          submitTime: '2026-07-28 11:00',
          waitTime: '2分钟',
          auditTime: '',
          auditor: '',
        },
      ],
      auditedData: [],
      filteredTableData: [],
      page: 1,
      pageSize: 10,
    }
  },
  computed: {
    allData() {
      return [...this.pendingData, ...this.auditedData]
    },
    currentSourceData() {
      if (this.activeTab === 'pending') return this.pendingData
      if (this.activeTab === 'audited') return this.auditedData
      return this.allData
    },
    totalPages() {
      return Math.ceil(this.filteredTableData.length / this.pageSize) || 1
    },
    pagedTableData() {
      const start = (this.page - 1) * this.pageSize
      const end = start + this.pageSize
      return this.filteredTableData.slice(start, end)
    },
  },
  watch: {
    activeTab: {
      handler() {
        this.handleReset()
      },
    },
  },
  created() {
    this.auditedData = this.generateAuditedData()
    this.filteredTableData = [...this.pendingData]
  },
  methods: {
    generateAuditedData() {
      const departments = ['妇科', '心内科', '胸外科', '神经内科', '消化内科', '骨科', '泌尿外科', '内分泌科', '呼吸内科', '皮肤科']
      const patients = [
        { name: '张建国', gender: '男', phone: '139****5678' },
        { name: '李秀芬', gender: '女', phone: '138****9012' },
        { name: '王明强', gender: '男', phone: '137****3456' },
        { name: '赵丽华', gender: '女', phone: '136****7890' },
        { name: '陈志远', gender: '男', phone: '135****2345' },
        { name: '刘美玲', gender: '女', phone: '134****6789' },
        { name: '周国栋', gender: '男', phone: '133****0123' },
        { name: '吴晓燕', gender: '女', phone: '132****4567' },
        { name: '郑伟杰', gender: '男', phone: '131****8901' },
        { name: '钱雪梅', gender: '女', phone: '130****2345' },
        { name: '孙志强', gender: '男', phone: '159****6789' },
        { name: '杨丽娟', gender: '女', phone: '158****0123' },
        { name: '黄建平', gender: '男', phone: '157****4567' },
        { name: '林秀兰', gender: '女', phone: '156****8901' },
        { name: '何文博', gender: '男', phone: '155****2345' },
        { name: '郭淑芬', gender: '女', phone: '153****6789' },
        { name: '马天宇', gender: '男', phone: '152****0123' },
        { name: '罗海燕', gender: '女', phone: '151****4567' },
        { name: '梁家辉', gender: '男', phone: '150****8901' },
        { name: '宋嘉欣', gender: '女', phone: '189****2345' },
        { name: '唐国强', gender: '男', phone: '188****6789' },
        { name: '韩雪晴', gender: '女', phone: '187****0123' },
        { name: '冯志豪', gender: '男', phone: '186****4567' },
        { name: '曹雅琴', gender: '女', phone: '185****8901' },
        { name: '邓建国', gender: '男', phone: '183****2345' },
        { name: '许慧敏', gender: '女', phone: '182****6789' },
      ]
      const diagnoses = [
        '高血压病2级，中危组，非药物治疗观察',
        '2型糖尿病，血糖控制欠佳，建议胰岛素治疗',
        '慢性胃炎伴糜烂，HP(+)',
        '腰椎间盘突出症(L4/L5)，保守治疗',
        '社区获得性肺炎，右下肺',
        '冠心病，不稳定型心绞痛，冠脉支架术后6个月',
        '慢性乙型肝炎，肝功能异常',
        '甲状腺功能减退症',
        '支气管哮喘急性发作，轻度持续',
        '骨质疏松症，腰椎压缩性骨折术后',
        '缺铁性贫血(中度)，月经量多',
        '急性上呼吸道感染',
        '前列腺增生，夜尿增多',
        '湿疹(亚急性)，双下肢',
        '颈椎病(神经根型)',
        '慢性肾病3期，肾性贫血',
        '类风湿关节炎，活动期',
        '高脂血症，混合型',
        '胃食管反流病',
        '睡眠障碍，慢性失眠',
        '过敏性鼻炎，季节性发作',
        '膝骨关节炎(双侧)，中度',
        '偏头痛，无先兆',
        '功能性消化不良',
        '良性位置性眩晕',
        '带状疱疹后神经痛',
      ]
      const auditors = ['李主任', '王医生', '张教授', '陈主任', '赵医生', '刘主任', '周教授', '吴医生']

      const data = []
      for (let i = 0; i < 26; i++) {
        const p = patients[i]
        const hour = 8 + Math.floor(i / 4)
        const minute = (i % 4) * 15
        const submitDate = `2026-07-${String(23 + Math.floor(i / 13)).padStart(2, '0')}`
        const submitTime = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
        const auditHour = hour + 1 + Math.floor(Math.random() * 3)
        const auditMin = Math.floor(Math.random() * 60)
        const auditTimeStr = `${submitDate} ${String(auditHour).padStart(2, '0')}:${String(auditMin).padStart(2, '0')}`
        const no = 100000000 + i * 3 + 28
        data.push({
          applyNo: `SH${no}`,
          department: departments[i % departments.length],
          patientName: p.name,
          gender: p.gender,
          age: 25 + Math.floor(Math.random() * 40),
          phone: p.phone,
          diagnosis: diagnoses[i],
          status: 1,
          statusText: '已审核',
          submitTime: `${submitDate} ${submitTime}`,
          waitTime: `${Math.floor(Math.random() * 10) + 1}分钟`,
          auditTime: auditTimeStr,
          auditor: auditors[i % auditors.length],
        })
      }
      return data
    },
    handleSearch() {
      const { patientName, applyNo, department, isTimeout } = this.searchForm
      this.filteredTableData = this.currentSourceData.filter((item) => {
        if (patientName && !item.patientName.includes(patientName)) {
          return false
        }
        if (applyNo && !item.applyNo.includes(applyNo)) {
          return false
        }
        if (department && item.department !== department) {
          return false
        }
        if (isTimeout !== '' && isTimeout !== undefined && isTimeout !== null) {
          // 根据实际业务字段判断
        }
        return true
      })
      this.page = 1
    },
    handleReset() {
      this.searchForm = {
        patientName: '',
        applyNo: '',
        department: '',
        isTimeout: '',
      }
      this.filteredTableData = [...this.currentSourceData]
      this.page = 1
    },
    handlePageChange(p) {
      this.page = p
    },
    openDetail(item) {
      this.currentItem = item
      this.showDetail = true
    },
    handleCancel() {
      console.log('暂不处理')
    },
    handleApprove(data) {
      console.log('审核通过，数据：', data)
    },
  },
}
</script>

<style lang="scss" scoped>
.plan-review-page {
  display: flex;
  min-height: 100vh;
  background: #f5f5f5;
}

.sidebar {
  width: 168PX;
  flex-shrink: 0;
  background: #001529;
  display: flex;
  flex-direction: column;

  .sidebar-logo {
    display: flex;
    align-items: center;
    gap: 8PX;
    padding: 20PX 16PX;

    .logo-icon {
      width: 132PX;
      border-radius: 8PX;
      object-fit: contain;
    }

    .logo-text {
      font-size: 16PX;
      font-weight: 600;
      color: #fff;
      letter-spacing: 1PX;
    }
  }

  .sidebar-menu {
    padding: 12PX 8PX;
    padding-right: 0;

    .menu-item {
      display: flex;
      align-items: center;
      gap: 10PX;
      padding: 10PX 12PX;
      border-radius: 6PX 0 0 6PX;
      cursor: pointer;
      transition: all 0.2s;

      .menu-icon {
        font-size: 14PX;
      }

      .menu-label {
        font-size: 13PX;
        color: rgba(255, 255, 255, 0.6);
        transition: color 0.2s;
      }

      &:hover {
        background: rgba(255, 255, 255, 0.04);

        .menu-label {
          color: rgba(255, 255, 255, 0.85);
        }
      }

      &.active {
        position: relative;
        background: #fff;

        .menu-label {
          color: #333;
          font-weight: 500;
        }

        /* 右侧小三角 */
        &::after {
          content: "";
          position: absolute;
          right: 0PX;
          top: 6px;
          -webkit-transform: translateY(-50%);
          transform: translateY(-50%);
          width: 0;
          height: 0;
          border-top: 8PX solid rgba(0, 0, 0, 0);
          border-bottom: 8PX solid rgba(0, 0, 0, 0);
          border-right: 38PX solid #fff;
          border-radius: 1px;
        }
         &::before {
          content: "";
          position: absolute;
          right: 0PX;
          top: 32px;
          -webkit-transform: translateY(-50%);
          transform: translateY(-50%);
          width: 0;
          height: 0;
          border-top: 10PX solid rgba(0, 0, 0, 0);
          border-bottom: 10PX solid rgba(0, 0, 0, 0);
          border-right: 38PX solid #fff;

        }
      }
    }
  }
}

.main-content {
  flex: 1;
  overflow-x: auto;
}

.page-content {
  padding: 20px;
}

.page-tabs {
  width: 100%;
  height: 56PX;
  display: flex;
  align-items: center;
  border-bottom: 1PX solid #e8e8e8;
  background: #fff;

  .tab-item {
    position: relative;
    padding: 10PX 16PX;
    font-size: 14PX;
    color: #666;
    cursor: pointer;
    transition: color 0.2s;
    display: flex;
    align-items: center;
    gap: 6PX;

    &:hover {
      color: #333;
    }

    &.active {
      color: #00b96b;
      font-weight: 600;

      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 24PX;
        height: 2PX;
        background: #00b96b;
        border-radius: 1PX;
      }
    }

    .tab-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 18PX;
      height: 18PX;
      font-size: 11PX;
      font-weight: 500;
      color: #999;
      background: #f0f0f0;
      border-radius: 14PX;
      line-height: 1;
      transition: all 0.2s;

      &.active {
        color: #fff;
        background: #00b96b;
      }
    }
  }
}

.page-title-row {
  margin-bottom: 16PX;

  .page-title {
    font-size: 16PX;
    font-weight: 600;
    color: #333;
    padding-left: 10PX;
    border-left: 3PX solid #00b96b;
    line-height: 1;
  }
}

.stat-cards {
  display: flex;
  gap: 16PX;
  margin-bottom: 16PX;

  .stat-card {
    flex: 1;
    background: #fff;
    border-radius: 6PX;
    padding: 16PX;
    text-align: center;
    box-shadow: 0 1PX 4PX rgba(0, 0, 0, 0.04);

    .stat-num {
      font-size: 28PX;
      font-weight: 700;
      line-height: 1.2;
      margin-bottom: 6PX;

      &.orange {
        color: #ff9800;
      }

      &.red {
        color: #f5222d;
      }

      &.green {
        color: #52c41a;
      }
    }

    .stat-label {
      font-size: 12PX;
      color: #999;
    }
  }
}

.search-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12PX 16PX;
  background: #fff;
  border-radius: 6PX;
  padding: 16PX;
  margin-bottom: 16PX;
  box-shadow: 0 1PX 4PX rgba(0, 0, 0, 0.04);

  .search-item {
    display: flex;
    align-items: center;
    gap: 8PX;

    .search-label {
      font-size: 13PX;
      color: #666;
      white-space: nowrap;
    }
  }

  .native-input {
    width: 160PX;
    height: 32PX;
    padding: 0 12PX;
    font-size: 13PX;
    color: #333;
    background: #fff;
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

  .native-select {
    width: 160PX;
    height: 32PX;
    padding: 0 8PX;
    font-size: 13PX;
    color: #333;
    background: #fff;
    border: 1PX solid #dcdfe6;
    border-radius: 4PX;
    outline: none;
    cursor: pointer;

    &:focus {
      border-color: #00b96b;
    }
  }

  .search-btns {
    margin-left: auto;
    display: flex;
    gap: 8PX;

    .btn-search {
      height: 32PX;
      padding: 0 16PX;
      font-size: 13PX;
      color: #fff;
      background: #00b96b;
      border: 1PX solid #00b96b;
      border-radius: 8PX;
      cursor: pointer;
      outline: none;
      transition: all 0.2s;

      &:hover {
        background: #33c98a;
        border-color: #33c98a;
      }
    }

    .btn-reset {
      height: 32PX;
      padding: 0 16PX;
      font-size: 13PX;
      color: #666;
      background: #fff;
      border: 1PX solid #d9d9d9;
      border-radius: 8PX;
      cursor: pointer;
      outline: none;
      transition: all 0.2s;

      &:hover {
        color: #00b96b;
        border-color: #00b96b;
      }
    }
  }
}

.table-wrap {
  background: #fff;
  border-radius: 6PX;
  min-height: 500px;
  box-shadow: 0 1PX 4PX rgba(0, 0, 0, 0.04);
  padding: 4PX;
}

.native-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;

  thead th {
    position: sticky;
    top: 0;
    background: #F4F4F8;
    color: #333333;
    font-weight: 500;
    font-size: 14PX;
    padding: 12PX 8PX;
    text-align: center;
    border: 1PX solid #ebeef5;
    white-space: nowrap;
  }

  tbody td {
    padding: 10PX 8PX;
    font-size: 13PX;
    color: #333;
    background: #fff;
    border: 1PX solid #ebeef5;
    text-align: center;
    vertical-align: middle;
  }

  .col-apply-no {
    width: 180PX;
  }

  tbody tr:hover td {
    background: #f5f7fa;
  }

  .patient-info {
    .patient-name {
      font-weight: 600;
      color: #333;
      margin-bottom: 2PX;
    }

    .patient-meta {
      font-size: 12PX;
      color: #999;
      line-height: 1.5;
    }
  }

  .diagnosis-text {
    color: #666;
    line-height: 1.5;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
  }

  .status-tag {
    display: inline-block;
    padding: 2PX 8PX;
    font-size: 12PX;
    border-radius: 4PX;

    &.status-pending {
      color: #ff9800;
      background: #fff7e6;
    }

    &.status-done {
      color: #52c41a;
      background: #f6ffed;
    }
  }

  .col-action {
    text-align: center;
  }

  .btn-audit {
    padding: 0;
    font-size: 13PX;
    color: #00b96b;
    background: none;
    border: none;
    cursor: pointer;
    outline: none;

    &:hover {
      color: #33c98a;
    }
  }
}

.table-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 300PX;
  font-size: 14PX;
  color: #999;
}

.pagination-wrap {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12PX;
  padding: 12PX 8PX;

  .total-text {
    font-size: 13PX;
    color: #999;
  }

  .page-btns {
    display: flex;
    gap: 6PX;

    .page-btn {
      min-width: 24PX;
      height: 24PX;
      padding: 0 6PX;
      font-size: 12PX;
      color: #666;
      background: #fff;
      border: 1PX solid #d9d9d9;
      border-radius: 4PX;
      cursor: pointer;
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
  }
}

</style>


