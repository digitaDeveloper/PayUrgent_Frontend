import React from "react";
import "./Docs.css";

const Docs = ({ apiData }) => {
  console.log(apiData);
  
  return (
    <div className="d-flex">
      {/* Left Sidebar for API Navigation */}

      {/* Main Content Area */}
      <div className="mainDoc">
        <strong style={{ fontSize: '1.5rem' }}>BASE URL :</strong><span style={{ fontSize: '1.5rem', color: "red" }}> http://api.a2zpay.in</span>
        {apiData.apis.map((api, index) => (
          <section
            key={index}
            id={api.title.replace(/\s+/g, "-").toLowerCase()}
            style={{ paddingTop: '2rem' }}
          >
            <header className="apiHeader">
              <h3>{api.title}</h3>
            </header>

            {/* API Endpoint and Method */}
            <div className="apiEndpoint">
              <span className="method">{api.method}</span>
              <span className="url">{api.url}</span>

            </div>
            <p>{api.description}</p>

            <h5 className="mt-3"> Notes</h5>

            {
              api.notes && <>
              <ul>
                {
                  api.notes.map((note)=>{
                    return <li>{note}</li>
                  })
                }

              </ul>
              </>
            }

            <hr />

            {/* Request Parameters */}
            <div className="reqparams">
              <h4>Request Parameters</h4>
              <table className="paramsTable">
                <thead>
                  <tr>
                    <th>Parameter</th>
                    <th>Type</th>
                    <th>Description</th>
                    <th>Required</th>
                  </tr>
                </thead>
                <tbody>
                  {api.parameters.map((param, index) => (
                    <tr key={index}>
                      <td>{param.name}</td>
                      <td>{param.type}</td>
                      <td>{param.description}</td>
                      <td>{param.required ? "True" : "False"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Example Request in JavaScript */}
            <div className="codeSnippet">
              <h4>Example Request</h4>
              <pre>
                <code>{`
fetch('${api.url}', {
  method: '${api.method}',
  headers: {
    'Content-Type': ${apiData.apis[0].title == "Upload User Kyc Doc Files" ? "multipart/formdata" : 'application/json'},
    'Authorization': 'Bearer <token>'
  },
  body: JSON.stringify(${JSON.stringify(api.exampleRequest, null, 2)})
})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));
                `}</code>
              </pre>
            </div>

            {/* Example Response */}
            <div className="codeSnippet">
              <h4>Example Response Success</h4>
             {Array.isArray(api.exampleResponseSuccess) ? api.exampleResponseSuccess.map((res)=>{
                return <pre>
                <code>{JSON.stringify(res, null, 2)}</code>
              </pre>
             }) : <pre>
                <code>{JSON.stringify(api.exampleResponseSuccess, null, 2)}</code>
              </pre>}
              
            </div>

            {api.exampleResponsePending && <div className="codeSnippet">
              <h4>Example Response Pending</h4>
              <pre>
                <code>{JSON.stringify(api.exampleResponsePending, null, 2)}</code>
              </pre>
            </div>
            }
            <div className="codeSnippet">
              <h4>Example Response Error</h4>
              <pre>
                <code>{JSON.stringify(api.exampleResponseError, null, 2)}</code>
              </pre>
            </div>
          </section>
        ))}

        {/* Playground Section */}
      </div>
      <div className="playground">
        <h4>Playground</h4>
        <p>Test the API by copying the code below:</p>
        <pre>
          <code>{`
fetch('${apiData.apis[0].url}',
    {
    method: '${apiData.apis[0].method}',
    headers: {
    'Content-Type': ${apiData.apis[0].title == "Upload User Kyc Doc Files" ? "multipart/formdata" : 'application/json'},
    'Authorization': 'Bearer <token>'
    },
    body: JSON.stringify(${JSON.stringify(apiData.apis[0].exampleRequest, null, 2)
            })
    })
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error('Error:', error));
        `}</code>
        </pre>
      </div>
    </div>
  );
};

export default Docs;
