import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
  } from "@/components/ui/dialog";
  import { Button } from "@/components/ui/button";
  
  type ConfirmDialogProps = {
    title?: string;
    description: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm: () => void;
    open: boolean;              
    onOpenChange: (open: boolean) => void; 
  };
  
  export const ConfirmDialog = ({
    title = "Confirmación",
    description,
    confirmText = "Confirmar",
    cancelText = "Cancelar",
    onConfirm,
    open,
    onOpenChange,
  }: ConfirmDialogProps) => {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              {cancelText}
            </Button>
            <Button
              onClick={() => {
                onConfirm();
                onOpenChange(false);
              }}
            >
              {confirmText}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  };
  