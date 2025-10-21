import React, { useCallback, useMemo, useState } from "react";
import { Tabs, Table, Button } from "antd";

const { TabPane } = Tabs;

const PlanComponent = ({opName, circle, DATA, setAmount,toggle,setSelectedPlan}) => {
  
  const [selectedCategory, setSelectedCategory] = useState("FULLTT");
  const handleTabChange = (key) => {
    setSelectedCategory(key);
  };

  const getColumns = useCallback(() => {
    if (selectedCategory && DATA[selectedCategory]) {
      const firstPlan = DATA[selectedCategory][0];
      return Object.keys(firstPlan)
        .filter((key) => key.toLocaleLowerCase() !== "commissionamount") // Exclude "commissionamount"
        .map((key) => ({
          title: key.charAt(0).toUpperCase() + key.slice(1), // Capitalize the first letter
          dataIndex: key,
          key: key,
        }));
    }
    return [];
  }, [selectedCategory, DATA]);
  

  const columns = useMemo(() => getColumns(), [getColumns]);

  function handleRowClick(plan) {
    debugger
    setSelectedPlan(plan)
    setAmount(plan?.rs || plan.price)
    toggle()  
  }
  const actionColumns = [
    {
      title: "Action",
      key: "action",
      render: (_, plan) => (
        <Button onClick={() => handleRowClick(plan)}>
          Recharge Now
        </Button>
      ),
    },
  ];
  // const columns = [
  //   { title: "Price", dataIndex: "rs", key: "rs" },
  //   { title: "Validity", dataIndex: "validity", key: "validity" },
  //   { title: "Description", dataIndex: "desc", key: "desc" },
  // ];

  return (
    <div>
      <Tabs defaultActiveKey="FULLTT" onChange={handleTabChange}>
        {Object.keys(DATA).map((category) => (
          <TabPane tab={category} key={category}>
          <span style={{fontSize: '1rem', fontWeight: 600 }}>Browse plans for {opName} - {circle}</span>
            {DATA[selectedCategory] ? <Table
              dataSource={DATA[selectedCategory]}
              columns={columns.concat(actionColumns)}
              pagination={false}
              rowKey="rs"
              style={{
                maxHeight: "450px",
                overflowY: "auto",
              }}
            />: <span>No plan available !!!</span>}
          </TabPane>
        ))}
      </Tabs>
    </div>
  );
};

export default PlanComponent;

// import React, { useState, useEffect, useMemo, useCallback } from "react";
// import { Tabs, Table } from "antd";

// const { TabPane } = Tabs;

// const PlanComponent = ({ DATA }) => {
//   const [selectedCategory, setSelectedCategory] = useState(null);

//   useEffect(() => {
//     if (DATA && Object.keys(DATA).length > 0) {
//       setSelectedCategory(Object.keys(DATA)[0]);
//     }
//   }, [DATA]);

//   const getColumns = useCallback(() => {
//     if (selectedCategory && DATA[selectedCategory]) {
//       const firstPlan = DATA[selectedCategory][0];
//       return Object.keys(firstPlan).map((key) => ({
//         title: key.charAt(0).toUpperCase() + key.slice(1),
//         dataIndex: key,
//         key: key,
//       }));
//     }
//     return [];
//   }, [selectedCategory, DATA]);

//   const columns = useMemo(() => getColumns(), [getColumns]);

//   const handleTabChange = (key) => {
//     setSelectedCategory(key);
//   };

//   return (
//     <div>
//       <Tabs activeKey={selectedCategory} onChange={handleTabChange}>
//         {Object.keys(DATA).map((category) => (
//           <TabPane tab={category} key={category}>
//             <Table dataSource={DATA[category]} columns={columns} rowKey="rs" pagination={false} />
//           </TabPane>
//         ))}
//       </Tabs>
//     </div>
//   );
// };

// export default PlanComponent;
