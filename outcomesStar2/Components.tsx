import * as React from 'react';
import { Label } from '@fluentui/react-components';

export interface ScoreData {
  category: string;
  score: number;
}

export interface StarDiagramProps {
  firstScores: ScoreData[];
  latestScores: ScoreData[];
  width?: number;
  height?: number;
  colors?: {
    first: string;
    latest: string;
    star: string;
    rings: string;
  };
  labels?: {
    first: string;
    latest: string;
  };
  maxScore?: number; // Maximum possible score for scaling (default: 10)
}

export interface StarShapeProps {
  centerX: number;
  centerY: number;
  outerRadius: number;
  innerRadius: number;
  pointCount: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
}

export interface ConcentricRingsProps {
  centerX: number;
  centerY: number;
  outerRadius: number;
  pointCount: number;
  ringCount?: number;
  strokeColor?: string;
  maxScore?: number;
}

export interface DataLinesProps {
  centerX: number;
  centerY: number;
  outerRadius: number;
  firstScores: ScoreData[];
  latestScores: ScoreData[];
  colors: {
    first: string;
    latest: string;
  };
  maxScore?: number;
}

export interface CategoryLabelsProps {
  centerX: number;
  centerY: number;
  outerRadius: number;
  categories: string[];
  fontSize?: number;
  textColor?: string;
}

export interface LegendProps {
  centerX: number;
  y: number;
  labels: {
    first: string;
    latest: string;
  };
  colors: {
    first: string;
    latest: string;
  };
}

export const CategoryLabels: React.FC<CategoryLabelsProps> = ({
  centerX,
  centerY,
  outerRadius,
  categories,
  fontSize = 11,
  textColor = "#374151"
}) => {
  return (
    <>
      {categories.map((label, index) => {
        const angle = (index * Math.PI * 2 / categories.length) - Math.PI / 2;
        const labelRadius = outerRadius + 40; // Increased distance from star
        const textX = centerX + Math.cos(angle) * labelRadius;
        const textY = centerY + Math.sin(angle) * labelRadius;

        // Split long labels into multiple lines
        const words = label.split(' ');
        const lines = [];
        let currentLine = '';
        
        words.forEach(word => {
          if (currentLine.length + word.length + 1 <= 15) { // Max 15 characters per line
            currentLine += (currentLine ? ' ' : '') + word;
          } else {
            if (currentLine) lines.push(currentLine);
            currentLine = word;
          }
        });
        if (currentLine) lines.push(currentLine);

        return (
          <g key={`label-${index}`}>
            {lines.map((line, lineIndex) => (
              <text
                key={`${index}-${lineIndex}`}
                x={textX}
                y={textY + (lineIndex - (lines.length - 1) / 2) * 12} // Center multi-line text
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={fontSize}
                fill={textColor}
                fontWeight="500"
              >
                {line}
              </text>
            ))}
          </g>
        );
      })}
    </>
  );
};

export const ConcentricRings: React.FC<ConcentricRingsProps> = ({
  centerX,
  centerY,
  outerRadius,
  pointCount,
  ringCount = 10,
  strokeColor = "#d1d5db",
  maxScore = 10
}) => {
  return (
    <>
      {Array.from({ length: ringCount }, (_, index) => index + 1).map(ringNumber => {
        const radius = ((ringNumber + 1) / (maxScore + 1)) * outerRadius;
        return (
          <React.Fragment key={ringNumber}>
            {/* Ring circle */}
            <circle
              cx={centerX}
              cy={centerY}
              r={radius}
              fill="none"
              stroke={strokeColor}
              strokeWidth="1"
            />
            {/* Numbers on each of the star branches */}
            {Array.from({ length: pointCount }).map((_, branchIndex) => {
              const angle = (branchIndex * Math.PI * 2 / pointCount) - Math.PI / 2;
              const textX = centerX + Math.cos(angle) * radius;
              const textY = centerY + Math.sin(angle) * radius;

              return (
                <g key={`${ringNumber}-${branchIndex}`}>
                  {/* White circle background for number */}
                  <circle
                    cx={textX}
                    cy={textY}
                    r="10"
                    fill="white"
                    stroke={strokeColor}
                    strokeWidth="1"
                  />
                  {/* Number text */}
                  <text
                    x={textX}
                    y={textY + 3}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#374151"
                    fontWeight="500"
                  >
                    {ringNumber}
                  </text>
                </g>
              );
            })}
          </React.Fragment>
        );
      })}
      
      {/* Center blank circle */}
      <circle
        cx={centerX}
        cy={centerY}
        r={outerRadius / (maxScore + 1)}
        fill="white"
        stroke={strokeColor}
        strokeWidth="2"
      />
    </>
  );
};

export const DataLines: React.FC<DataLinesProps> = ({
  centerX,
  centerY,
  outerRadius,
  firstScores,
  latestScores,
  colors,
  maxScore = 10
}) => {
  const scoreToCoordinates = (scores: { category: string, score: number }[]) => {
    return scores.map((item, index) => {
      const angle = (index * Math.PI * 2 / scores.length) - Math.PI / 2;
      const radius = ((item.score + 1) / (maxScore + 1)) * outerRadius;
      return [
        centerX + Math.cos(angle) * radius,
        centerY + Math.sin(angle) * radius
      ];
    });
  };

  const firstCoords = scoreToCoordinates(firstScores);
  const latestCoords = scoreToCoordinates(latestScores);

  const firstPathString = firstCoords.map((point, i) =>
    `${i === 0 ? 'M' : 'L'} ${point[0]} ${point[1]}`
  ).join(' ') + ' Z';

  const latestPathString = latestCoords.map((point, i) =>
    `${i === 0 ? 'M' : 'L'} ${point[0]} ${point[1]}`
  ).join(' ') + ' Z';

  return (
    <>
      {/* First score line */}
      <path
        d={firstPathString}
        fill="none"
        stroke={colors.first}
        strokeWidth="2"
      />
      
      {/* First score dots */}
      {firstCoords.map((coord, index) => (
        <circle
          key={`first-${index}`}
          cx={coord[0]}
          cy={coord[1]}
          r="4"
          fill={colors.first}
        />
      ))}
      
      {/* Latest score line */}
      <path
        d={latestPathString}
        fill="none"
        stroke={colors.latest}
        strokeWidth="2"
      />
      
      {/* Latest score dots */}
      {latestCoords.map((coord, index) => (
        <circle
          key={`latest-${index}`}
          cx={coord[0]}
          cy={coord[1]}
          r="4"
          fill={colors.latest}
        />
      ))}
    </>
  );
};

export const Legend: React.FC<LegendProps> = ({
  centerX,
  y,
  labels,
  colors
}) => {
  return (
    <g transform={`translate(${centerX - 100}, ${y})`}>
      {/* First Star legend item */}
      <circle cx="0" cy="0" r="5" fill={colors.first} />
      <text x="15" y="0" dominantBaseline="middle" fontSize="12" fill="#374151">
        {labels.first}
      </text>
      
      {/* Second Star legend item */}
      <circle cx="165" cy="0" r="5" fill={colors.latest} />
      <text x="180" y="0" dominantBaseline="middle" fontSize="12" fill="#374151">
        {labels.latest}
      </text>
    </g>
  );
};

export const StarShape: React.FC<StarShapeProps> = ({
  centerX,
  centerY,
  outerRadius,
  innerRadius,
  pointCount,
  fill = "#b8e6b8",
  stroke = "#4a5568",
  strokeWidth = 2
}) => {
  const calculateStarPoints = (
    centerX: number,
    centerY: number,
    outerRadius: number,
    innerRadius: number,
    points: number
  ): number[][] => {
    const angleStep = (Math.PI * 2) / points;
    const coords = [];

    for (let i = 0; i < points; i++) {
      // Outer point (peak)
      const outerAngle = i * angleStep - Math.PI / 2;
      coords.push([
        centerX + Math.cos(outerAngle) * outerRadius,
        centerY + Math.sin(outerAngle) * outerRadius
      ]);

      // Inner point (valley)
      const innerAngle = (i + 0.5) * angleStep - Math.PI / 2;
      coords.push([
        centerX + Math.cos(innerAngle) * innerRadius,
        centerY + Math.sin(innerAngle) * innerRadius
      ]);
    }

    return coords;
  };

  const starPoints = calculateStarPoints(centerX, centerY, outerRadius, innerRadius, pointCount);
  const pathString = starPoints.map((point, i) =>
    `${i === 0 ? 'M' : 'L'} ${point[0]} ${point[1]}`
  ).join(' ') + ' Z';

  return (
    <path
      d={pathString}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
    />
  );
};

export const StarDiagram: React.FC<StarDiagramProps> = ({
  firstScores,
  latestScores,
  width = 600,
  height = 700,
  colors = {
    first: "#f97316",
    latest: "#22c55e",
    star: "#b8e6b8",
    rings: "#d1d5db"
  },
  labels = {
    first: "First Dataset",
    latest: "Latest Dataset"
  },
  maxScore = 10
}) => {
  // Validation
  if (firstScores.length !== latestScores.length) {
    throw new Error('First and latest scores must have the same number of categories');
  }

  if (firstScores.length < 3) {
    throw new Error('Star diagram requires at least 3 categories');
  }

  const pointCount = firstScores.length;
  const centerX = width / 2;
  const centerY = (height - 120) / 2 + 60; // Account for legend space + top padding for labels
  const outerRadius = Math.min(width - 120, height - 200) * 0.5; // Reduced size to leave room for labels
  const innerRadius = outerRadius * 0.5;

  const categories = firstScores.map(item => item.category);

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      height: '100%',
      backgroundColor: '#f9fafb'
    }}>
      <div style={{ 
        width: "100%", 
        height: "100%", 
        textAlign: 'center'
      }}>
        <svg 
          width="100%" 
          height="100%" 
          viewBox={`0 0 ${width} ${height}`}
          style={{
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            backgroundColor: 'white',
            maxWidth: `${width}px`,
            maxHeight: `${height}px`
          }}
        >
          <StarShape
            centerX={centerX}
            centerY={centerY}
            outerRadius={outerRadius}
            innerRadius={innerRadius}
            pointCount={pointCount}
            fill={colors.star}
          />
          
          <ConcentricRings
            centerX={centerX}
            centerY={centerY}
            outerRadius={outerRadius}
            pointCount={pointCount}
            ringCount={maxScore}
            strokeColor={colors.rings}
            maxScore={maxScore}
          />
          
          <DataLines
            centerX={centerX}
            centerY={centerY}
            outerRadius={outerRadius}
            firstScores={firstScores}
            latestScores={latestScores}
            colors={{
              first: colors.first,
              latest: colors.latest
            }}
            maxScore={maxScore}
          />
          
          <CategoryLabels
            centerX={centerX}
            centerY={centerY}
            outerRadius={outerRadius}
            categories={categories}
          />
          
          <Legend
            centerX={centerX}
            y={height - 30}
            labels={labels}
            colors={{
              first: colors.first,
              latest: colors.latest
            }}
          />
        </svg>
      </div>
    </div>
  );
};