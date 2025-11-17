
export default function Image({ product }) {
  return (
    <img
      src={product.image}
      alt="product"
      style={{
        width: "100%",
        height: "220px",
        objectFit: "contain",
        background: "#fff",
      }}
    />
  );
}
