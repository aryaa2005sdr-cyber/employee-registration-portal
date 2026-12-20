import React from "react";

function PayloadPreview({ payload }) {
  return (
    <div>
      <h3>Payload Preview</h3>
      <pre>{JSON.stringify(payload, null, 2)}</pre>
    </div>
  );
}

export default PayloadPreview;