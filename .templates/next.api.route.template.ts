import { type NextRequest, NextResponse } from "next/server";

// ------------------ rate limit ------------------

const requests = new Map<string, { count: number; reset: number }>();

const rateLimit = (request: NextRequest, limit = 10, windowMs = 60_000) => {
  const now = Date.now();

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";

  const current = requests.get(ip);

  if (!current || now > current.reset) {
    requests.set(ip, {
      count: 1,
      reset: now + windowMs,
    });

    return true;
  }

  if (current.count >= limit) {
    throw new Error("to many requests");
  }

  current.count++;
};

export { rateLimit };

// ------------------ endpoint's methods ------------------

const POST = async (
  req: NextRequest,
  { params: paramsRaw }: { params: Promise<{}> },
) => {
  try {
    // rate limit

    //

    // const params = await paramsRaw;

    // const searchParamsRaw = req.nextUrl.searchParams;
    // const searchParams = Object.fromEntries(searchParamsRaw);

    // const body = await req.json();

    // const formDataRaw = await req.formData();
    // const formData = Object.fromEntries(formDataRaw);

    //

    // validatedInput = validate_function

    // if(!validatedInput.succes) {}

    // data

    return NextResponse.json({}, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({}, { status: 400 });
  } finally {
  }
};

const GET = async (
  req: NextRequest,
  { params: paramsRaw }: { params: Promise<{}> },
) => {
  try {
    // rate limit

    //

    // const params = await paramsRaw;

    // const searchParamsRaw = req.nextUrl.searchParams;
    // const searchParams = Object.fromEntries(searchParamsRaw);

    //

    // validatedInput = validate_function

    // if(!validatedInput.succes) {}

    // data

    return NextResponse.json({}, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({}, { status: 400 });
  } finally {
  }
};

const PUT = async (
  req: NextRequest,
  { params: paramsRaw }: { params: Promise<{}> },
) => {
  try {
    // rate limit

    //

    // const params = await paramsRaw;

    // const searchParamsRaw = req.nextUrl.searchParams;
    // const searchParams = Object.fromEntries(searchParamsRaw);

    // const body = await req.json();

    // const formDataRaw = await req.formData();
    // const formData = Object.fromEntries(formDataRaw);

    //

    // validatedInput = validate_function

    // if(!validatedInput.succes) {}

    // data

    return NextResponse.json({}, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({}, { status: 400 });
  } finally {
  }
};

const DELETE = async (
  req: NextRequest,
  { params: paramsRaw }: { params: Promise<{}> },
) => {
  try {
    // rate limit

    //

    // const params = await paramsRaw;

    // const searchParamsRaw = req.nextUrl.searchParams;
    // const searchParams = Object.fromEntries(searchParamsRaw);

    //

    // validatedInput = validate_function

    // if(!validatedInput.succes) {}

    // data

    return NextResponse.json({}, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({}, { status: 400 });
  } finally {
  }
};

// export { POST, GET, PUT, DELETE };
