interface Props {
  products: any[];
  onDelete: (id: number) => void;
  onEdit: (product: any) => void;
}

export default function ProductList({ products, onDelete, onEdit }: Props) {
  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>
          {p.name} - ${p.price}
          <button onClick={() => onEdit(p)}>Editar</button>
          <button onClick={() => onDelete(p.id)}>Eliminar</button>
        </li>
      ))}
    </ul>
  );
}
