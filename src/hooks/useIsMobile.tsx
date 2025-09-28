import { useEffect, useState } from "react"


export const useIsMobile = () => {

    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
      if (typeof window === "undefined") return
      
      const handleResize = () => {
        setIsMobile(window.innerWidth <= 900); // md = 900
      }
      handleResize()
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, [])

  return isMobile
};