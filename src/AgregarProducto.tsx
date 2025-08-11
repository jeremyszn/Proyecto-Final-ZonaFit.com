import ProductFrom from './ProductFrom';
import axios from 'axios';

export default function AgregarProducto() {
    const createProduct = async (product: any) => {
        try {
            await axios.post('http://localhost:3000/api/products', product);
            alert('🏋️‍♂️ Producto agregado con éxito al inventario del gimnasio');
        } catch (error) {
            console.error('❌ Error al agregar producto:', error);
        }
    };

    return (
        <div
            style={{
                padding: '20px',
                fontFamily: 'Arial',
                background: '#f4f4f4',
                minHeight: '80vh'
            }}
        >
            <h1 style={{ color: '#222', textAlign: 'center' }}>🏋️ Agregar Productos</h1>
            <p style={{ textAlign: 'center', maxWidth: '600px', margin: '10px auto', color: '#555' }}>
                Registra nuevos productos como proteínas, accesorios de entrenamiento, o equipos de gimnasio
                para mantener actualizado el inventario de Zonafit.
            </p>

            <div
                style={{
                    maxWidth: '360px',
                    margin: '14px auto 0',     // 👈 Aquí se baja
                    background: '#fff',
                    padding: '14px',
                    borderRadius: '8px',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                    maxHeight: '200px',        // 👈 Aquí se limita la altura
                    overflowY: 'auto'          // 👈 Scroll si es necesario
                }}
            >
                <ProductFrom onSubmit={createProduct} selectedProduct={null} />
            </div>
        </div>
    );
}

