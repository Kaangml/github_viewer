// src/components/Graph.tsx
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface GraphData {
  nodes: { id: string; label: string; type: string; color?: string }[];
  edges: { source: string; target: string }[];
}

interface GraphProps {
  data: GraphData;
}

export const Graph: React.FC<GraphProps> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current || !data) return;

    const { width, height } = containerRef.current.getBoundingClientRect();
    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', [-width / 2, -height / 2, width, height].join(' '));

    svg.selectAll('*').remove();

    const g = svg.append('g');

    // Add a filter for the drop shadow
    const defs = svg.append('defs');
    const filter = defs.append('filter')
      .attr('id', 'drop-shadow')
      .attr('height', '130%');
    filter.append('feGaussianBlur')
      .attr('in', 'SourceAlpha')
      .attr('stdDeviation', 3)
      .attr('result', 'blur');
    filter.append('feOffset')
      .attr('in', 'blur')
      .attr('dx', 1)
      .attr('dy', 1)
      .attr('result', 'offsetBlur');
    const feMerge = filter.append('feMerge');
    feMerge.append('feMergeNode').attr('in', 'offsetBlur');
    feMerge.append('feMergeNode').attr('in', 'SourceGraphic');


    const simulation = d3.forceSimulation(data.nodes as any)
      .force('link', d3.forceLink(data.edges).id((d: any) => d.id).distance(d => d.source.type === 'module' ? 150 : 80))
      .force('charge', d3.forceManyBody().strength(-400))
      .force('center', d3.forceCenter(0, 0))
      .force('collide', d3.forceCollide().radius((d: any) => (d.type === 'module' ? 20 : 12) + 10));

    const link = g.append('g')
      .attr('stroke', '#999')
      .selectAll('line')
      .data(data.edges)
      .join('line')
      .attr('stroke-width', 1.5)
      .attr('stroke-opacity', 0.6);

    const node = g.append('g')
      .selectAll('g')
      .data(data.nodes)
      .join('g')
      .call(drag(simulation) as any);

    node.append('circle')
      .attr('stroke', '#fff')
      .attr('stroke-width', 1.5)
      .attr('fill', (d: any) => d.color || '#ccc')
      .style('filter', 'url(#drop-shadow)')
      .transition()
      .duration(750)
      .attr('r', (d: any) => d.type === 'module' ? 20 : 12);

    const label = node.append('text')
      .text((d: any) => d.label)
      .attr('x', (d: any) => (d.type === 'module' ? 24 : 16))
      .attr('y', '0.31em')
      .attr('font-size', '12px')
      .attr('font-family', 'sans-serif')
      .attr('fill', 'currentColor')
      .style('opacity', 0)
      .transition()
      .duration(750)
      .style('opacity', 1);

    const isConnected = (a: any, b: any) => {
        return data.edges.some(edge => (edge.source === a.id && edge.target === b.id) || (edge.source === b.id && edge.target === a.id));
    }

    node.on('mouseover', (event, d) => {
        const hoveredNode = d;
        node.transition().duration(200).style('opacity', (n: any) => isConnected(hoveredNode, n) || n === hoveredNode ? 1.0 : 0.2);
        link.transition().duration(200).style('stroke-opacity', (l: any) => (l.source === hoveredNode || l.target === hoveredNode) ? 1.0 : 0.2);
        d3.select(event.currentTarget).select('circle').transition().duration(200).attr('r', (d: any) => (d.type === 'module' ? 25 : 15));
    }).on('mouseout', (event, d) => {
        node.transition().duration(200).style('opacity', 1.0);
        link.transition().duration(200).style('stroke-opacity', 0.6);
        d3.select(event.currentTarget).select('circle').transition().duration(200).attr('r', (d: any) => (d.type === 'module' ? 20 : 12));
    });

    simulation.on('tick', () => {
      link
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y);
      node.attr('transform', (d: any) => `translate(${d.x},${d.y})`);
    });

    const zoom = d3.zoom<SVGSVGElement, unknown>().scaleExtent([0.1, 4]).on('zoom', (event) => {
        g.attr('transform', event.transform);
    });
    
    svg.call(zoom);
    
    // Animate to initial zoom
    svg.transition().duration(750).call(zoom.transform, d3.zoomIdentity.scale(0.8));


    return () => {
      simulation.stop();
    };
  }, [data]);

  const drag = (simulation: d3.Simulation<any, any>) => {
    function dragstarted(event: d3.D3DragEvent<any, any, any>) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      event.subject.fx = event.subject.x;
      event.subject.fy = event.subject.y;
    }
    function dragged(event: d3.D3DragEvent<any, any, any>) {
      event.subject.fx = event.x;
      event.subject.fy = event.y;
    }
    function dragended(event: d3.D3DragEvent<any, any, any>) {
      if (!event.active) simulation.alphaTarget(0);
      event.subject.fx = null;
      event.subject.fy = null;
    }
    return d3.drag().on('start', dragstarted).on('drag', dragged).on('end', dragended);
  }

  return (
    <div ref={containerRef} className="w-full h-full bg-white dark:bg-gray-800 rounded-lg">
      <svg ref={svgRef}></svg>
    </div>
  );
};