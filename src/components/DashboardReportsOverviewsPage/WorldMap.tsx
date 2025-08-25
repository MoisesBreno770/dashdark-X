import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { feature } from 'topojson-client';
import worldData from '../../data/110M.json';
import { PieChart, Pie, Cell } from 'recharts';

export const WorldMap = () => {
  const ref = useRef<SVGSVGElement>(null);
  const [tooltipData, setTooltipData] = useState<any>(null);
  const [isTooltipVisible, setTooltipVisible] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const svg = d3.select(ref.current);
    const width = 960;
    const height = 500;

    svg.selectAll('*').remove();

    const projection = d3.geoMercator()
      .scale(150)
      .translate([width / 2, height / 1.5]);

    const pathGenerator = d3.geoPath().projection(projection);

    const countries = feature(
      worldData as any,
      (worldData as any).objects.countries
    ) as unknown as GeoJSON.FeatureCollection<GeoJSON.Geometry, GeoJSON.GeoJsonProperties>;

    const resolution = 5;

    countries.features.forEach((country: GeoJSON.Feature<GeoJSON.Geometry, GeoJSON.GeoJsonProperties>) => {
      const bounds = pathGenerator.bounds(country);
      const [x0, y0] = bounds[0];
      const [x1, y1] = bounds[1];

      for (let x = x0; x < x1; x += resolution) {
        for (let y = y0; y < y1; y += resolution) {
          const point: [number, number] = [x, y];
          if (projection.invert) {
            const coords = projection.invert(point);
            if (coords && d3.geoContains(country, coords)) {
              svg.append('circle')
                .attr('cx', x)
                .attr('cy', y)
                .attr('r', 1)
                .attr('fill', '#AEB9E1');
            }
          }
        }
      }
    });

    const countriesWithCircles = [
      {
        name: 'United States',
        coordinates: [-95.7129, 37.0902],
        users: 5.3,
        colors: [
          { fill: '#CB3CFF', opacity: 0.2, r: 18 },
          { fill: '#CB3CFF', opacity: 0.4, r: 10 },
          { fill: '#9A91FB', opacity: 1, r: 4.5 }
        ]
      },
      {
        name: 'United Kingdom',
        coordinates: [-3.435973, 55.378051],
        users: 8.2,
        colors: [
          { fill: '#CB3CFF', opacity: 0.2, r: 18 },
          { fill: '#CB3CFF', opacity: 0.4, r: 10 },
          { fill: '#9A91FB', opacity: 1, r: 4.5 }
        ]
      },
      {
        name: 'Australia',
        coordinates: [133.7751, -25.2744],
        users: 1.8,
        colors: [
          { fill: '#00C2FF', opacity: 0.2, r: 18 },
          { fill: '#00C2FF', opacity: 0.4, r: 10 },
          { fill: '#0091C5', opacity: 1, r: 4.5 }
        ]
      },
      {
        name: 'Canada',
        coordinates: [-106.3468, 56.1304],
        users: 6.4,
        colors: [
          { fill: '#CB3CFF', opacity: 0.2, r: 18 },
          { fill: '#CB3CFF', opacity: 0.4, r: 10 },
          { fill: '#9A91FB', opacity: 1, r: 4.5 }
        ]
      },
      {
        name: 'Russia',
        coordinates: [105.3188, 61.5240],
        users: 9.0,
        colors: [
          { fill: '#CB3CFF', opacity: 0.2, r: 18 },
          { fill: '#CB3CFF', opacity: 0.4, r: 10 },
          { fill: '#9A91FB', opacity: 1, r: 4.5 }
        ]
      },
      {
        name: 'Ukraine',
        coordinates: [31.1656, 48.3794],
        users: 4.7,
        colors: [
          { fill: '#CB3CFF', opacity: 0.2, r: 18 },
          { fill: '#CB3CFF', opacity: 0.4, r: 10 },
          { fill: '#9A91FB', opacity: 1, r: 4.5 }
        ]
      },
      {
        name: 'Nigeria',
        coordinates: [9.082, 8.6753],
        users: 6.8,
        colors: [
          { fill: '#CB3CFF', opacity: 0.2, r: 18 },
          { fill: '#CB3CFF', opacity: 0.4, r: 10 },
          { fill: '#9A91FB', opacity: 1, r: 4.5 }
        ]
      }
    ];

    countriesWithCircles.forEach((country) => {
      const coords: [number, number] = country.coordinates as [number, number];
      const point = projection(coords);

      if (point) {
        country.colors.forEach((layer) => {
          svg.append('circle')
            .attr('cx', point[0])
            .attr('cy', point[1])
            .attr('r', layer.r)
            .attr('fill', layer.fill)
            .attr('opacity', layer.opacity)
            .on('mouseover', (event) => {
              setTooltipData({
                name: country.name,
                users: country.users,
                color1: country.colors[0].fill, 
                color2: country.colors[1].fill
              });
              setTooltipPosition({ x: event.pageX, y: event.pageY });
              setTooltipVisible(true);
            })
            .on('mouseout', () => {
              setTooltipVisible(false);
            })
            .transition()
            .duration(1000)
            .ease(d3.easeSin)
            .attr('opacity', 0.1)
            .transition()
            .duration(1000)
            .ease(d3.easeSin)
            .attr('opacity', layer.opacity)
            .on('end', function repeat() {
              d3.select(this)
                .transition()
                .duration(1000)
                .ease(d3.easeSin)
                .attr('opacity', 0.1)
                .transition()
                .duration(1000)
                .ease(d3.easeSin)
                .attr('opacity', layer.opacity)
                .on('end', repeat);
            });
        });
      }
    });
  }, []);


  return (
    <>
      <div style={{ width: '100%', height: '100%', padding: '16px 36px' }}>
        <svg ref={ref} width="100%" height="100%" viewBox="0 0 960 440" preserveAspectRatio="xMidYMid meet" />
        {isTooltipVisible && tooltipData && (
          <div
            style={{
              position: 'absolute',
              top: tooltipPosition.y - 150,
              left: tooltipPosition.x + 10,
              background: '#0B1739',
              width: '132px',
              height: '138px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              textAlign: 'center',
              justifyContent: 'center',
            }}
          >
            <PieChart width={200} height={200}>
              <Pie
                data={[{ name: tooltipData.name, value: tooltipData.users }, { name: tooltipData.name, value: 12.8 }]}
                dataKey="value"
                outerRadius={80}
                innerRadius={60}
                paddingAngle={0}
                startAngle={180}
                endAngle={-270}
                isAnimationActive={true}
              >
                <Cell fill={tooltipData.color1} stroke="none" />
                <Cell fill="#0B1739" stroke="none" />
              </Pie>
            </PieChart>
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                display: 'flex',
                justifyContent: 'center',
                flexDirection: 'column',
                transform: 'translate(-50%, -50%)',
                fontWeight: '500',
              }}
            >
              <div style={{ fontSize: '16px', color: '#FFFFFF' }}>{`${tooltipData.users}K`}</div>
              <div style={{ fontSize: '10px' }}>{tooltipData.name}</div>
            </div>
          </div>
        )}
      </div>

    </>
  );
};
