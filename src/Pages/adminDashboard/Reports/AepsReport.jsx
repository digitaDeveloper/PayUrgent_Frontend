import React from 'react'
import Reports from '../../../Components/BasicTable/ReportTable';

const AepsReport = () => {
    return (
        <div>
          <Reports entity={"Transaction"} report_id={"2_11"} />
        </div>
      );
}

export default AepsReport
