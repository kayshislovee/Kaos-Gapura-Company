export default function Brand() {
  return (
    <span className="brand">
      <img
        className="brand-logo"
        src={`${import.meta.env.BASE_URL}images/logofix.png`}
        alt="Kaos Gapura Merah Putih"
      />
    </span>
  )
}