import { Typography } from "@mui/material"

type Props = {
    errMsg: string
}

export const CreatePostErrMsg = ({ errMsg } : Props) => {
  return <Typography color="error" my={2} fontWeight={600}>{errMsg}</Typography>
};