import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from "@mui/material"
import { CircleCheck, CircleX } from "lucide-react"

export default function DisplayMessage({ open, handleClose, error }: { open: boolean, handleClose: () => void, error: boolean }) {
  const StatusIcon = error ? CircleX : CircleCheck

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth className="email-result-dialog">
      <DialogTitle className="email-result-title">
        <Box className={`email-result-icon${error ? " is-error" : ""}`}><StatusIcon size={23} strokeWidth={1.8} aria-hidden="true" /></Box>
        <Typography component="h2">{error ? "Message not sent" : "Message sent"}</Typography>
      </DialogTitle>
      <DialogContent className="email-result-content">
        <Typography component="p">
          {error ? "Sorry, something went wrong while sending your message. Please try again later." : "Thanks for reaching out. Your message has been delivered, and I’ll get back to you soon."}
        </Typography>
      </DialogContent>
      <DialogActions className="email-result-actions">
        <Button className="email-dialog-submit" onClick={handleClose}>Got it</Button>
      </DialogActions>
    </Dialog>
  )
}
