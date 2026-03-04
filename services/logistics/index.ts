import { andreaniService, getAndreaniStatus } from './andreani';
import { correoArgentinoService, getCorreoArgentinoStatus } from './correoArgentino';

export interface ShipmentData {
    total: number;
    customerName: string;
    shippingAddress: {
        province: string;
        city: string;
        zipCode: string;
        street: string;
    };
    contrato?: string;
    sucursalOrigen?: string;
}

export const logisticsHub = {
    async createShipment(courier: 'ANDREANI' | 'CORREO_ARGENTINO', data: ShipmentData, settings: any) {
        switch (courier) {
            case 'ANDREANI':
                if (!settings.andreaniUser || !settings.andreaniPass) {
                    throw new Error("Credenciales de Andreani no configuradas");
                }
                const token = await andreaniService.getToken(settings.andreaniUser, settings.andreaniPass);
                if (!token) throw new Error("Fallo autenticación con Andreani");

                return await andreaniService.createShipment({
                    ...data,
                    contrato: settings.andreaniClientCode,
                    sucursalOrigen: settings.sucursalOrigen
                }, token);

            case 'CORREO_ARGENTINO':
                return await correoArgentinoService.createShipment(data);

            default:
                throw new Error("Courier no soportado");
        }
    },

    async getTrackingStatus(courier: string, trackingNumber: string) {
        const c = courier.toUpperCase();
        if (c === 'ANDREANI') return await getAndreaniStatus(trackingNumber);
        if (c === 'CORREO_ARGENTINO') return await getCorreoArgentinoStatus(trackingNumber);
        return {
            status: "Courier no soportado",
            date: new Date().toISOString(),
            location: "-",
            completed: false
        };
    }
};

// Exportar funciones individuales como alias para compatibilidad si es necesario
export const getTrackingStatus = async (courier: string, trackingNumber: string) => {
    return await logisticsHub.getTrackingStatus(courier, trackingNumber);
};

export { getAndreaniStatus, getCorreoArgentinoStatus };
