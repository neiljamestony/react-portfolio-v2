import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Stack, Button, CircularProgress, IconButton, Typography, Box } from "@mui/material"
import { Mail, Send, X } from "lucide-react"
import emailJs from "@emailjs/browser"
import React from "react"
import DisplayMessage from "./DisplayMessage"

export default function SendEmail({ open, handleClose }: { open: boolean, handleClose: () => void }) {
  const service_id = "service_kqxbb4c"
  const template_id = "portfolio-v2-template-id"
  const public_key = "OZZ4-r3MEYk1cIPi3"

  const [loading, setLoading] = React.useState(false)
  const [displayMessage, setOpenDisplayMessage] = React.useState(false)
  const [hasError, setStatus] = React.useState(false)
  const [formData, setFormData] = React.useState({
    from_name: "",
    message: "",
    to_email: "",
  })
  const disabled_send_button = formData.from_name === "" && formData.message === "" && !loading;
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  const resetForm = () => {
    setFormData({ from_name: "", message: "", to_email: "" })
    handleClose();
  }

  const handleSendEmail = async () => {
    try {
      setLoading(true)
      const response = await emailJs.send(service_id, template_id, formData, public_key)
      setStatus(response.status !== 200)
    } catch (error: unknown) {
      console.error(error)
      setStatus(true)
    } finally {
      setLoading(false)
      setOpenDisplayMessage(true)
      resetForm()
    }
  }

  return (
    <>
      <Dialog open={open} onClose={loading ? undefined : handleClose} maxWidth="sm" fullWidth className="email-dialog">
        <DialogTitle className="email-dialog-title">
          <Box className="email-dialog-heading">
            <Box className="email-dialog-icon"><Mail size={20} aria-hidden="true" /></Box>
            <Box>
              <Typography component="span" className="email-dialog-eyebrow">LET’S CONNECT</Typography>
              <Typography component="h2" className="email-dialog-heading-text">Send me a message</Typography>
            </Box>
          </Box>
          <IconButton className="email-dialog-close" aria-label="Close email form" onClick={handleClose} disabled={loading}>
            <X size={18} aria-hidden="true" />
          </IconButton>
        </DialogTitle>
        <DialogContent className="email-dialog-content">
          <Typography component="p" className="email-dialog-description">Have a project in mind or want to say hello? Leave a message below.</Typography>
          <Box className="email-recipient">
            <Box className="email-recipient-icon"><Send size={15} aria-hidden="true" /></Box>
            <Box>
              <Typography component="span" className="email-recipient-label">TO</Typography>
              <Typography component="p" className="email-recipient-address">nvalerio747@gmail.com</Typography>
            </Box>
          </Box>
          <Stack className="email-fields" spacing={2}>
            <TextField
              id="sender-name"
              name="from_name"
              label="Your name"
              placeholder="How should I address you?"
              value={formData.from_name}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              id="sender-message"
              name="message"
              label="Message"
              placeholder="Tell me a little about what you have in mind..."
              value={formData.message}
              onChange={handleChange}
              multiline
              minRows={4}
              maxRows={7}
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions className="email-dialog-actions">
          <Button className="email-dialog-cancel" onClick={resetForm} disabled={loading}>Cancel</Button>
          <Button className="email-dialog-submit" onClick={handleSendEmail} disabled={disabled_send_button} startIcon={loading ? <CircularProgress size={16} /> : <Send size={15} />}>
            {loading ? "Sending message…" : "Send message"}
          </Button>
        </DialogActions>
      </Dialog>
      <DisplayMessage open={displayMessage} error={hasError} handleClose={() => setOpenDisplayMessage(false)} />
    </>
  )
}
