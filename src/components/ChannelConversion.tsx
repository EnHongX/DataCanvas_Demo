import { Card } from 'antd';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { channelConversionData } from '../mock/data';

const ChannelConversion = () => {
  return (
    <Card className="card" title="渠道转化">
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={channelConversionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="channel" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Bar yAxisId="left" dataKey="visit" name="访问量" fill="#8884d8" />
            <Bar yAxisId="left" dataKey="conversion" name="转化量" fill="#82ca9d" />
            <Bar yAxisId="right" dataKey="rate" name="转化率" fill="#ffc658" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default ChannelConversion;
