import { Steps } from "antd";

const CustomizedTimeline = ({ currentStep = 1, errorSteps = [], setStep }) => {
  const steps = [
    { title: "Personal Info", description: "Personal info of user." },
    { title: "Company Info", description: "Company/Shop info of user." },
    { title: "Bank Info", description: "Bank info of user" },
    { title: "KYC", description: "Kyc documents of user." }
  ];

  return (
    <Steps
      direction="vertical"
      style={{
        width: "220px"
      }}
      current={currentStep}
      onChange={setStep}
      items={steps.map((step, index) => ({
        title: step.title,
        description: step.description,
        status: errorSteps.includes(index)
          ? "error" // Show error if step has an error
          : index < currentStep
          ? "finish" // Mark previous steps as finished
          : index === currentStep
          ? "process" // Current step in progress
          : "wait", // Future steps
      }))}
    />
  );
};

export default CustomizedTimeline;
