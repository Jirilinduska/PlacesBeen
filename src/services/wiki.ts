
// TODO - nepotřebuji 
type WikiData = {
    query?: {
      pages?: {
        [key: string]: {
          thumbnail?: {
            source?: string;
            width?: number;
            height?: number;
          };
        };
      };
    }
}

export type FetchWikipediaImageServiceType =
| { success: true; imageUrl: string }
| { success: false; errMsg?: string }

export async function fetchWikipediaImageService(wikipedia: string): Promise<FetchWikipediaImageServiceType> {

    if (!wikipedia) return { success: false }
  
    const [lang, title] = wikipedia.split(":")
    const encodedTitle = encodeURIComponent(title)
  
    const url = `https://${lang}.wikipedia.org/w/api.php?action=query&titles=${encodedTitle}&prop=pageimages&format=json&pithumbsize=400&origin=*`
  
    try {
      const res = await fetch(url)
      const data: WikiData = await res.json()
  
      const pages = data.query?.pages
      const page = pages ? Object.values(pages)[0] : null
      const imageUrl = page?.thumbnail?.source

      if (imageUrl) {
        return { success: true, imageUrl };
      } else {
        return { success: false }
      }
      
      // TODO 
    } catch (err) {
      console.error("Wikipedia image fetch error:", err);
      return { success: false, errMsg: "Failed to fetch from Wikipedia API" };
    }
  }
  