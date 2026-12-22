// "use client"

// export const generateMetadata = async ({
//   params,
//   searchParams,
// }: {
//   params: Promise<Record<string, string>>;
//   searchParams: Promise<Record<string, string>>;
// }): Promise<Metadata> => {
//   return {
//     title: "",
//     description: "",
//     keywords: [""],
//     openGraph: {
//       title: "",
//       description: "",
//       siteName: "",
//       locale: "",
//     },
//     robots: {
//       index: true,
//       follow: true,
//       nocache: false,
//       googleBot: {
//         index: true,
//         follow: true,
//         "max-snippet": -1,
//         "max-image-preview": "large",
//         "max-video-preview": -1,
//       },
//     },
//     twitter: {
//       card: "summary_large_image",
//       title: "",
//       description: "",
//       creator: "",
//       images: [],
//     },
//   };
// };

const page = ({
  params,
  searchParams,
}: {
  params: Promise<{}>;
  searchParams: Promise<{}>;
}) => {
  try {
    // data
  } catch (error) {
    console.log(error);
  }

  return <div></div>;
};

// export default page;
