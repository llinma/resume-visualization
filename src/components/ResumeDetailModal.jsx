import React, { useRef } from 'react';
import ReactECharts from 'echarts-for-react';

const ResumeDetailModal = ({ visible, resume, onClose }) => {
  const radarChartRef = useRef(null);

  if (!visible || !resume) return null;

  // 技能雷达图配置
  const getRadarOption = () => ({
    tooltip: { trigger: 'item' },
    radar: {
      indicator: [
        { name: 'JavaScript', max: 100 },
        { name: 'React', max: 100 },
        { name: 'Vue', max: 100 },
        { name: 'Java', max: 100 },
        { name: 'Python', max: 100 },
        { name: 'SQL', max: 100 },
      ],
    },
    series: [{
      type: 'radar',
      data: [{
        value: [
          resume.skillScores.JavaScript,
          resume.skillScores.React,
          resume.skillScores.Vue,
          resume.skillScores.Java,
          resume.skillScores.Python,
          resume.skillScores.SQL
        ],
        name: '技能评分',
      }],
    }],
  });

  return (
    <div className="modal-mask" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">简历详情</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <div className="radar-chart">
            <ReactECharts ref={radarChartRef} option={getRadarOption()} style={{ height: '200px' }} />
          </div>
          <div className="resume-detail">
            <div className="detail-item">
              <span className="detail-label">姓名</span>
              <span className="detail-value">{resume.name}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">年龄</span>
              <span className="detail-value">{resume.age}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">学历</span>
              <span className="detail-value">{resume.education}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">工作年限</span>
              <span className="detail-value">{resume.experience}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">期望薪资</span>
              <span className="detail-value">{resume.salary}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ResumeDetailModal);