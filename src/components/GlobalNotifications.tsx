
"use client";

import { borderRadius } from "@/constants/constants"
import { Box, IconButton, Tooltip, Typography } from "@mui/material"
import ReplayCircleFilledIcon from '@mui/icons-material/ReplayCircleFilled';
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { ModalCreateGlobalNotif } from "./ModalCreateGlobalNotif"

export const GlobalNotifications = () => {
  return (
    <Box>

        <ModalCreateGlobalNotif />

        <Box boxShadow={3} p={2} mb={4} borderRadius={borderRadius}>

            <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box display="flex" alignItems="center" gap={1}>
                    <Box>
                        <img
                            width={50}
                            height={50}
                            className="rounded-full"
                            src="/images/earth_logo.png"
                            alt="notification_image"
                        />
                    </Box>   
                    <Typography fontWeight={600}>Title of the notification</Typography>
                </Box>
                <Typography>10 days ago</Typography>
            </Box>

            <Typography>Distinctio nulla sint dolore fugiat obcaecati iusto adipisci molestiae autem sunt minima ipsa dicta consequuntur, tenetur id repudiandae, impedit illo quasi ab vel delectus dolor! Non provident ea, totam expedita ipsum placeat laboriosam ut voluptatum quisquam quo enim eum nisi fugit illum reiciendis harum quam in, accusantium vitae. Sed aliquam eligendi autem nisi perferendis magni numquam sapiente officia, natus tempora, ex enim ad omnis aut maiores accusamus. In quis ab rerum alias beatae ipsam explicabo impedit laudantium, at voluptates recusandae, sapiente ducimus. Architecto qui dolorum mollitia hic? Ex, obcaecati sed alias suscipit possimus esse? Ducimus labore, qui voluptate eveniet iste aut ab corrupti voluptatum officiis optio reiciendis non ipsa expedita tempora deleniti repudiandae repellendus nemo ipsam vel recusandae distinctio sunt reprehenderit deserunt minima! Dicta harum delectus cumque repellendus corrupti sit officia eum totam adipisci atque maiores repudiandae perferendis sint ipsa, reprehenderit maxime nesciunt laboriosam optio? Nisi animi iure culpa dolorum quaerat exercitationem eius libero? Libero, nobis.</Typography>

            <Box my={2}>
                <Tooltip title="Re-Send">
                    <IconButton color="success">
                        <ReplayCircleFilledIcon />
                    </IconButton>
                </Tooltip>
                <Tooltip title="Delete">
                    <IconButton color="error">
                        <DeleteForeverIcon />
                    </IconButton>
                </Tooltip>
            </Box>

        </Box>
    </Box>
  );
};