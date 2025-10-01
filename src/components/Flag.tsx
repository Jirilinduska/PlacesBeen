

type Props = {
  countryCode: string
  fontSize: number
}


export const Flag= ({ countryCode, fontSize }: Props) => {

    const getFlagEmoji = (code: string) => {
      return code
        .toUpperCase()
        .split("")
        .map((char) => String.fromCodePoint(127397 + char.charCodeAt(0)))
        .join("")
    }
  
    return <span style={{ fontSize: fontSize }}>{getFlagEmoji(countryCode)}</span>
}
  