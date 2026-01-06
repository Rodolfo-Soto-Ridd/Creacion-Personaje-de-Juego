# 🚀 Guía de Inicio Rápido - VS Code

## Pasos para Ejecutar el Proyecto

### 1️⃣ Abrir el Proyecto en VS Code

```bash
# Desde la terminal
cd /ruta/al/proyecto
code .
```

### 2️⃣ Instalar Dependencias

Abre la terminal integrada de VS Code (`Ctrl + ñ` o `View > Terminal`) y ejecuta:

```bash
npm install
```

### 3️⃣ Ejecutar el Sistema

Tienes varias opciones:

#### Opción A: Desde la Terminal
```bash
npm start
```

#### Opción B: Con Node directamente
```bash
node character-system.js
```

#### Opción C: Usando el Debug de VS Code
1. Presiona `F5`
2. Selecciona "Ejecutar Sistema de Personajes"
3. Ver la salida en la terminal integrada

### 4️⃣ Ejecutar Tests

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests con cobertura
npm run test:coverage

# Ejecutar tests en modo watch (se re-ejecutan al guardar cambios)
npm run test:watch
```

## ⌨️ Atajos de Teclado en VS Code

| Atajo | Acción |
|-------|--------|
| `Ctrl + ñ` | Abrir/cerrar terminal |
| `F5` | Iniciar debug |
| `Ctrl + C` | Detener ejecución |
| `Ctrl + Shift + P` | Paleta de comandos |
| `Ctrl + B` | Toggle sidebar |

## 📁 Estructura de Archivos

```
tu-proyecto/
├── character-system.js          ← Código principal (ejecuta este)
├── character-system.test.js     ← Tests con Jest
├── package.json                 ← Configuración del proyecto
├── README.md                    ← Documentación completa
├── QUICKSTART.md               ← Esta guía
└── .vscode/
    └── launch.json              ← Configuración de debug
```

## ✅ Verificar que Todo Funciona

Ejecuta estos comandos en orden:

```bash
# 1. Ver la versión de Node.js (debe ser 14+)
node --version

# 2. Instalar dependencias
npm install

# 3. Ejecutar el sistema
npm start

# 4. Ejecutar tests
npm test
```

Si todo funciona correctamente, verás:

```
🎮 SISTEMA DE CREACIÓN DE PERSONAJES

📝 Creando prototipos...

✅ Prototipo registrado: warrior
✅ Prototipo registrado: mage
...

✅ Sistema de personajes ejecutado exitosamente!
```

## 🐛 Solución de Problemas

### Problema: "npm: command not found"
**Solución:** Instala Node.js desde [nodejs.org](https://nodejs.org)

### Problema: "Cannot find module 'jest'"
**Solución:** Ejecuta `npm install`

### Problema: Los tests no se ejecutan
**Solución:** 
```bash
npm install --save-dev jest
npm test
```

### Problema: Error de permisos en Linux/Mac
**Solución:**
```bash
sudo npm install -g npm@latest
```

## 🎯 Próximos Pasos

1. ✅ Ejecuta el sistema para ver ejemplos
2. 📝 Lee el código en `character-system.js`
3. 🧪 Ejecuta los tests con `npm test`
4. 🔧 Modifica el código y experimenta
5. 📚 Lee el `README.md` completo

## 💡 Tips Útiles

- Usa `console.log()` para debuggear
- Modifica los prototipos en el código principal
- Crea tus propios tipos de personajes
- Experimenta con el Builder pattern
- Ejecuta tests después de cada cambio

## 🎮 Ejemplo Rápido

Abre `character-system.js` y modifica al final:

```javascript
// Añade tu propio personaje
const myHero = factory.createCharacter('warrior', {
  name: 'TU_NOMBRE_AQUÍ'
});

myHero.addItem('Espada Legendaria');
myHero.levelUp();
myHero.levelUp();
myHero.levelUp();
myHero.displayInfo();
```

Guarda y ejecuta: `npm start`

## 📞 ¿Necesitas Ayuda?

- Lee el `README.md` completo
- Revisa los comentarios en el código
- Ejecuta los tests para ver ejemplos de uso
- Consulta la documentación de Jest: https://jestjs.io/

---

**¡Listo para empezar! 🚀**