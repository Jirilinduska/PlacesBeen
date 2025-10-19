"use client";

import { changeImageClerk, deleteProfileImg } from "@/app/actions";
import { borderRadius } from "@/constants/constants"
import { useUser } from "@clerk/nextjs";
import { Avatar, Box, Button, Card, CardContent, CircularProgress, Divider, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useSnackbar } from "notistack";
import { useEffect, useState } from "react";

export const ChangeProfileImage = () => {
  const { user } = useUser();
  const { enqueueSnackbar } = useSnackbar();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [img, setImg] = useState("");

  useEffect(() => {
    if (!user) return;
    setImg(user.imageUrl);
  }, [user]);

  const handleDelete = async () => {
    if (!user) return;
    setLoading(true);
    const result = await deleteProfileImg(user.id);
    if (result.success) {
      enqueueSnackbar("✅ Profile image removed", { variant: "success" });
      await user.reload();
      router.refresh();
    } else {
      enqueueSnackbar(result.errMsg || "Error while deleting", { variant: "error" });
    }
    setLoading(false);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!user) return;
    if (!e.target.files || e.target.files.length === 0) return;
    setLoading(true);
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("file", file);

    const result = await changeImageClerk(formData);

    if (result.success) {
      enqueueSnackbar("Image updated successfully", { variant: "success" });
      await user.reload();
      router.refresh();
    } else {
      enqueueSnackbar(result.errMsg || "Upload failed", { variant: "error" });
    }
    setLoading(false);
  };

  if (!user) return null;

  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: borderRadius,
        boxShadow: 3,
        p: 2,
      }}
    >
      <CardContent>
        <Typography variant="subtitle1" fontWeight="bold" mb={2}>
          Profile Image
        </Typography>

        <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
          <Avatar
            src={img || "/images/default_avatar.png"}
            alt="profile"
            sx={{
              width: 80,
              height: 80,
              border: "2px solid #eee",
              transition: "0.2s",
              "&:hover": { transform: "scale(1.05)" },
            }}
          />

          <Divider sx={{ width: "100%", my: 1 }} />

          <Box display="flex" gap={1.5}>
            <input
              type="file"
              accept="image/*"
              id="upload-profile"
              style={{ display: "none" }}
              onChange={handleUpload}
            />
            <label htmlFor="upload-profile">
              <Button
                variant="contained"
                component="span"
                size="small"
                disabled={loading}
              >
                {loading ? <CircularProgress size={18} /> : "Upload"}
              </Button>
            </label>

            <Button
              variant="outlined"
              color="error"
              size="small"
              onClick={handleDelete}
              disabled={loading}
            >
              {loading ? <CircularProgress size={18} /> : "Delete"}
            </Button>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};



// "use client";

// import { changeImageClerk, deleteProfileImg } from "@/app/actions"
// import { borderRadius } from "@/constants/constants"
// import { useUser } from "@clerk/nextjs"
// import { Box, Button, Typography } from "@mui/material"
// import { useRouter } from "next/navigation"
// import { useSnackbar } from "notistack"
// import { useEffect, useState } from "react"

// export const ChangeProfileImage = () => {

//     const { user } = useUser()
//     const { enqueueSnackbar } = useSnackbar()
//     const router = useRouter()

//     const [loading, setLoading] = useState(false)
//     const [img, setImg] = useState("")

//     useEffect(() => {
//         if(!user) return
//         setImg(user.imageUrl)
//     }, [user])

//     const handleDelete = async() => {
//         setLoading(true)
//         if(!user) return
//         const result = await deleteProfileImg(user.id)
//         if(result.success) {
//             enqueueSnackbar("Image deleted", { variant: "success" })
//             await user.reload()
//             router.refresh()
//         } else {
//             enqueueSnackbar(result.errMsg, { variant: "success" })
//         }
//         setLoading(false)
//     }

//     const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
//         if(!user) return
//         if (!e.target.files || e.target.files.length === 0) return
//         setLoading(true)
//         const file = e.target.files[0]
//         const formData = new FormData()
//         formData.append("file", file)
    
//         const result = await changeImageClerk(formData)

//         if(result.success) {
//             enqueueSnackbar("Image updated", { variant: "success" })
//             await user.reload()
//             router.refresh()
//         } else {
//             enqueueSnackbar(result.errMsg, { variant: "success" })
//         }
//         setLoading(false)
//       }

//     if(!user) return null

//     return (
//         <Box display="flex" alignItems="center" justifyContent="space-between" border="1px solid black" borderRadius={borderRadius} p={1}>
//           <Typography fontSize={12}>Profile image:</Typography>
    
//           <Box width={50} height={50}>
//             <img src={img || "/images/default_avatar.png"} alt="profile_image" className="w-full h-full rounded-full" />
//           </Box>
    
//           <Box display="flex" gap={2}>
//             <input
//               type="file"
//               name="file"
//               accept="image/*"
//               id="upload-images"
//               style={{ display: "none" }}
//               onChange={handleUpload}
//             />
//             <label htmlFor="upload-images">
//               <Button loading={loading} variant="contained" size="small" component="span">
//                 Upload
//               </Button>
//             </label>
//           </Box>
    
//           <Button loading={loading} onClick={handleDelete} color="error" variant="contained" size="small">
//             Delete
//           </Button>
//         </Box>
//       )
//     }