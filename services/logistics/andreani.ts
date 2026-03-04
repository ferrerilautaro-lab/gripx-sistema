// services/logistics/andreani.ts

const ANDREANI_API_URL = '/api/andreani'; // Usando el proxy de Vite para evitar CORS

export const getAndreaniStatus = async (trackingNumber: string) => {
    // Simulación de tracking para el build
    return {
        status: "En tránsito",
        date: new Date().toISOString(),
        location: "Centro de Distribución Olavarría",
        completed: false
    };
};

export const andreaniService = {
    // 1. Obtener Token de Acceso
    async getToken(user: string, pass: string): Promise<string | null> {
        try {
            const response = await fetch(`${ANDREANI_API_URL}/login`, {
                method: 'POST',
                headers: {
                    'Authorization': `Basic ${btoa(`${user}:${pass}`)}`,
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) throw new Error('Fallo en autenticación Andreani');

            // Andreani suele devolver el token en el header 'x-authorization-token' o en el body
            const data = await response.json();
            return data.token || response.headers.get('x-authorization-token');
        } catch (error) {
            console.error("Andreani Auth Error:", error);
            return null;
        }
    },

    // 2. Crear Envío (Generar Etiqueta)
    async createShipment(orderData: any, token: string) {
        const payload = {
            contrato: orderData.contrato, // Configurado en Settings
            origen: { postal: orderData.sucursalOrigen },
            destino: {
                postal: orderData.shippingAddress.zipCode,
                calle: orderData.shippingAddress.street,
                numero: orderData.shippingAddress.number || "0",
                localidad: orderData.shippingAddress.city,
            },
            bultos: [{
                kilos: 1, // Valor por defecto o dinámico
                volumen: 0.02,
                valorDeclarado: orderData.total
            }]
        };

        try {
            const response = await fetch(`${ANDREANI_API_URL}/v2/ordenes-de-envio`, {
                method: 'POST',
                headers: {
                    'x-authorization-token': token,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            const result = await response.json();
            return {
                trackingNumber: result.numeroDeEnvio || result.numero || "ARK-ERROR",
                labelUrl: result.tarjetaDeEnvio || result.urlEtiqueta || ""
            };
        } catch (error) {
            console.error("Error creating Andreani shipment:", error);
            return null;
        }
    }
};
