import { rateLimit } from "@/lib/utils/rate.limit";
import { type NextRequest, NextResponse } from "next/server";

const GET = async (
  req: NextRequest,
  { params: paramsRaw }: { params: Promise<{ filename: string }> },
) => {
  try {
    rateLimit(req);

    const params = await paramsRaw;

    return new NextResponse(null, {
      headers: { "X-Accel-Redirect": `/media/${params.filename}.png` },
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "got error during getting file, try again later" },
      { status: 400 },
    );
  } finally {
  }
};

export { GET };
