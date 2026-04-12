import {
  Dialog as ShadDialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "../ui/Dialog";
import { Button } from "../ui/Button";
export const Dialog = ({
  open,
  onOpenChange,
  icon,
  title,
  description,
  buttonText,
  onButtonClick,
}) => {
  return (
    <ShadDialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          {icon && (
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-destructive/10">
              {icon}
            </div>
          )}

          <DialogTitle className="text-center">
            {title}
          </DialogTitle>

          <DialogDescription className="text-center">
            {description}
          </DialogDescription>
        </DialogHeader>

        <Button onClick={onButtonClick} className="w-full">
          {buttonText}
        </Button>
      </DialogContent>
    </ShadDialog>
  );
};