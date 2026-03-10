import React, { useState, useMemo, useCallback } from 'react';
import ResumeCharts from './components/Charts/ResumeCharts';
import ResumeDetailModal from './components/ResumeDetailModal';
import { useVirtualList } from './hooks/useVirtualList';
import './App.css';

// 生成模拟数据
const generateMockData = (count = 100000) => {
  const educations = ['本科', '硕士', '大专', '高中', '博士'];
  const experiences = ['1年以下', '1-3年', '3-5年', '5年以上'];
  const skills = ['JavaScript', 'React', 'Vue', 'Java', 'Python', 'SQL', '前端', '后端', '大数据', '可视化', '运维', '测试'];
  const salaries = ['8K-12K', '12K-18K', '18K-25K', '25K-30K', '30K+'];

  return Array.from({ length: count }, (_, i) => {
    const name = `用户${i + 1}`;
    const education = educations[Math.floor(Math.random() * educations.length)];
    const experience = experiences[Math.floor(Math.random() * experiences.length)];
    const skillList = [skills[Math.floor(Math.random() * skills.length)], skills[Math.floor(Math.random() * skills.length)]];
    const salary = salaries[Math.floor(Math.random() * salaries.length)];
    const age = 22 + Math.floor(Math.random() * 15);

    return {
      id: i,
      name,
      age,
      education,
      experience,
      skills: skillList,
      salary,
      skillScores: {
        JavaScript: Math.floor(Math.random() * 100),
        React: Math.floor(Math.random() * 100),
        Vue: Math.floor(Math.random() * 100),
        Java: Math.floor(Math.random() * 100),
        Python: Math.floor(Math.random() * 100),
        SQL: Math.floor(Math.random() * 100),
      },
    };
  });
};

function App() {
  // 原始数据（仅初始化一次）
  const [rawData] = useState(() => generateMockData(100000));
  // 筛选条件
  const [filterParams, setFilterParams] = useState({
    education: 'all',
    experience: 'all',
  });
  // 选中的简历（用于弹窗）
  const [selectedResume, setSelectedResume] = useState(null);
  // 弹窗显隐
  const [modalVisible, setModalVisible] = useState(false);

  // 筛选后的数据（使用useMemo缓存，避免重复计算）
  const filteredData = useMemo(() => {
    return rawData.filter(item => {
      const matchEducation = filterParams.education === 'all' || item.education === filterParams.education;
      const matchExperience = filterParams.experience === 'all' || item.experience === filterParams.experience;
      return matchEducation && matchExperience;
    });
  }, [rawData, filterParams]);

  // 虚拟列表配置
  const ITEM_HEIGHT = 68;
  const CONTAINER_HEIGHT = 400;
  const {
    containerRef,
    visibleData,
    offsetTop,
    totalHeight,
    handleScroll,
  } = useVirtualList({
    data: filteredData,
    itemHeight: ITEM_HEIGHT,
    containerHeight: CONTAINER_HEIGHT,
    bufferCount: 10,
  });

  // 处理筛选条件变更
  const handleFilterChange = useCallback((e) => {
    const { name, value } = e.target;
    setFilterParams(prev => ({ ...prev, [name]: value }));
  }, []);

  // 处理筛选按钮点击
  const handleFilterSubmit = useCallback(() => {
    // 筛选逻辑已通过useMemo实现，仅触发重渲染
  }, []);

  // 打开简历详情弹窗
  const openResumeDetail = useCallback((resume) => {
    setSelectedResume(resume);
    setModalVisible(true);
  }, []);

  // 关闭弹窗
  const closeModal = useCallback(() => {
    setModalVisible(false);
    setSelectedResume(null);
  }, []);

  return (
    <div className="app-container">
      {/* 头部 */}
      <header className="header">
        <div>
          <h1 className="header-title">企业人才数据可视化分析平台</h1>
          <p className="header-desc">基于10万+简历数据的多维度分析 · 5年开发经验作品集（React JS版）</p>
        </div>
        <div className="header-stats">
          <div className="stat-item">
            <div className="stat-value">{rawData.length.toLocaleString()}</div>
            <div className="stat-label">总简历数</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">28.6%</div>
            <div className="stat-label">本科及以上占比</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">5.2年</div>
            <div className="stat-label">平均工作年限</div>
          </div>
        </div>
      </header>

      {/* 筛选栏 */}
      <div className="filter-bar">
        <label className="filter-label">学历筛选：</label>
        <select
          className="filter-select"
          name="education"
          value={filterParams.education}
          onChange={handleFilterChange}
        >
          <option value="all">全部学历</option>
          <option value="本科">本科</option>
          <option value="硕士">硕士</option>
          <option value="大专">大专</option>
        </select>

        <label className="filter-label">工作年限：</label>
        <select
          className="filter-select"
          name="experience"
          value={filterParams.experience}
          onChange={handleFilterChange}
        >
          <option value="all">全部年限</option>
          <option value="1-3年">1-3年</option>
          <option value="3-5年">3-5年</option>
          <option value="5年以上">5年以上</option>
        </select>

        <button className="filter-btn" onClick={handleFilterSubmit}>筛选数据</button>
      </div>

      {/* 图表区域 */}
      <ResumeCharts data={filteredData} />

      {/* 虚拟列表区域 */}
      <div className="virtual-list-section">
        <div className="list-header">
          <h2 className="list-title">简历列表（虚拟列表 · {filteredData.length.toLocaleString()} 条数据）</h2>
        </div>
        <div
          ref={containerRef}
          className="virtual-list"
          style={{ height: `${CONTAINER_HEIGHT}px` }}
          onScroll={handleScroll}
        >
          {/* 占位容器（撑起滚动条高度） */}
          <div className="list-placeholder" style={{ height: `${totalHeight}px` }}></div>
          {/* 可视区域内容 */}
          <div
            className="list-content"
            style={{
              transform: `translateY(${offsetTop}px)`,
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
            }}
          >
            {visibleData.map(item => (
              <div
                key={item.id}
                className="resume-item"
                onClick={() => openResumeDetail(item)}
              >
                <div className="resume-basic">
                  <div className="resume-avatar">{item.name.charAt(2)}</div>
                  <div className="resume-info">
                    <div className="resume-name">{item.name}</div>
                    <div className="resume-tag">{item.education} | {item.experience} | {item.salary}</div>
                  </div>
                </div>
                <div className="resume-skill">{item.skills.join(' / ')}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 简历详情弹窗 */}
      <ResumeDetailModal
        visible={modalVisible}
        resume={selectedResume}
        onClose={closeModal}
      />
    </div>
  );
}

export default App;