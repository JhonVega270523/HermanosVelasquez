const nombresCol = [
    "Andrés Pérez", "Felipe Gómez", "Cristian Rodríguez", "Juan López", "Camila Torres",
    "María González", "Santiago Ramírez", "Natalia Martínez", "Alejandro Morales", "Daniela Herrera",
    "Sebastián Castro", "Carolina Rojas", "David Vargas", "Laura Suárez", "Miguel Jiménez",
    "Paola Mendoza", "Oscar Salazar", "Diana Ortega", "Julián Romero", "Tatiana Peña",
    "Jorge Cárdenas", "Luisa Silva", "Kevin Arias", "Vanessa Becerra", "Diego Pineda",
    "Adriana Parra", "Manuel Calderón", "Sofía Zamora", "Mauricio Trujillo", "Liliana Fonseca",
    "Iván Castaño", "Catalina Rubio", "Ricardo Barrios", "Valentina Figueroa", "Fernando Camacho",
    "Daniel Villalobos", "Yuri Ramírez", "Esteban Morales", "Gloria Salinas", "Mateo Lozano",
    "Karen Guerrero", "Hernán Sánchez", "Ángela Cabrera", "Pablo Bonilla", "Melissa Carrillo",
    "Rafael Sepúlveda", "Sara Montoya", "Camilo Duarte", "Isabella Cifuentes", "Javier Pulido",
    "Monica Prieto", "Felipe Niño", "Andrés Lara", "Yesica Quintero", "Leonardo Vargas",
    "Marcela Beltrán", "Jonathan Orjuela", "Erika Valenzuela", "Nicolás Cardona", "Viviana Ospina",
    "Carlos Mejía", "Liliana Guevara", "Alexander Rincón", "Jennifer Pardo", "Francisco Páez",
    "Rosa Flórez", "Mauricio Farfán", "Verónica Salcedo", "Andrés Ordoñez", "Jessica Plata",
    "Héctor Arévalo", "Sandra Useche", "Julián Gaitán", "Claudia Salamanca", "Juanita Ibáñez",
    "Sergio Chaparro", "Carla Torres", "Gabriel Marín", "Natalia Beltrán", "Miguel Fonseca",
    "Paula Cárdenas", "Andrés Bustos", "Lina Morales", "Fabián Camargo", "Lucía Díaz",
    "Oscar Leal", "Camila Ortega", "Felipe Cárdenas", "Esteban Muñoz", "Daniel Rodríguez",
    "Sara Hernández", "Cristian Jiménez", "Mariana Patiño", "Andrés Suárez", "Kevin Montoya",
    "Lorena Páez", "Hugo Lozano", "Sofía Restrepo", "Julio Castellanos", "Isabel Medina",
    "Álvaro Cardozo", "Daniela Fajardo", "Germán Palacios", "Patricia Lozada", "Rodrigo Prieto",
    "Laura Hoyos", "Edison Cárdenas", "Kelly Barrera", "Fernando Rico", "Mónica Díaz",
    "Harold Bermúdez", "Ingrid Mora", "Brayan Niño", "Liliana Ríos", "Wilmer Pérez",
    "Gloria Cuellar", "Orlando Torres", "César Torres", "Camilo Pardo", "Diana Camargo",
    "Pedro Téllez", "Dayana Beltrán", "Ramiro Cárdenas", "Ximena Castillo", "Elkin Sandoval",
    "Martha Benítez", "Oscar Parra", "Johana Duarte", "Milton Forero", "Adriana Rincón",
    "Hernando Vargas", "Marcela Cruz", "Giovanni Salazar", "Karina Robles", "Fernando Pulido",
    "Yesid Peña", "Claudia Gómez", "Jhonatan Ortiz", "Luz Marina Acosta", "Rafael Trujillo",
    "Nancy Méndez", "Ángel Herrera", "Luisa Villalba", "Mario Patiño", "Sindy Castillo",
    "Freddy Méndez", "Mónica Gualdrón", "Carlos Valderrama", "Ernesto Fajardo", "Kelly Ramírez",
    "Miguel Ángel Moreno", "Tania Ruiz", "Felipe Aguilar", "Maribel Romero", "Juan Pablo Cifuentes",
    "Ana Milena Vargas", "Camilo Valenzuela", "Sandra Espinosa", "Félix Barbosa", "Cindy Carrillo",
    "Pablo Muñoz", "Carolina Méndez", "Wilson Lozano", "Rosaura Prieto", "Leonardo Méndez",
    "Victoria Herrera", "Cristian Ávila", "Yenny Bernal", "Luis Fernando Torres", "Paola Andrea Jiménez",
    "Héctor Ruiz", "Estefanía Castaño", "Gustavo León", "Valeria Salazar", "Rómulo Parra", "Juan", "Valentina", "Sebastián", "María José", "Andrés", "Sara", "Daniel", "Luisa", "Felipe", "Laura",
    "Mateo", "Isabela", "Julián", "Camila", "Nicolás", "Andrea", "Samuel", "Gabriela", "Diego", "Paula",
    "Esteban", "Manuela", "Cristian", "Carolina", "David", "Tatiana", "Jorge", "Mariana", "Kevin", "Daniela",
    "José", "Vanessa", "Oscar", "Diana", "Harold", "Alejandra", "Santiago", "Karen", "Miguel", "Natalia",
    "Fabián", "Catalina", "Héctor", "Lorena", "Brayan", "Juliana", "Carlos", "Mónica", "Wilmer", "Lizeth",
    "Mauricio", "Shirley", "Erick", "Yurani", "Camilo", "Eliana", "Edwin", "Melissa", "Rafael", "Valeria",
    "Federico", "Kimberly", "Alejo", "Angie", "Juan Pablo", "Sofía", "Pablo", "Camilo Andrés", "Lina", "Cristina",
    "Adriana", "Yeison", "Juan Diego", "Estefanía", "Hernán", "Yudi", "Julieth", "Alexander", "Kelly", "Luisa Fernanda",
    "Jhon", "Yohan", "Anita", "Frank", "Yesica", "Michael", "Duvan", "Anyela", "Leidy", "Miguel Ángel",
    "Hamilton", "Valery", "Aura", "Manuel", "Alison", "Zharick", "Sara Sofía", "James", "Katerine", "Viviana",
    "Yuliana", "Juanita", "Antony", "Luciana", "Emmanuel", "Maribel", "Nayibe", "Ingrid", "Gina", "Jazmín",
    "Karol", "Liseth", "Jonathan", "Joel", "Ruth", "Pedro", "Sindy", "Yohana", "Elvis", "Dilan",
    "Camila Andrea", "Laura Sofía", "Cristina María", "Alex", "Andrés Felipe", "Bryan Steven", "Sarai", "Margarita", "Gerardo", "Nohelia",
    "Sandra", "Wilson", "Tatiana Andrea", "Nicolas Alejandro", "Juan Sebastián", "Paulina", "Norma", "Sergio", "María Fernanda", "Luz Marina",
    "Joaquín", "Jorge Luis", "Nathalia", "Edgar", "Rocío", "Yenny", "Martín", "Juan Manuel", "José Luis", "Helen"
];

// Acciones simuladas
const acciones = [
  "reclamó su ficha 🎁",
  "tomó su ficha 🍀",
  "aseguró ficha ✅",
  "entró al sorteo 🎉",
  "participa ahora 🎁",
  "ganó ficha gratis 🎁",
  "ya está dentro ✅",
  "activo su ficha ✨",
  "confió en la suerte 🍀",
  "probó su suerte 🎰",
  "agarró su ficha rápido ⚡",
  "entró con toda 🔥",
  "vino por la suerte 💫",
  "dio el paso 👣",
  "no se quedó atrás 🚀",
  "aprovechó la promo ⭐",
  "no quiso perderla 😉",
  "participó en segundos ⚡",
  "desde Medellín 🏙️ reclamó",
  "desde Bogotá 🏙️ tomó ficha",
  "desde Cali 🌴 participó",
  "desde Barranquilla 🎶 entró",
  "desde Bucaramanga ⭐ reclamó",
  "desde Pereira 🌄 aseguró ficha",
  "desde Cartagena 🏖️ participó",
  "desde Cúcuta 🌇 reclamó",
  "desde Armenia ☕ entró",
  "desde Pasto 🏔️ tomó ficha",
  "desde Villavicencio 🌿 participó",
  "desde Manizales ☕ aseguró ficha",
  "desde Neiva ☀️ reclamó",
  "desde Ibagué 🎵 participó"
];



let ultimaNotificacion = "";

function mostrarNotificacion() {
    let mensaje;
    do {
        const nombre = nombresCol[Math.floor(Math.random() * nombresCol.length)];
        const accion = acciones[Math.floor(Math.random() * acciones.length)];
        mensaje = `${nombre} ${accion}`;
    } while (mensaje === ultimaNotificacion); // evitar repetición inmediata
    
    ultimaNotificacion = mensaje;
    
    const noti = document.getElementById("notificacion");
    const notiText = document.getElementById("noti-text");
    
    if (noti && notiText) {
        notiText.textContent = mensaje;
        
        // Mostrar con animación
        noti.classList.add("show");
        
        // Ocultar después de 3 segundos
        setTimeout(() => {
            noti.classList.remove("show");
        }, 3000);
    }
}

// Mostrar una notificación cada 6-12 segundos
// DESACTIVADO: Acciones simuladas desactivadas
// setInterval(mostrarNotificacion, Math.floor(Math.random() * 6000) + 6000);