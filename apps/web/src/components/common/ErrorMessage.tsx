type ErrorMessageProps = {
  header: string;
  message: string;
  buttonText: string;
  open: boolean;
  onClose: () => void;
};

export function ErrorMessage({
  header = "Noe gikk galt",
  message = "Det skjedde en uventet feil",
  buttonText = "Lukk",
  open = false,
  onClose = () => {},
}: ErrorMessageProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div
        role="alertdialog"
        aria-modal="true"
        aria-label={header}
        className="w-11/12 max-w-sm rounded-xl bg-white p-6 shadow-xl"
      >
        <h2 className="text-xl font-semibold text-red-600">{header}</h2>

        <p className="mt-2 text-sm text-gray-600">{message}</p>

        <button
          onClick={onClose}
          className="mt-6 w-full rounded-lg bg-red-600 px-4 py-2 text-white hoved:bg-red-700"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
