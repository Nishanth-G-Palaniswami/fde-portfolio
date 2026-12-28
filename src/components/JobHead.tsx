import type { JobHeading } from "../content/types";
import Text from "./Text";

export default function JobHead({ job, id }: { job: JobHeading; id?: string }) {
  return (
    <div className="job" id={id}>
      <div>
        <h2 className="title">{job.company}</h2>
        <p>
          <Text>{job.summary}</Text>
        </p>
      </div>
      <p className="when">
        {job.role}
        <br />
        {job.period}
      </p>
    </div>
  );
}
