import { useEffect, useRef, useState } from 'react';

export const useCommentsSocket = (postId, setComments) => {
    const ws = useRef(null);
    const [isConnected, setIsConnected] = useState(false);
    const setCommentsRef = useRef(setComments);
    const prevPostId = useRef(null); // <-- Para evitar re-conexiones

    useEffect(() => {
        setCommentsRef.current = setComments;
    }, [setComments]);

    useEffect(() => {
        const token = localStorage.getItem('access_token');
        if (!postId || !token) return;

        // Si es el mismo post y el socket ya está abierto, no hacemos nada
        if (prevPostId.current === postId && ws.current && ws.current.readyState === WebSocket.OPEN) {
            return;
        }

        // Si cambiamos de post, cerramos el anterior
        if (ws.current) {
            ws.current.close();
        }

        prevPostId.current = postId;
        const socketUrl = `ws://127.0.0.1:8000/ws/comentarios/${postId}/?token=${token}`;
        
        ws.current = new WebSocket(socketUrl);

        ws.current.onopen = () => {
            console.log("WebSocket conectado");
            setIsConnected(true);
        };

        ws.current.onmessage = (event) => {
            const data = JSON.parse(event.data);
            console.log("Mensaje recibido:", data);

            if (data.error) {
                alert(data.error);
                return;
            }

            if (data.mensaje && data.usuario) {
                const newComment = {
                    id: data.id, // Usamos el ID del backend
                    texto: data.mensaje,
                    autor: { username: data.usuario },
                    fecha: data.fecha,
                };
                
                setCommentsRef.current((prev) => {
                    const exists = prev.some(c => c.id === newComment.id);
                    if (exists) return prev;
                    return [newComment, ...prev];
                });
            }
        };

        ws.current.onerror = (error) => {
            console.error("Error en WebSocket:", error);
        };

        ws.current.onclose = () => {
            console.log("WebSocket desconectado");
            setIsConnected(false);
        };

        return () => {
            // Solo cerramos si el postId cambió de verdad
            if (prevPostId.current !== postId && ws.current) {
                ws.current.close();
            }
        };
    }, [postId]);

    const sendComment = (texto) => {
        if (ws.current && ws.current.readyState === WebSocket.OPEN) {
            ws.current.send(JSON.stringify({ mensaje: texto }));
            console.log("Enviado:", texto);
        } else {
            console.error("Socket no listo. Estado:", ws.current?.readyState);
        }
    };

    return { sendComment, isConnected };
};