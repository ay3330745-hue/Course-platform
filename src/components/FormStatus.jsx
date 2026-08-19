// Every form in this app renders its submit result the same way:
//   {status.text && <p className={`form-status ${status.type}`}>{status.text}</p>}
// with `.form-status` / `.success` / `.error` styled once, globally, in
// index.css. This component is that line, written once.
//
// Usage: const [status, setStatus] = useState({ type: "", text: "" });
//        <FormStatus status={status} />
function FormStatus({ status }) {
  if (!status?.text) return null;

  return <p className={`form-status ${status.type}`}>{status.text}</p>;
}

export default FormStatus;
