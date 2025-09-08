import React, { useEffect, useRef, useCallback } from 'react';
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

const CanvasNetworkGraph: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const simulationRef = useRef<d3.Simulation<Node, Link> | null>(null);
  const transformRef = useRef({ k: 1, x: 0, y: 0 });
  const nodesRef = useRef<Node[]>([]);
  const linksRef = useRef<Link[]>([]);

  // 初始化数据
  const initData = useCallback(() => {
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
      // 主要连接线（橙色粗线）
      { source: 'center1', target: 'center2', type: 'main', color: '#FF8C00', size: 8 },
      { source: 'center1', target: 'mid1', type: 'main', color: '#FF8C00', size: 6 },
      { source: 'center2', target: 'mid5', type: 'main', color: '#FF8C00', size: 6 },
      { source: 'mid5', target: 'mid4', type: 'main', color: '#FF8C00', size: 4 },
      { source: 'mid4', target: 'small11', type: 'main', color: '#FF8C00', size: 4 },
      { source: 'center2', target: 'small13', type: 'main', color: '#FF8C00', size: 4 },
      
      // 次要连接线（灰色细线）
      { source: 'mid1', target: 'small1', type: 'secondary', color: '#CCCCCC', size: 2 },
      { source: 'mid2', target: 'small2', type: 'secondary', color: '#CCCCCC', size: 2 },
      { source: 'mid3', target: 'small3', type: 'secondary', color: '#CCCCCC', size: 2 },
      { source: 'mid6', target: 'small4', type: 'secondary', color: '#CCCCCC', size: 2 },
      { source: 'small5', target: 'small6', type: 'secondary', color: '#CCCCCC', size: 2 },
      { source: 'small7', target: 'small8', type: 'secondary', color: '#CCCCCC', size: 2 },
      { source: 'mid7', target: 'small9', type: 'secondary', color: '#CCCCCC', size: 2 },
      { source: 'small10', target: 'small14', type: 'secondary', color: '#CCCCCC', size: 2 },
      { source: 'small12', target: 'small15', type: 'secondary', color: '#CCCCCC', size: 2 },
      
      // 占位节点连接（虚线）
      { source: 'center1', target: 'placeholder1', type: 'placeholder', color: '#E0E0E0', size: 1 },
      { source: 'center2', target: 'placeholder2', type: 'placeholder', color: '#E0E0E0', size: 1 },
      { source: 'mid1', target: 'placeholder3', type: 'placeholder', color: '#E0E0E0', size: 1 },
      { source: 'mid3', target: 'placeholder4', type: 'placeholder', color: '#E0E0E0', size: 1 },
      { source: 'mid5', target: 'placeholder5', type: 'placeholder', color: '#E0E0E0', size: 1 },
    ];

    nodesRef.current = nodes;
    linksRef.current = links;

    return { nodes, links };
  }, []);

  // 绘制虚线
  const drawDashedLine = (
    ctx: CanvasRenderingContext2D,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    dashLength: number = 5
  ) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const dashCount = Math.floor(distance / dashLength);
    const actualDashLength = distance / dashCount;

    ctx.beginPath();
    for (let i = 0; i < dashCount; i++) {
      if (i % 2 === 0) {
        const startX = x1 + (dx * i * actualDashLength) / distance;
        const startY = y1 + (dy * i * actualDashLength) / distance;
        const endX = x1 + (dx * (i + 0.5) * actualDashLength) / distance;
        const endY = y1 + (dy * (i + 0.5) * actualDashLength) / distance;
        
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
      }
    }
    ctx.stroke();
  };

  // 绘制虚线圆
  const drawDashedCircle = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    radius: number,
    dashLength: number = 5
  ) => {
    const circumference = 2 * Math.PI * radius;
    const dashCount = Math.floor(circumference / dashLength);
    const angleStep = (2 * Math.PI) / dashCount;

    ctx.beginPath();
    for (let i = 0; i < dashCount; i++) {
      if (i % 2 === 0) {
        const startAngle = i * angleStep;
        const endAngle = (i + 0.5) * angleStep;
        ctx.arc(x, y, radius, startAngle, endAngle);
      }
    }
    ctx.stroke();
  };

  // 绘制曲线
  const drawCurvedLine = (
    ctx: CanvasRenderingContext2D,
    source: Node,
    target: Node,
    link: Link
  ) => {
    if (!source.x || !source.y || !target.x || !target.y) return;

    const dx = target.x - source.x;
    const dy = target.y - source.y;
    
    ctx.strokeStyle = link.color;
    ctx.lineWidth = link.size;
    ctx.globalAlpha = link.type === 'main' ? 1 : 0.6;

    if (link.type === 'main') {
      // 主要连接线使用贝塞尔曲线
      const distance = Math.sqrt(dx * dx + dy * dy);
      const controlOffset = distance * 0.3;
      const controlX = (source.x + target.x) / 2 + dy * controlOffset / distance;
      const controlY = (source.y + target.y) / 2 - dx * controlOffset / distance;

      ctx.beginPath();
      ctx.moveTo(source.x, source.y);
      ctx.quadraticCurveTo(controlX, controlY, target.x, target.y);
      ctx.stroke();
    } else if (link.type === 'placeholder') {
      // 占位连接线使用虚线
      drawDashedLine(ctx, source.x, source.y, target.x, target.y);
    } else {
      // 次要连接线使用直线或轻微曲线
      const controlX = (source.x + target.x) / 2 + dy * 0.1;
      const controlY = (source.y + target.y) / 2 - dx * 0.1;

      ctx.beginPath();
      ctx.moveTo(source.x, source.y);
      ctx.quadraticCurveTo(controlX, controlY, target.x, target.y);
      ctx.stroke();
    }
  };

  // 绘制节点
  const drawNode = (ctx: CanvasRenderingContext2D, node: Node) => {
    if (!node.x || !node.y) return;

    const radius = node.size / 2;

    // 绘制阴影（非占位节点）
    if (node.type !== 'placeholder') {
      ctx.save();
      ctx.globalAlpha = 0.3;
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(node.x + 2, node.y + 2, radius, 0, 2 * Math.PI);
      ctx.fill();
      ctx.restore();
    }

    // 绘制节点主体
    if (node.type === 'placeholder') {
      // 占位节点 - 虚线圆
      ctx.strokeStyle = node.color;
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.8;
      drawDashedCircle(ctx, node.x, node.y, radius);
    } else {
      // 普通节点 - 实心圆
      ctx.fillStyle = node.color;
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI);
      ctx.fill();

      // 白色边框
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    // 绘制标签
    ctx.globalAlpha = 1;
    ctx.fillStyle = node.type === 'placeholder' ? node.color : '#ffffff';
    ctx.font = `bold ${node.type === 'center' ? '16' : node.type === 'medium' ? '14' : '12'}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // 文字阴影效果（非占位节点）
    if (node.type !== 'placeholder') {
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillText(node.label, node.x + 1, node.y + 1);
      ctx.restore();
      ctx.fillStyle = '#ffffff';
    }
    
    ctx.fillText(node.label, node.x, node.y);
  };

  // 主绘制函数
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    const transform = transformRef.current;

    // 清除画布
    ctx.clearRect(0, 0, width, height);

    // 绘制背景
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(0, 0, width, height);

    // 应用变换
    ctx.save();
    ctx.translate(transform.x, transform.y);
    ctx.scale(transform.k, transform.k);

    // 绘制连接线
    linksRef.current.forEach(link => {
      const source = typeof link.source === 'object' ? link.source : nodesRef.current.find(n => n.id === link.source);
      const target = typeof link.target === 'object' ? link.target : nodesRef.current.find(n => n.id === link.target);
      
      if (source && target) {
        drawCurvedLine(ctx, source, target, link);
      }
    });

    // 绘制节点
    nodesRef.current.forEach(node => {
      drawNode(ctx, node);
    });

    ctx.restore();

    // 绘制图例
    drawLegend(ctx, width, height);
  }, []);

  // 绘制图例
  const drawLegend = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const legendData = [
      { color: '#4A90E2', label: '蓝色节点', size: 15 },
      { color: '#50C878', label: '绿色节点', size: 15 },
      { color: '#9B59B6', label: '紫色节点', size: 15 },
      { color: '#FF8C00', label: '主要连接', size: 0 },
      { color: '#CCCCCC', label: '次要连接', size: 0 }
    ];

    ctx.save();
    ctx.globalAlpha = 0.9;
    
    // 绘制图例背景
    const legendWidth = 150;
    const legendHeight = legendData.length * 25 + 20;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.fillRect(20, 20, legendWidth, legendHeight);
    ctx.strokeStyle = '#e8e8e8';
    ctx.lineWidth = 1;
    ctx.strokeRect(20, 20, legendWidth, legendHeight);

    // legendData.forEach((item, i) => {
    //   const y = 40 + i * 25;
      
    //   if (item.size > 0) {
    //     // 节点图例
    //     ctx.fillStyle = item.color;
    //     ctx.beginPath();
    //     ctx.arc(35, y, item.size / 2, 0, 2 * Math.PI);
    //     ctx.fill();
    //     ctx.strokeStyle = '#ffffff';
    //     ctx.lineWidth = 2;
    //     ctx.stroke();
    //   } else {
    //     // 连接线图例
    //     ctx.strokeStyle = item.color;
    //     ctx.lineWidth = item.color === '#FF8C00' ? 4 : 2;
    //     ctx.beginPath();
    //     ctx.moveTo(25, y);
    //     ctx.lineTo(45, y);
    //     ctx.stroke();
    //   }

    //   // 标签
    //   ctx.fillStyle = '#333';
    //   ctx.font = '12px Arial';
    //   ctx.textAlign = 'left';
    //   ctx.textBaseline = 'middle';
    //   ctx.fillText(item.label, 55, y);
    // });

    ctx.restore();
  };

  // 获取鼠标在canvas中的位置
  const getMousePos = (canvas: HTMLCanvasElement, event: MouseEvent) => {
    const rect = canvas.getBoundingClientRect();
    const transform = transformRef.current;
    return {
      x: (event.clientX - rect.left - transform.x) / transform.k,
      y: (event.clientY - rect.top - transform.y) / transform.k
    };
  };

  // 查找鼠标位置的节点
  const findNodeAtPosition = (x: number, y: number): Node | null => {
    return nodesRef.current.find(node => {
      if (!node.x || !node.y) return false;
      const dx = x - node.x;
      const dy = y - node.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      return distance <= node.size / 2;
    }) || null;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    // 设置画布大小
    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      draw();
    };

    resizeCanvas();

    // 初始化数据和仿真
    const { nodes, links } = initData();
    
    const simulation = d3.forceSimulation(nodes)
      .force('link', d3.forceLink(links).id((d: any) => d.id).distance(120).strength(0.5))
      .force('charge', d3.forceManyBody().strength(-400))
      .force('center', d3.forceCenter(canvas.width / 2, canvas.height / 2))
      .force('collision', d3.forceCollide().radius((d: any) => d.size / 2 + 10).strength(0.7));

    simulationRef.current = simulation;

    // 仿真更新时重绘
    simulation.on('tick', draw);

    // 鼠标事件处理
    let isDragging = false;
    let dragNode: Node | null = null;
    let isPanning = false;
    let lastMousePos = { x: 0, y: 0 };

    const handleMouseDown = (event: MouseEvent) => {
      const mousePos = getMousePos(canvas, event);
      const node = findNodeAtPosition(mousePos.x, mousePos.y);
      
      if (node) {
        isDragging = true;
        dragNode = node;
        node.fx = node.x;
        node.fy = node.y;
        simulation.alphaTarget(0.3).restart();
      } else {
        isPanning = true;
        lastMousePos = { x: event.clientX, y: event.clientY };
        canvas.style.cursor = 'grabbing';
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (isDragging && dragNode) {
        const mousePos = getMousePos(canvas, event);
        dragNode.fx = mousePos.x;
        dragNode.fy = mousePos.y;
      } else if (isPanning) {
        const dx = event.clientX - lastMousePos.x;
        const dy = event.clientY - lastMousePos.y;
        transformRef.current.x += dx;
        transformRef.current.y += dy;
        lastMousePos = { x: event.clientX, y: event.clientY };
        draw();
      } else {
        // 悬停效果
        const mousePos = getMousePos(canvas, event);
        const node = findNodeAtPosition(mousePos.x, mousePos.y);
        canvas.style.cursor = node ? 'pointer' : 'default';
      }
    };

    const handleMouseUp = () => {
      if (isDragging && dragNode) {
        dragNode.fx = null;
        dragNode.fy = null;
        simulation.alphaTarget(0);
      }
      isDragging = false;
      dragNode = null;
      isPanning = false;
      canvas.style.cursor = 'default';
    };

    // 缩放事件
    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const mouseX = event.clientX - rect.left;
      const mouseY = event.clientY - rect.top;
      
      const scaleFactor = event.deltaY > 0 ? 0.9 : 1.1;
      const newScale = Math.max(0.1, Math.min(4, transformRef.current.k * scaleFactor));
      
      // 以鼠标位置为中心缩放
      const transform = transformRef.current;
      transform.x = mouseX - (mouseX - transform.x) * (newScale / transform.k);
      transform.y = mouseY - (mouseY - transform.y) * (newScale / transform.k);
      transform.k = newScale;
      
      draw();
    };

    // 添加事件监听器
    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseup', handleMouseUp);
    canvas.addEventListener('wheel', handleWheel);
    window.addEventListener('resize', resizeCanvas);

    // 清理函数
    return () => {
      simulation.stop();
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseup', handleMouseUp);
      canvas.removeEventListener('wheel', handleWheel);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [draw, initData]);

  return (
    <div 
      ref={containerRef}
      style={{ 
        width: '100%', 
        height: '100%', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
        padding: '20px',
        boxSizing: 'border-box'
      }}
    >
      <div style={{
        width: '100%',
        height: '100%',
        maxWidth: '1200px',
        maxHeight: '800px',
        border: '2px solid #e8e8e8',
        borderRadius: '12px',
        backgroundColor: 'white',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        overflow: 'hidden'
      }}>
        <canvas 
          ref={canvasRef}
          style={{ 
            width: '100%', 
            height: '100%',
            display: 'block',
            cursor: 'default'
          }}
        />
      </div>
    </div>
  );
};

export default CanvasNetworkGraph;
