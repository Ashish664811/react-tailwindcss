import { useRouteError } from "react-router-dom";

const Error = () => {
  const err = useRouteError();
  console.log(err);

  return (
    <div>
      <h1>oooOOPS Something Went Wrong</h1>
      <h2>{err?.message || err?.data || "Unknown Error"}</h2>
      <h3>
        {err?.status} : {err?.statusText}
      </h3>
    </div>
  );
};

export default Error;
