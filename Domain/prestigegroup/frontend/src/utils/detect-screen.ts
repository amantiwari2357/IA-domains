import { headers } from "next/headers";
import MobileDetect from "mobile-detect";





 const deviceType = async (): Promise<string> => {
  const headerList = await headers();
  const userAgent = headerList.get("user-agent") || ""; 
  const md = new MobileDetect(userAgent);
  if (md.mobile()) {
    return "mobile";
  }
  return "desktop";
};

export default deviceType;