import "./globals.css";
import ServiceWorkerRegister from "@/lib/client/providers/Component.sw.register";
import Client_provider_react_query from "@/lib/client/providers/Client.provider.react.query";
import Component_client_provider_toats_notification from "@/lib/client/providers/Client.provider.toats.notification";

// export const generateMetadata = (): Metadata => {
//   return {
//     title:{default:"",template:"%s"},
//     applicationName: "",
//     icons:[""],
//     appleWebApp: {
//       title: "",
//       capable: true,
//       startupImage: "",
//       statusBarStyle: "black-translucent",
//     },
//     other:{}
//   };
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir={`rtl`} className="font-kalameh">
      <body>
        <ServiceWorkerRegister />
        <ComponentClientProviderToatsNotification />
        <ClientProviderReactQuery>{children}</ClientProviderReactQuery>
      </body>
    </html>
  );
}
