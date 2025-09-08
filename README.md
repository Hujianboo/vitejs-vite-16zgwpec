## 思路
### 选型
使用 D3作为可视化渲染框架，其不限制于使用渲染模式,既可dom渲染也可canvas渲染
### 确定容器尺寸

```typescript
    //整体尺寸的大小定义
    const svg = d3.select(svgRef.current);
    const container = svgRef.current.parentElement;
    const width = container?.clientWidth || 1200;
    const height = container?.clientHeight || 800;
```

### 定义节点类型和曲线类型
其中对点和曲线进行类型划分，不同点的尺寸和颜色都不一样，默认曲线为灰色
```typescript
// 
const nodes: Node[] = [

  { id: 'center1', label: 'Azad', size: 80, color: '#4A90E2', type: 'center' },
  // ...
];

const links: Link[] = [
  { source: 'center1', target: 'center2', type: 'main', color: '#FF8C00', size: 3 },
  // ...
];
```

### 对点线根据不同类型进行绘制
其中这里默认线都是灰色的，只有选中对应的点了后，其中的线才会变成醒目的橙色，曲线的绘制使用多次贝塞尔曲线增加弯曲度
```typescript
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
      //点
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
```
### 对点和线做交互动画处理
如点拖动的时候，需要做到位移平移变化，监听对应的拖动事件，以及对应的点被点击后，对应的曲线进行高亮变橙
```typescript
    function dragstarted(event: any, d: Node) {
    }

    function dragged(event: any, d: Node) {
    
    }

    function dragended(event: any, d: Node) {
    }
     link
          .transition()
          .duration(200)
          .attr('stroke', function(linkData: any) {
            const sourceId = typeof linkData.source === 'string' ? linkData.source : linkData.source.id;
            const targetId = typeof linkData.target === 'string' ? linkData.target : linkData.target.id;
            
            if (sourceId === d.id || targetId === d.id) {
              return linkData.color;
            }
            return '#CCCCCC';
          })
          .attr('opacity', function(linkData: any) {
            const sourceId = typeof linkData.source === 'string' ? linkData.source : linkData.source.id;
            const targetId = typeof linkData.target === 'string' ? linkData.target : linkData.target.id;
            
            if (sourceId === d.id || targetId === d.id) {
              return linkData.type === 'main' ? 1 : 0.8;
            }
            return 0.2;
          });
```