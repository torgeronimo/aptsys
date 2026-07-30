import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { supabase } from '@/lib/supabase'
import { toast } from 'sonner'

interface SettingsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SettingsDialog({ open, onOpenChange }: SettingsDialogProps) {
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const passwordsMatch = newPassword && newPassword === confirmPassword

  const handleChangePassword = async () => {
    if (!newPassword || !confirmPassword) {
      toast.error('Please fill both password fields.')
      return
    }

    if (!passwordsMatch) {
      toast.error('Passwords do not match.')
      return
    }

    setLoading(true)
    const { error } = await supabase.auth.updateUser({ password: newPassword })
    setLoading(false)

    if (error) {
      toast.error(error.message)
      return
    }

    toast.success('Password updated successfully.')
    setNewPassword('')
    setConfirmPassword('')
  }

  const handleDeleteAccount = async () => {
    setDeleteLoading(true)
    setDeleteLoading(false)
    toast.error(
      'Account deletion requires a secure backend service. This must be implemented with a server-side service_role endpoint.'
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Account Settings</DialogTitle>
          <DialogDescription>
            Manage your password and account actions. Delete account requires a secure backend.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 pt-4">
          <section className="space-y-4 rounded-lg border border-border bg-muted p-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold">Change Password</p>
                <p className="text-xs text-muted-foreground">Update your account password instantly.</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="new-password">New password</Label>
                <Input
                  id="new-password"
                  type="password"
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm password</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                />
              </div>
              <Button onClick={handleChangePassword} disabled={loading || !passwordsMatch}>
                {loading ? 'Updating…' : 'Update password'}
              </Button>
            </div>
          </section>

          <section className="space-y-4 rounded-lg border border-border bg-muted p-4">
            <div>
              <p className="text-sm font-semibold">Delete account</p>
              <p className="text-xs text-muted-foreground">
                Permanently remove your account and all associated data.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <Button variant="destructive" onClick={handleDeleteAccount} disabled={deleteLoading}>
                {deleteLoading ? 'Processing…' : 'Delete account'}
              </Button>
              <p className="text-xs text-muted-foreground">
                Account deletion is not available from the browser alone. A secure backend endpoint is required to complete this action.
              </p>
            </div>
          </section>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
