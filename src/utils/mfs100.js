export async function makeRequest(
  url,
  method,
  headers,
  body = null,
  signal = null
) {
  try {
    const response = await fetch(url, {
      method,
      headers,
      body,
      signal,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP error: ${response.status} - ${errorText}`);
    }

    return await response.text();
  } catch (error) {
    if (error.name === "AbortError") {
      console.warn("Fetch aborted");
    } else {
      console.error("Request failed", error);
    }
    throw error;
  }
}

export function parseXMLResponse(xmlString) {
  const parser = new DOMParser();
  return parser.parseFromString(xmlString, "application/xml");
}

export async function checkDeviceConnection() {
  const base_url = "http://127.0.0.1:";
  const headers = {
    "Content-Type": "application/xml",
    Accept: "application/xml",
  };

  for (let port = 11100; port <= 11120; port++) {
    const url = `${base_url}${port}/`;

    try {
      const xmlText = await makeRequest(url, "RDSERVICE", headers);
      const xmlDoc = parseXMLResponse(xmlText);
      const status = xmlDoc.documentElement.getAttribute("status");
      if (status == "READY") {
        return true;
      }
    } catch (error) {}
  }

  return false;
}

let captureAbortController = null;

export async function handleCapture(
  deviceName,
  type = false,
  isPaySprint = ""
) {
  if (captureAbortController) {
    captureAbortController.abort();
  }

  captureAbortController = new AbortController();
  const base_url = "http://127.0.0.1:";
  const headers = {
    "Content-Type": "text/xml",
    Accept: "text/xml",
  };
  let PIDOPTS = "";
  if (type) {
    PIDOPTS =
      '<PidOptions ver="1.0">' +
      '<Opts env="P" fCount="1" fType="2" iCount="0" iType="" pCount="0" pType="" format="0" pidVer="2.0" timeout="10000" otp="" wadh="" posh=""/>' +
      "</PidOptions>";
  } else {
    PIDOPTS =
      '<?xml version="1.0"?> <PidOptions ver="1.0"> <Opts fCount="1" fType="2" iCount="0" pCount="0" format="0" pidVer="2.0" timeout="20000" posh="UNKNOWN" env="P" wadh=TF/lfPuh1n4ZY1xizYpqikIBm+gv65r51MFNek4uwNw="/> <CustOpts><Param name="mantrakey" value="" /></CustOpts> </PidOptions>';
  }

  if (isPaySprint == "paysprint1") {
    PIDOPTS =
      '<PidOptions ver="1.0">' +
      '<Opts env="P" fCount="1" fType="2" iCount="0" iType="" pCount="0" pType="" format="0" pidVer="2.0" timeout="10000" otp="" wadh="18f4CEiXeXcfGXvgWA/blxD+w2pw7hfQPY45JMytkPw=" posh=""/>' +
      "</PidOptions>";
  }
  if (isPaySprint == "paysprint2") {
    PIDOPTS =
      '<PidOptions ver="1.0">' +
      '<Opts env="P" fCount="1" fType="2" iCount="0" iType="" pCount="0" pType="" format="0" pidVer="2.0" timeout="10000" otp="" wadh="E0jzJ/P8UopUHAieZn8CKqS4WPMi5ZSYXgfnlfkWjrc=" posh=""/>' +
      "</PidOptions>";
  }

  for (let port = 11100; port <= 11120; port++) {
    let url;
    if (deviceName.toLowerCase().includes("mantra")) {
      url = `${base_url}${port}/rd/capture`;
    } else {
      url = `${base_url}${port}/capture`;
    }
    try {
      const xmlText = await makeRequest(url, "CAPTURE", headers, PIDOPTS);
      const xmlDoc = parseXMLResponse(xmlText);
      debugger;
      const errCode = xmlDoc.querySelector("Resp").getAttribute("errCode");
      const errInfo = xmlDoc.querySelector("Resp").getAttribute("errInfo");
      console.log(`Capture response from port ${port}:`, xmlText);
      if (errCode === "0" && xmlText) {
        console.log(`Capture1`);
        return xmlText;
      } else {
        console.log(`Capture2`);
        toast.error(errInfo);
        return;
      }
    } catch (error) {
      if (error.name === "AbortError") {
        console.warn(`Request on port ${port} was aborted`);
        return; // Or you can throw or ignore silently
      }
    }
  }
  throw new Error(
    "Unable to capture finger. Please check the connection or try again"
  );
}
