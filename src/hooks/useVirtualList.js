import { useState, useEffect, useCallback, useRef } from 'react';

export function useVirtualList({
  data,
  itemHeight,
  containerHeight,
  bufferCount = 10,
}) {
  // 可视区域DOM引用
  const containerRef = useRef(null);
  // 滚动偏移量
  const [scrollTop, setScrollTop] = useState(0);
  // 可视区域数据
  const [visibleData, setVisibleData] = useState([]);
  // 内容偏移量
  const [offsetTop, setOffsetTop] = useState(0);

  // 计算可视区域数据
  const calculateVisibleData = useCallback(() => {
    if (!containerRef.current || data.length === 0) return;

    const visibleCount = Math.ceil(containerHeight / itemHeight);
    // 起始索引（减去缓冲数）
    const startIndex = Math.floor(scrollTop / itemHeight) - bufferCount;
    const safeStartIndex = Math.max(0, startIndex);
    // 结束索引（加上缓冲数）
    const endIndex = safeStartIndex + visibleCount + 2 * bufferCount;
    const safeEndIndex = Math.min(data.length - 1, endIndex);

    // 更新可视区域数据和偏移量
    setVisibleData(data.slice(safeStartIndex, safeEndIndex + 1));
    setOffsetTop(safeStartIndex * itemHeight);
  }, [data, scrollTop, itemHeight, containerHeight, bufferCount]);

  // 滚动事件处理
  const handleScroll = useCallback((e) => {
    const target = e.target;
    setScrollTop(target.scrollTop);
  }, []);

  // 初始化/数据变化时重新计算
  useEffect(() => {
    calculateVisibleData();
  }, [calculateVisibleData, data.length]);

  // 总高度
  const totalHeight = data.length * itemHeight;

  return {
    containerRef,
    visibleData,
    offsetTop,
    totalHeight,
    handleScroll,
  };
}