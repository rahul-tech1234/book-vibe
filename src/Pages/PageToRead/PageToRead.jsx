import { use, useContext } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LabelList,
  Label,
  Tooltip,
} from 'recharts';
import { BookAppContext } from '../../BookContext/BookContext';
const totalAppsPromise=fetch('/booksData.json').then(res=>res.json());
//import { BarChart, Bar } from "recharts";
const PageToRead = () => {
   const {storeBooks,wishesList}=useContext(BookAppContext);
   const toalAppsLendgth=use(totalAppsPromise);
   const totalRead=storeBooks.length;
   const wishTotal=wishesList.length;
   //console.log(storeBooks.length,'storeBooks',wishesList,'wishesList');
   const colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', 'red', 'pink', 'black'];
   
const getPath = (x, y, width, height) => {
  return `M${x},${y + height}C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3}
  ${x + width / 2}, ${y}
  C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${x + width}, ${y + height}
  Z`;
};


const TriangleBar  = (props) => {
  const { x, y, width, height, index } = props;

  const color = colors[index % colors.length];

  return (
    <path
      strokeWidth={props.isActive ? 5 : 0}
      d={getPath(Number(x), Number(y), Number(width), Number(height))}
      stroke={color}
      fill={color}
      style={{
        transition: 'stroke-width 0.3s ease-out',
      }}
    />
  );
};

const CustomColorLabel = (props) => {
  const fill = colors[(props.index ?? 0) % colors.length];
  return <Label {...props} fill={fill} />;
};
const data = [
  {
    name: 'Total List',
    uv: `${toalAppsLendgth.length}`,
    //pv:`${toalAppsLendgth}`, 
  },  
  {
    name: 'Read List',
    //uv: 4000,
    uv:`${totalRead}`, 
    amt: 2400,
  },
  {
    name: 'Wish List',
    //uv: 3000,
    uv:`${wishTotal}`, 
    amt: 2210,
  }
];


    return (
        
<div className='mx-auto w-[250vh] h-[250vh]'>
<BarChart
      style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
      responsive
      data={data}
      margin={{
        top: 20,
        right: 0,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <Tooltip cursor={{ fillOpacity: 0.5 }} />
      <XAxis dataKey="name" />
      <YAxis width="auto" />
      <Bar dataKey="uv" fill="#8884d8" shape={TriangleBar} activeBar>
        <LabelList content={CustomColorLabel} position="top" />
      </Bar>
      {/* <RechartsDevtools /> */}
    </BarChart>

</div>

    );
};

export default PageToRead;