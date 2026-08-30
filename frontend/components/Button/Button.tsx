interface ButtonProps {
  text: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
}

export default function Button({
  text,
  type = "button",
  disabled = false,
  onClick,
}: ButtonProps) {
  return (
    <button type={type} disabled={disabled} onClick={onClick}>
      {text}
    </button>
  );
}
