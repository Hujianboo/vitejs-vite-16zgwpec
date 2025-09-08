import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface Node extends d3.SimulationNodeDatum {
  id: string;
  label: string;
  size: number;
  color: string;
  type: string;
}

interface Link extends d3.SimulationLinkDatum<Node> {
  source: string | Node;
  target: string | Node;
  type: string;
  color: string;
  size: number;
}

const NetworkGraph: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;
    //整体尺寸的大小定义
    const svg = d3.select(svgRef.current);
    const container = svgRef.current.parentElement;
    const width = container?.clientWidth || 1200;
    const height = container?.clientHeight || 800;

    svg.attr('width', width).attr('height', height);
    svg.selectAll('*').remove(); // 清除之前的内容

    // 添加背景
    svg.append('rect')
      .attr('width', width)
      .attr('height', height)
      .attr('fill', '#f8f9fa');

    // 创建渐变定义
    const defs = svg.append('defs');
    
    // 移除阴影滤镜相关代码

    // 模拟图片中的数据结构
    const nodes: Node[] = [
      // 中心大节点（蓝色）
      { id: 'center1', label: 'Azad', size: 80, color: '#4A90E2', type: 'center' },
      { id: 'center2', label: 'Larson', size: 80, color: '#4A90E2', type: 'center' },
      
      // 中等节点
      { id: 'mid1', label: 'Rhylan', size: 60, color: '#50C878', type: 'medium' },
      { id: 'mid2', label: 'Emyah', size: 60, color: '#4A90E2', type: 'medium' },
      { id: 'mid3', label: 'Kayden', size: 60, color: '#50C878', type: 'medium' },
      { id: 'mid4', label: 'Jovanna', size: 60, color: '#50C878', type: 'medium' },
      { id: 'mid5', label: 'Sheyenne', size: 60, color: '#9B59B6', type: 'medium' },
      { id: 'mid6', label: 'Baelyn', size: 60, color: '#4A90E2', type: 'medium' },
      { id: 'mid7', label: 'Garret', size: 60, color: '#4A90E2', type: 'medium' },
      
      // 小节点
      { id: 'small1', label: 'Tristan', size: 40, color: '#4A90E2', type: 'small' },
      { id: 'small2', label: 'Jaxson', size: 40, color: '#9B59B6', type: 'small' },
      { id: 'small3', label: 'Khya', size: 40, color: '#9B59B6', type: 'small' },
      { id: 'small4', label: 'Melissa', size: 40, color: '#50C878', type: 'small' },
      { id: 'small5', label: 'Kimberly', size: 40, color: '#9B59B6', type: 'small' },
      { id: 'small6', label: 'Hilary', size: 40, color: '#9B59B6', type: 'small' },
      { id: 'small7', label: 'Acer', size: 40, color: '#50C878', type: 'small' },
      { id: 'small8', label: 'Brenna', size: 40, color: '#50C878', type: 'small' },
      { id: 'small9', label: 'Shaniah', size: 40, color: '#9B59B6', type: 'small' },
      { id: 'small10', label: 'Krysten', size: 40, color: '#9B59B6', type: 'small' },
      { id: 'small11', label: 'Reese', size: 40, color: '#50C878', type: 'small' },
      { id: 'small12', label: 'Jamar', size: 40, color: '#50C878', type: 'small' },
      { id: 'small13', label: 'Jamari', size: 40, color: '#4A90E2', type: 'small' },
      { id: 'small14', label: 'Chloe', size: 40, color: '#9B59B6', type: 'small' },
      { id: 'small15', label: 'Angelika', size: 40, color: '#9B59B6', type: 'small' },
      
      // 占位节点（虚线圆圈）
      { id: 'placeholder1', label: '+', size: 35, color: '#CCCCCC', type: 'placeholder' },
      { id: 'placeholder2', label: '+', size: 35, color: '#CCCCCC', type: 'placeholder' },
      { id: 'placeholder3', label: '+', size: 35, color: '#CCCCCC', type: 'placeholder' },
      { id: 'placeholder4', label: '+', size: 35, color: '#CCCCCC', type: 'placeholder' },
      { id: 'placeholder5', label: '+', size: 35, color: '#CCCCCC', type: 'placeholder' },
      { id: 'placeholder6', label: '-', size: 60, color: '#CCCCCC', type: 'placeholder' },
      { id: 'placeholder7', label: '-', size: 60, color: '#CCCCCC', type: 'placeholder' },
    ];

    const links: Link[] = [
      // 主要连接线（橙色线）- 减小粗细
      { source: 'center1', target: 'center2', type: 'main', color: '#FF8C00', size: 3 },
      { source: 'center1', target: 'mid1', type: 'main', color: '#FF8C00', size: 2.5 },
      { source: 'center2', target: 'mid5', type: 'main', color: '#FF8C00', size: 2.5 },
      { source: 'mid5', target: 'mid4', type: 'main', color: '#FF8C00', size: 2 },
      { source: 'mid4', target: 'small11', type: 'main', color: '#FF8C00', size: 2 },
      { source: 'center2', target: 'small13', type: 'main', color: '#FF8C00', size: 2 },
      
      // 次要连接线（灰色细线）- 确保每个中等节点都有连接
      { source: 'mid1', target: 'small1', type: 'secondary', color: '#CCCCCC', size: 1.5 },
      { source: 'mid2', target: 'small2', type: 'secondary', color: '#CCCCCC', size: 1.5 },
      { source: 'mid3', target: 'small3', type: 'secondary', color: '#CCCCCC', size: 1.5 },
      { source: 'mid6', target: 'small4', type: 'secondary', color: '#CCCCCC', size: 1.5 },
      { source: 'mid7', target: 'small9', type: 'secondary', color: '#CCCCCC', size: 1.5 },
      
      // 添加更多连接，确保所有中等节点都连接到中心
      { source: 'center1', target: 'mid2', type: 'secondary', color: '#CCCCCC', size: 1.5 },
      { source: 'center1', target: 'mid3', type: 'secondary', color: '#CCCCCC', size: 1.5 },
      { source: 'center2', target: 'mid6', type: 'secondary', color: '#CCCCCC', size: 1.5 },
      { source: 'center2', target: 'mid7', type: 'secondary', color: '#CCCCCC', size: 1.5 },
      
      // 小节点之间的连接
      { source: 'small5', target: 'small6', type: 'secondary', color: '#CCCCCC', size: 1.5 },
      { source: 'small7', target: 'small8', type: 'secondary', color: '#CCCCCC', size: 1.5 },
      { source: 'small10', target: 'small14', type: 'secondary', color: '#CCCCCC', size: 1.5 },
      { source: 'small12', target: 'small15', type: 'secondary', color: '#CCCCCC', size: 1.5 },
      
      // 为没有连接的小节点添加连接
      { source: 'mid1', target: 'small5', type: 'secondary', color: '#CCCCCC', size: 1.5 },
      { source: 'mid2', target: 'small7', type: 'secondary', color: '#CCCCCC', size: 1.5 },
      { source: 'mid3', target: 'small10', type: 'secondary', color: '#CCCCCC', size: 1.5 },
      { source: 'mid4', target: 'small12', type: 'secondary', color: '#CCCCCC', size: 1.5 },
      { source: 'mid6', target: 'small8', type: 'secondary', color: '#CCCCCC', size: 1.5 },
      { source: 'mid7', target: 'small6', type: 'secondary', color: '#CCCCCC', size: 1.5 },
      
      // 占位节点连接（虚线）
      { source: 'center1', target: 'placeholder1', type: 'placeholder', color: '#E0E0E0', size: 1 },
      { source: 'center2', target: 'placeholder2', type: 'placeholder', color: '#E0E0E0', size: 1 },
      { source: 'mid1', target: 'placeholder3', type: 'placeholder', color: '#E0E0E0', size: 1 },
      { source: 'mid3', target: 'placeholder4', type: 'placeholder', color: '#E0E0E0', size: 1 },
      { source: 'mid5', target: 'placeholder5', type: 'placeholder', color: '#E0E0E0', size: 1 },
      { source: 'small11', target: 'placeholder6', type: 'placeholder', color: '#E0E0E0', size: 1 },
      { source: 'small13', target: 'placeholder7', type: 'placeholder', color: '#E0E0E0', size: 1 },
    ];

    // 创建缩放和平移行为
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.1, 4])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });

    svg.call(zoom);

    // 创建主容器组
    const g = svg.append('g');

    // 为节点设置固定位置（替代力导向仿真）
    const setFixedPositions = () => {
      // 中心节点位置
      const centerNodes = nodes.filter(d => d.type === 'center');
      centerNodes.forEach((d, i) => {
        d.x = width / 2 + (i - 0.5) * 200;
        d.y = height / 2;
      });

      // 中等节点围绕中心节点分布
      const mediumNodes = nodes.filter(d => d.type === 'medium');
      mediumNodes.forEach((d, i) => {
        const angle = (i / mediumNodes.length) * 2 * Math.PI;
        const radius = 180;
        d.x = width / 2 + Math.cos(angle) * radius;
        d.y = height / 2 + Math.sin(angle) * radius;
      });

      // 小节点在外围分布
      const smallNodes = nodes.filter(d => d.type === 'small');
      smallNodes.forEach((d, i) => {
        const angle = (i / smallNodes.length) * 2 * Math.PI;
        const radius = 280;
        d.x = width / 2 + Math.cos(angle) * radius;
        d.y = height / 2 + Math.sin(angle) * radius;
      });

      // 占位节点随机分布
      const placeholderNodes = nodes.filter(d => d.type === 'placeholder');
      placeholderNodes.forEach((d, i) => {
        const angle = (i / placeholderNodes.length) * 2 * Math.PI;
        const radius = 350;
        d.x = width / 2 + Math.cos(angle) * radius;
        d.y = height / 2 + Math.sin(angle) * radius;
      });
    };

    // 设置固定位置
    setFixedPositions();

    // 创建连接线
    const linkGroup = g.append('g').attr('class', 'links');
    
    const link = linkGroup
      .selectAll('path')
      .data(links)
      .enter().append('path')
      .attr('stroke', '#CCCCCC') // 默认都是灰色
      .attr('stroke-width', (d: any) => d.size)
      .attr('fill', 'none')
      .attr('opacity', 0.4) // 默认透明度较低
      .attr('stroke-dasharray', (d: any) => d.type === 'placeholder' ? '5,5' : null)
      .attr('data-original-color', (d: any) => d.color) // 保存原始颜色
      .attr('data-link-id', (d: any, i: number) => i); // 给每条线一个ID

    // 创建节点组
    const nodeGroup = g.append('g').attr('class', 'nodes');

    // 创建节点
    const node = nodeGroup
      .selectAll('circle')
      .data(nodes)
      .enter().append('circle')
      .attr('r', (d: any) => d.size / 2)
      .attr('cx', (d: any) => d.x)
      .attr('cy', (d: any) => d.y)
      .attr('fill', (d: any) => d.type === 'placeholder' ? 'transparent' : d.color)
      .attr('stroke', (d: any) => d.type === 'placeholder' ? d.color : '#ffffff')
      .attr('stroke-width', (d: any) => d.type === 'placeholder' ? 2 : 3)
      .attr('stroke-dasharray', (d: any) => d.type === 'placeholder' ? '5,5' : null)
      .style('cursor', 'pointer')
      .call(d3.drag<SVGCircleElement, Node>()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended));

    // 添加节点悬停效果
    node
      .on('mouseenter', function(event, d) {
        // 节点放大效果
        d3.select(this)
          .transition()
          .duration(200)
          .attr('r', (d.size / 2) * 1.1);
        
        // 高亮相关连接线
        link
          .transition()
          .duration(200)
          .attr('stroke', function(linkData: any) {
            const sourceId = typeof linkData.source === 'string' ? linkData.source : linkData.source.id;
            const targetId = typeof linkData.target === 'string' ? linkData.target : linkData.target.id;
            
            // 如果这条线连接到当前悬停的节点，显示橙色
            if (sourceId === d.id || targetId === d.id) {
              return '#FF8C00'; // 统一变成橙色
            }
            // 否则保持灰色
            return '#CCCCCC';
          })
          .attr('opacity', function(linkData: any) {
            const sourceId = typeof linkData.source === 'string' ? linkData.source : linkData.source.id;
            const targetId = typeof linkData.target === 'string' ? linkData.target : linkData.target.id;
            
            // 如果这条线连接到当前悬停的节点，提高透明度
            if (sourceId === d.id || targetId === d.id) {
              return 1; // 完全不透明
            }
            // 否则降低透明度
            return 0.2;
          });
          
      })
      .on('mouseleave', function(event, d) {
        // 节点恢复原始大小
        d3.select(this)
          .transition()
          .duration(200)
          .attr('r', d.size / 2);
        
        // 所有连接线恢复灰色
        link
          .transition()
          .duration(200)
          .attr('stroke', '#CCCCCC')
          .attr('opacity', 0.4);
      });

    // 创建标签组
    const labelGroup = g.append('g').attr('class', 'labels');

    // 添加标签
    const labels = labelGroup
      .selectAll('text')
      .data(nodes)
      .enter().append('text')
      .text((d: any) => d.label)
      .attr('x', (d: any) => d.x)
      .attr('y', (d: any) => d.y)
      .attr('text-anchor', 'middle')
      .attr('dy', '.35em')
      .attr('fill', (d: any) => d.type === 'placeholder' ? d.color : '#ffffff')
      .attr('font-size', (d: any) => {
        if (d.type === 'center') return '16px';
        if (d.type === 'medium') return '14px';
        return '12px';
      })
      .attr('font-weight', 'bold')
      .attr('pointer-events', 'none')
      .style('text-shadow', (d: any) => d.type !== 'placeholder' ? '1px 1px 2px rgba(0,0,0,0.5)' : null);

    // 绘制连接线路径 - 增加更多弯曲效果
    const updateLinks = () => {
      link.attr('d', (d: any) => {
        const sourceNode = nodes.find(n => n.id === (typeof d.source === 'string' ? d.source : d.source.id));
        const targetNode = nodes.find(n => n.id === (typeof d.target === 'string' ? d.target : d.target.id));
        
        if (!sourceNode || !targetNode) return '';
        
        const dx = targetNode.x! - sourceNode.x!;
        const dy = targetNode.y! - sourceNode.y!;
        const dr = Math.sqrt(dx * dx + dy * dy);
        
        if (d.type === 'main') {
          // 主要连接线使用更加弯曲的S形曲线
          const midX = (sourceNode.x! + targetNode.x!) / 2;
          const midY = (sourceNode.y! + targetNode.y!) / 2;
          
          // 增加弯曲程度
          const curvature = 0.4; // 弯曲系数
          const offset1 = dr * curvature;
          const offset2 = dr * curvature * 0.6;
          
          // 计算垂直方向的偏移
          const perpX = -dy / dr;
          const perpY = dx / dr;
          
          const cp1X = sourceNode.x! + dx * 0.25 + perpX * offset1;
          const cp1Y = sourceNode.y! + dy * 0.25 + perpY * offset1;
          const cp2X = sourceNode.x! + dx * 0.75 - perpX * offset2;
          const cp2Y = sourceNode.y! + dy * 0.75 - perpY * offset2;
          
          return `M${sourceNode.x},${sourceNode.y}C${cp1X},${cp1Y} ${cp2X},${cp2Y} ${targetNode.x},${targetNode.y}`;
        } else {
          const midX = (sourceNode.x! + targetNode.x!) / 2;
          const midY = (sourceNode.y! + targetNode.y!) / 2;
          
          const curvature = 0.3;
          const offset = dr * curvature;
          
          const perpX = -dy / dr;
          const perpY = dx / dr;
          
          const randomFactor = (Math.sin(sourceNode.x! + targetNode.x!) + Math.cos(sourceNode.y! + targetNode.y!)) * 0.3;
          const finalOffset = offset * (1 + randomFactor);
          
          const controlX = midX + perpX * finalOffset;
          const controlY = midY + perpY * finalOffset;
          
          return `M${sourceNode.x},${sourceNode.y}Q${controlX},${controlY} ${targetNode.x},${targetNode.y}`;
        }
      });
    };

    // 初始绘制连接线
    updateLinks();

    // 修改拖拽函数（移除仿真相关代码）
    function dragstarted(event: any, d: Node) {
      // 不需要仿真激活
    }

    function dragged(event: any, d: Node) {
      d.x = event.x;
      d.y = event.y;
      
      // 更新当前被拖拽的节点位置
      node.filter((nodeData: any) => nodeData.id === d.id)
        .attr('cx', d.x)
        .attr('cy', d.y);
      
      // 更新标签位置
      labels.filter((labelData: any) => labelData.id === d.id)
        .attr('x', d.x)
        .attr('y', d.y);
      
      // 更新连接线
      updateLinks();
    }

    function dragended(event: any, d: Node) {
    }


    return () => {
    };

  }, []);

  return (
    <div style={{ 
      width: '100%', 
      height: '100%', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center',
      backgroundColor: '#f0f0f0',
      boxSizing: 'border-box'
    }}>
      <div style={{
        width: '100%',
        height: '100%',
        border: '2px solid #e8e8e8',
        backgroundColor: 'white',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        overflow: 'hidden'
      }}>
        <svg 
          ref={svgRef} 
          style={{ 
            width: '100%', 
            height: '100%',
            display: 'block'
          }}
        />
      </div>
    </div>
  );
};

export default NetworkGraph;
