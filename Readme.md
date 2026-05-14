# Parte 2: Comunicación con el Servidor y Formularios

## Descripción
Este proyecto implementa los conceptos de la Parte 2 de FullStackOpen, enfocados en el manejo de estado complejo, formularios, consumo de APIs y renderización dinámica.

---

## Tecnologías
- React
- Axios
- JavaScript ES6+

---

## Funcionalidades
- Renderización de listas con map()
- Formularios controlados
- Manejo de eventos
- Consumo de API (GET, POST)
- Uso de useEffect para efectos secundarios

---

## Reflexión Técnica
Durante esta actividad aprendí a manejar el ciclo de vida de los componentes mediante el hook useEffect, el cual permite ejecutar lógica como la obtención de datos desde APIs externas.

Uno de los principales retos fue comprender cómo funcionan las promesas al consumir APIs, ya que es necesario esperar la respuesta antes de actualizar el estado.

También trabajé con formularios controlados, lo que implica sincronizar el valor de los inputs con el estado del componente, lo cual es esencial para crear interfaces interactivas.

### Retos superados
- Manejo de promesas con axios
- Uso correcto de useEffect
- Actualización del estado sin mutaciones
- Renderizado dinámico con listas

---

## Ejecución

```bash
npm install
npm run dev
