import React, { useRef, useImperativeHandle, forwardRef, useState } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { Order } from '../types';
import { useShop } from '../context/ShopContext';

export interface InvoiceGeneratorRef {
    generateInvoice: (order: Order) => Promise<void>;
}

const InvoiceGenerator = forwardRef<InvoiceGeneratorRef, {}>((props, ref) => {
    const invoiceRef = useRef<HTMLDivElement>(null);
    const { storeSettings } = useShop();
    const [printingOrder, setPrintingOrder] = useState<Order | null>(null);

    useImperativeHandle(ref, () => ({
        generateInvoice: async (order: Order) => {
            setPrintingOrder(order);
            await new Promise(resolve => setTimeout(resolve, 200));

            if (!invoiceRef.current) return;

            const canvas = await html2canvas(invoiceRef.current, { scale: 2, backgroundColor: '#ffffff' });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const imgWidth = 210;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
            pdf.save(`GripX-Factura-${order.id}.pdf`);
            setPrintingOrder(null);
        }
    }));

    if (!printingOrder) return null;

    const fmt = (n: number) => n.toLocaleString('es-AR', { style: 'currency', currency: 'ARS' });
    const subtotal = printingOrder.total / 1.21;
    const iva = printingOrder.total - subtotal;

    return (
        <div className="fixed top-0 left-[-9999px]">
            <div ref={invoiceRef} className="w-[800px] bg-white text-black p-10 font-sans">
                <div className="flex justify-between items-start mb-10 border-b-2 border-black pb-6">
                    <div>
                        <h1 className="text-4xl font-black italic tracking-tighter mb-2 uppercase">{storeSettings.name}</h1>
                        <p className="text-sm font-bold text-gray-500 uppercase">Official Store & Logistics</p>
                        <p className="text-xs text-gray-400 mt-1">Olavarría, Buenos Aires</p>
                    </div>
                    <div className="text-right">
                        <h2 className="text-2xl font-bold uppercase mb-1">Factura Digital</h2>
                        <p className="text-sm font-mono">#{printingOrder.id}</p>
                        <p className="text-sm text-gray-500">{new Date(printingOrder.date).toLocaleDateString()}</p>
                    </div>
                </div>

                <table className="w-full mb-10">
                    <thead>
                        <tr className="border-b-2 border-black">
                            <th className="text-left py-2 uppercase text-xs font-black tracking-widest">Item</th>
                            <th className="text-right py-2 uppercase text-xs font-black tracking-widest">Precio</th>
                        </tr>
                    </thead>
                    <tbody>
                        {printingOrder.items.map((item, i) => (
                            <tr key={i} className="border-b border-gray-100">
                                <td className="py-4 font-bold">{item.name}</td>
                                <td className="py-4 text-right font-mono">{fmt(item.price)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="flex justify-end">
                    <div className="w-1/3 space-y-2">
                        <div className="flex justify-between text-sm text-gray-500"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
                        <div className="flex justify-between text-sm text-gray-500"><span>IVA (21%)</span><span>{fmt(iva)}</span></div>
                        <div className="flex justify-between text-xl font-black border-t-2 border-black pt-2"><span>TOTAL</span><span>{fmt(printingOrder.total)}</span></div>
                    </div>
                </div>
            </div>
        </div>
    );
});

export default InvoiceGenerator;
