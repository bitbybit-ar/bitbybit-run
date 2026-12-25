export function Skyline({ className }: { className: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <defs>
        <pattern
          id="windows"
          width="32"
          height="28"
          patternUnits="userSpaceOnUse"
        >
          <path fill="var(--building)" d="M0 0h32v28H0z" />
          <path
            fill="var(--window)"
            d="M5 4h7v5H5zM5 18h7v5H5zM20 18h7v5h-7z"
          />
          <path fill="var(--lit)" d="M20 4h7v5h-7z" />
        </pattern>
        <pattern
          id="blocks"
          width="416"
          height="96"
          patternUnits="userSpaceOnUse"
        >
          <path
            fill="url(#windows)"
            d="M0 96V41H32V26H64V57H96V14H128V49H160V68H192V31H224V12H256V56H288V38H320V3H352V62H384V47H416V96Z"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#blocks)" />
    </svg>
  );
}
