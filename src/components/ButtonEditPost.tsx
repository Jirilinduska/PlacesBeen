import EditIcon from '@mui/icons-material/Edit';
import { IconButton, Tooltip } from "@mui/material"
import Link from 'next/link'

export const ButtonEditPost = ({ postID } : { postID: string }) => {

  return (
    <Tooltip title="Edit post">
        <IconButton LinkComponent={Link} href={`/post/${postID}/edit`}>
            <EditIcon />
        </IconButton>
    </Tooltip>
  );
};