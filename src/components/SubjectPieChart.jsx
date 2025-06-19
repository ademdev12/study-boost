import { FaChartPie } from 'react-icons/fa';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { formatTime } from '../utils/formatTime';
import './SubjectPieChart.css';

function SubjectPieChart({ data, totalTime }) {
  const getColor = (index) => {
    const hue = (index * 137.5) % 360;
    return `hsl(${hue}, 70%, 50%)`;
  };

  const chartData = data.map(item => ({
    name: item.name,
    value: item.value,
    percentage: totalTime > 0 ? ((item.value / totalTime) * 100).toFixed(1) : 0,
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const { name, value } = payload[0];
      return (
        <div className="custom-tooltip">
          <p>{`${name}: ${formatTime(value)}`}</p>
          <p>{`Percentage: ${(value / totalTime * 100).toFixed(1)}%`}</p>
        </div>
      );
    }
    return null;
  };

  const renderLegend = (props) => {
    const { payload } = props;
    return (
      <ul className="custom-legend">
        {payload.map((entry, index) => (
          <li key={`item-${index}`} className="legend-item">
            <span
              className="legend-color"
              style={{ backgroundColor: getColor(index) }}
            />
            <span className="legend-text">
              {`${entry.value} (${chartData[index].percentage}%)`}
            </span>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="pie-chart-container">
      <h3><FaChartPie /> Subject Breakdown</h3>
      {chartData.length > 0 ? (
        <PieChart width={400} height={350}>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            labelLine={false}
            label={false}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getColor(index)} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend content={renderLegend} />
        </PieChart>
      ) : (
        <p>No data for chart.</p>
      )}
    </div>
  );
}

export default SubjectPieChart;
