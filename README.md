# 🎮 Sistema de Creación de Personajes

Sistema avanzado de creación de personajes para juegos utilizando los patrones de diseño **Factory**, **Builder** y **Prototype**.

## 📋 Características

- ✅ **Factory Pattern**: Creación de personajes desde prototipos registrados
- ✅ **Builder Pattern**: Construcción fluida y personalizable de personajes
- ✅ **Prototype Pattern**: Clonación eficiente de personajes
- ✅ Sistema de combate básico
- ✅ Sistema de inventario y habilidades
- ✅ Sistema de niveles y estadísticas
- ✅ Tests completos con Jest

## 🚀 Instalación y Configuración en VS Code

### 1. Prerrequisitos

Asegúrate de tener instalado:
- Node.js (versión 14 o superior)
- Visual Studio Code
- Terminal/Consola

### 2. Instalación

```bash
# Instalar dependencias
npm install
```

### 3. Ejecutar el Sistema

```bash
# Ejecutar el código principal
npm start

# O directamente con node
node character-system.js
```

### 4. Ejecutar Tests

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch
npm run test:watch

# Ejecutar tests con cobertura
npm run test:coverage
```

## 📖 Uso del Sistema

### Patrón Factory

```javascript
const factory = new CharacterFactory();

// Registrar prototipos
const warriorProto = new Character('Warrior', 'Fighter');
warriorProto.stats = { hp: 150, mp: 20, attack: 15, defense: 10 };
factory.registerPrototype('warrior', warriorProto);

// Crear personajes
const player = factory.createCharacter('warrior', { 
  name: 'Conan' 
});
```

### Patrón Builder

```javascript
const builder = new CharacterBuilder();

const customHero = builder
  .setName('Thor')
  .setClass('God Warrior')
  .setLevel(50)
  .setStats({ hp: 500, attack: 50 })
  .addItem('Mjolnir')
  .addSkill('Trueno Divino')
  .build();
```

### Patrón Prototype

```javascript
const original = factory.createCharacter('warrior', { name: 'Original' });
original.levelUp();

// Clonar personaje
const clone = original.clone();
clone.name = 'Clon';

// Los personajes son independientes
console.log(original.level); // 2
console.log(clone.level);    // 2
```

## 🏗️ Estructura del Proyecto

```
character-system/
├── character-system.js       # Código principal del sistema
├── character-system.test.js  # Tests con Jest
├── package.json              # Configuración del proyecto
└── README.md                 # Documentación
```

## 🎯 Ejemplos de Uso

### Ejemplo 1: Crear un Equipo

```javascript
const factory = new CharacterFactory();

// Crear diferentes tipos de personajes
const warrior = factory.createCharacter('warrior', { name: 'Tank' });
const mage = factory.createCharacter('mage', { name: 'DPS' });
const cleric = factory.createCharacter('cleric', { name: 'Healer' });

// Equipar items
warrior.addItem('Espada Legendaria');
mage.addItem('Báculo de Poder');
cleric.addItem('Bastón de Curación');
```

### Ejemplo 2: Sistema de Combate

```javascript
const hero = factory.createCharacter('warrior', { name: 'Héroe' });
const enemy = factory.createCharacter('mage', { name: 'Villano' });

// Combate
hero.attack(enemy);
enemy.attack(hero);

// Ver estado
hero.displayInfo();
enemy.displayInfo();
```

### Ejemplo 3: Progresión de Personaje

```javascript
const player = factory.createCharacter('warrior', { name: 'Novato' });

// Subir niveles
for (let i = 0; i < 5; i++) {
  player.levelUp();
}

// Añadir equipo
player.addItem('Armadura de Acero');
player.addItem('Escudo de Hierro');

// Añadir habilidades
player.addSkill('Golpe Crítico');
player.addSkill('Defensa Férrea');

player.displayInfo();
```

## 📊 Clases Principales

### Character
Clase base para todos los personajes.

**Propiedades:**
- `name`: Nombre del personaje
- `classType`: Tipo de clase (Fighter, Mage, etc.)
- `level`: Nivel actual
- `stats`: Estadísticas (hp, mp, attack, defense)
- `inventory`: Array de items
- `skills`: Array de habilidades

**Métodos:**
- `clone()`: Crea una copia del personaje
- `levelUp()`: Sube de nivel
- `addItem(item)`: Añade un item
- `addSkill(skill)`: Añade una habilidad
- `displayInfo()`: Muestra información
- `attack(target)`: Ataca a otro personaje

### CharacterFactory
Fábrica para crear personajes desde prototipos.

**Métodos:**
- `registerPrototype(type, prototype)`: Registra un prototipo
- `createCharacter(type, customizations)`: Crea un personaje
- `listAvailableTypes()`: Lista tipos disponibles
- `getStats()`: Obtiene estadísticas de la factory

### CharacterBuilder
Constructor fluido para personajes personalizados.

**Métodos:**
- `setName(name)`: Establece el nombre
- `setClass(classType)`: Establece la clase
- `setLevel(level)`: Establece el nivel
- `setStats(stats)`: Establece estadísticas
- `addItem(item)`: Añade un item
- `addSkill(skill)`: Añade una habilidad
- `build()`: Construye el personaje final

## 🧪 Tests

El proyecto incluye una suite completa de tests:

- ✅ Tests de la clase Character
- ✅ Tests de CharacterFactory
- ✅ Tests de CharacterBuilder
- ✅ Tests del sistema de combate
- ✅ Tests de integración

**Ejecutar tests:**
```bash
npm test
```

## 🎨 Patrones de Diseño Implementados

### Factory Pattern
Proporciona una interfaz para crear familias de objetos relacionados sin especificar sus clases concretas.

**Ventajas:**
- Desacopla la creación de objetos
- Facilita la extensión del sistema
- Centraliza la lógica de creación

### Builder Pattern
Permite construir objetos complejos paso a paso.

**Ventajas:**
- Construcción fluida y legible
- Control granular sobre la creación
- Reutilización del proceso de construcción

### Prototype Pattern
Permite crear nuevos objetos clonando instancias existentes.

**Ventajas:**
- Creación eficiente de objetos similares
- Evita constructores complejos
- Facilita la personalización

## 📝 Salida del Programa

Al ejecutar `npm start`, verás una salida similar a:

```
🎮 SISTEMA DE CREACIÓN DE PERSONAJES

📝 Creando prototipos...

✅ Prototipo registrado: warrior
✅ Prototipo registrado: mage
✅ Prototipo registrado: archer
✅ Prototipo registrado: cleric

📋 Tipos de personajes disponibles:
   - warrior: Fighter (HP: 150, MP: 20)
   - mage: Caster (HP: 80, MP: 100)
   ...

🎯 EJEMPLO 1: Creación con Factory

✨ Personaje creado: Conan el Bárbaro (warrior)
...
```

## 🛠️ Configuración en VS Code

### Extensiones Recomendadas
- JavaScript (ES6) code snippets
- Jest Runner
- ESLint
- Prettier

### Atajos Útiles
- `F5`: Ejecutar en modo debug
- `Ctrl+Shift+B`: Ejecutar tarea por defecto
- `Ctrl+J`: Abrir/cerrar terminal

### Ejecutar Desde VS Code

1. Abrir terminal integrada: `Ctrl + ñ`
2. Ejecutar: `npm start`
3. Para debug: Usar F5 con configuración de Node.js

## 🔧 Personalización

### Añadir Nuevos Tipos de Personajes

```javascript
const ninjaProto = new Character('Ninja', 'Assassin');
ninjaProto.stats = { hp: 100, mp: 60, attack: 18, defense: 5 };
ninjaProto.skills = ['Sigilo', 'Ataque Furtivo'];

factory.registerPrototype('ninja', ninjaProto);
```

### Crear Estadísticas Personalizadas

```javascript
const builder = new CharacterBuilder();

const boss = builder
  .setName('Boss Final')
  .setClass('Legend')
  .setLevel(99)
  .setStats({ 
    hp: 10000, 
    mp: 5000, 
    attack: 100, 
    defense: 80 
  })
  .build();
```

## 📚 Recursos Adicionales

- [Design Patterns en JavaScript](https://www.patterns.dev/)
- [Jest Documentation](https://jestjs.io/)
- [Node.js Documentation](https://nodejs.org/)

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para cambios importantes:

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📄 Licencia

MIT

## ✨ Autor

Desarrollado como ejemplo de patrones de diseño en JavaScript.

---

**¡Disfruta creando personajes! 🎮**