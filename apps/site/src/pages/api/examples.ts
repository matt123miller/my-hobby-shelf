import { type NextApiRequest, type NextApiResponse } from "next";

import { listExamples } from "@repo/db";

const examples = async (req: NextApiRequest, res: NextApiResponse) => {
  const examples = await listExamples();
  res.status(200).json(examples);
};

export default examples;
