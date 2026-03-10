import React, { useEffect, useRef } from 'react';
import ReactECharts from 'echarts-for-react';
import 'echarts-wordcloud'

const ResumeCharts = ({ data }) => {
  // 缓存图表实例，避免重复初始化
  const educationChartRef = useRef(null);
  const experienceChartRef = useRef(null);
  const skillWordCloudRef = useRef(null);
  const salaryChartRef = useRef(null);

  // 学历分布饼图配置
  const getEducationChartOption = () => {
    const educationData = {};
    data.forEach(item => {
      educationData[item.education] = (educationData[item.education] || 0) + 1;
    });

    return {
      tooltip: { trigger: 'item' },
      legend: { orient: 'vertical', right: 10, top: 'center' },
      series: [{
        name: '学历分布',
        type: 'pie',
        radius: ['40%', '70%'],
        data: Object.keys(educationData).map(key => ({ name: key, value: educationData[key] })),
        label: { formatter: '{b}: {c} ({d}%)' },
      }],
    };
  };

  // 工作年限柱状图配置
  const getExperienceChartOption = () => {
    const experienceData = {};
    data.forEach(item => {
      experienceData[item.experience] = (experienceData[item.experience] || 0) + 1;
    });

    return {
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: Object.keys(experienceData) },
      yAxis: { type: 'value' },
      series: [{
        name: '简历数',
        type: 'bar',
        data: Object.values(experienceData),
        itemStyle: { color: '#2563eb' },
      }],
    };
  };

  // 技能词云配置
  const getSkillWordCloudOption = () => {
    const skillData = {};
    data.forEach(item => {
      item.skills.forEach(skill => {
        skillData[skill] = (skillData[skill] || 0) + 1;
      });
    });

    return {
      series: [{
        type: 'wordCloud',
        gridSize: 2,
        sizeRange: [12, 40],
        rotationRange: [-90, 90],
        shape: 'circle',
        width: '100%',
        height: '100%',
        textStyle: {
          color: () => `rgb(${Math.round(Math.random() * 160)}, ${Math.round(Math.random() * 160)}, ${Math.round(Math.random() * 160)})`,
          emphasis: { shadowBlur: 10, shadowColor: '#333' },
        },
        data: Object.keys(skillData).map(key => ({ name: key, value: skillData[key] })),
      }],
    };
  };

  // 薪资分布折线图配置
  const getSalaryChartOption = () => {
    const salaryData = {};
    data.forEach(item => {
      salaryData[item.salary] = (salaryData[item.salary] || 0) + 1;
    });

    return {
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: Object.keys(salaryData) },
      yAxis: { type: 'value' },
      series: [{
        name: '薪资期望',
        type: 'line',
        smooth: true,
        data: Object.values(salaryData),
        itemStyle: { color: '#dc2626' },
        areaStyle: { color: 'rgba(220, 38, 38, 0.1)' },
      }],
    };
  };

  // 窗口resize时重绘图表
  useEffect(() => {
    const handleResize = () => {
      educationChartRef.current?.getEchartsInstance().resize();
      experienceChartRef.current?.getEchartsInstance().resize();
      skillWordCloudRef.current?.getEchartsInstance().resize();
      salaryChartRef.current?.getEchartsInstance().resize();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="chart-grid">
      <div className="chart-card">
        <h3 className="chart-title">简历学历分布</h3>
        <ReactECharts
          ref={educationChartRef}
          option={getEducationChartOption()}
          style={{ height: 'calc(100% - 40px)' }}
        />
      </div>
      <div className="chart-card">
        <h3 className="chart-title">工作年限分布</h3>
        <ReactECharts
          ref={experienceChartRef}
          option={getExperienceChartOption()}
          style={{ height: 'calc(100% - 40px)' }}
        />
      </div>
      <div className="chart-card">
        <h3 className="chart-title">核心技能词云</h3>
        <ReactECharts
          ref={skillWordCloudRef}
          option={getSkillWordCloudOption()}
          style={{ height: 'calc(100% - 40px)' }}
        />
      </div>
      <div className="chart-card">
        <h3 className="chart-title">薪资期望分布</h3>
        <ReactECharts
          ref={salaryChartRef}
          option={getSalaryChartOption()}
          style={{ height: 'calc(100% - 40px)' }}
        />
      </div>
    </div>
  );
};

// 缓存组件，避免不必要的重渲染
export default React.memo(ResumeCharts);