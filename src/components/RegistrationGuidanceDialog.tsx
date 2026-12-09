import { useState } from "react";
import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import QuestionMarkOutlinedIcon from '@mui/icons-material/QuestionMarkOutlined';
import CloseIcon from "@mui/icons-material/Close";
import ReactPlayer from "react-player";

const guidanceVideos = [
  {
    title: "Student registration",
    fileName: "1. Student Registation.mp4",
  },
  {
    title: "Teacher registration",
    fileName: "2. Teacher Registation.mp4",
  },
  {
    title: "Parent registration",
    fileName: "3. Parent Registation.mp4",
  },
];

const videoFiles = import.meta.glob<string>(
  "../assets/manuals/1. Registation Video/*.mp4",
  { eager: true, query: "?url", import: "default" }
);

const getVideoUrl = (fileName: string): string | undefined =>
  Object.entries(videoFiles).find(([path]) => path.endsWith(`/${fileName}`))?.[1];

function RegistrationGuidanceDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <IconButton
        aria-label="Open registration guidance videos"
        title="Registration guidance"
        onClick={() => setOpen(true)}
        sx={{
          position: "absolute",
          top: 16,
          left: 16,
          zIndex: 1,
          color: "var(--pallet-blue)",
          bgcolor: "background.paper",
          boxShadow: 1,
          "&:hover": { bgcolor: "grey.100" },
        }}
      >
        <QuestionMarkOutlinedIcon fontSize="small"/>
      </IconButton>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="lg"
        aria-labelledby="registration-guidance-title"
      >
        <DialogTitle
          id="registration-guidance-title"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          Registration guidance videos
          <IconButton
            aria-label="Close registration guidance"
            onClick={() => setOpen(false)}
            edge="end"
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
              gap: 2,
              py: 1,
            }}
          >
            {guidanceVideos.map((video) => {
              const videoUrl = getVideoUrl(video.fileName);

              return (
                <Stack key={video.fileName} spacing={1}>
                  <Typography variant="subtitle1" fontWeight={600}>
                    {video.title}
                  </Typography>
                  {videoUrl ? (
                    <Box
                      sx={{
                        position: "relative",
                        aspectRatio: "16 / 9",
                        overflow: "hidden",
                        borderRadius: 1,
                        bgcolor: "black",
                      }}
                    >
                      <ReactPlayer
                        url={videoUrl}
                        controls
                        width="100%"
                        height="100%"
                        style={{ position: "absolute", inset: 0 }}
                      />
                    </Box>
                  ) : (
                    <Typography color="text.secondary">
                      This video is currently unavailable.
                    </Typography>
                  )}
                </Stack>
              );
            })}
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default RegistrationGuidanceDialog;
