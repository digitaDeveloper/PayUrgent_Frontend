import { ApexOptions } from 'apexcharts';
import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { apiUrl } from '../../utils/constant';
import api from "../../service/axios/api"
import { toast } from 'react-toastify';


const ChartTwo= () => {
  const [series, setSeries] = useState([]);
  const [labels, setLabels] = useState([]);
  const [data, setData] = useState([]);

    useEffect(() => {

      async function fetchData() {
        try {
          const data = await api.get(`/dashboard/user-users-data`)
          setData( data.data.chartData);
        } catch (error) {
          toast.error(error.message)
        }
      }
      fetchData()
    }, []);
  useEffect(() => {
    
    const apiResponse = data

    const data1 = apiResponse;
    setSeries(data1.map((item) => item.userCount));
    setLabels(data1.map((item) => item.userType.toLocaleUpperCase()));
  }, [data]);

  const options = {
    colors: ['#3C50E0', '#80CAEE', '#FFA500', '#FF4560', '#00E396'],
    chart: {
      fontFamily: 'Satoshi, sans-serif',
      type: 'pie',
      height: 335,
    },
    labels: labels,
    legend: {
      position: 'bottom',
      fontFamily: 'Satoshi',
      fontWeight: 500,
      fontSize: '14px',
    },
    dataLabels: {
      enabled: true,
      formatter: (val, opts) => {
        return opts.w.config.series[opts.seriesIndex]; // Show actual value instead of percentage
      },
      style: {
        fontSize: '14px',
        fontWeight: 'bold',
        colors: ['#fff'],
      },
    },
  };

  return (
    <div className="col-span-12 rounded-sm border border-stroke bg-white p-4 shadow-default dark:border-strokedark dark:bg-boxdark xl:col-span-4">
      <div className="mb-4 justify-between sm:flex">
        <div>
          <h4 className="text-xl font-semibold text-black dark:text-white">Users</h4>
        </div>
      </div>

      <div>
        <div id="chartTwo" className="">
          <ReactApexChart options={options} series={series} type="pie" height={500} />
        </div>
      </div>
    </div>
  );
};

export default ChartTwo;
