import AppInfo from "@/utils/web-meta";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: AppInfo.name,
        short_name: AppInfo.name,
        description: AppInfo.description,
        start_url: AppInfo.mainUrl,
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#ffffff",
        // icons: [
        //     {
        //         src: "/icon/web-app-manifest-192x192.png",
        //         sizes: "192x192",
        //         type: "image/png",
        //       },
        //       {
        //         src: "/icon/web-app-manifest-512x512.png",
        //         sizes: "512x512",
        //         type: "image/png",
        //       },
        // ],
    };
}