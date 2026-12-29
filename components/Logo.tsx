export default function Logo({ href = "#top" }: { href?: string }) {
  return (
    <a className="logo" href={href}>
      <svg aria-hidden="true">
        <use href="#cube" />
      </svg>
      Eleven-Cube
    </a>
  );
}
