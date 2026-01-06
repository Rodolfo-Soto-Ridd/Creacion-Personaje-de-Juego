// ============================================
// SISTEMA DE CREACIÓN DE PERSONAJES
// Patrones: Factory + Builder + Prototype
// ============================================

/**
 * Clase base Character
 * Representa un personaje del juego con estadísticas y habilidades
 */
class Character {
  constructor(name, classType, level = 1) {
    this.name = name;
    this.classType = classType;
    this.level = level;
    this.stats = { hp: 100, mp: 50, attack: 10, defense: 5 };
    this.inventory = [];
    this.skills = [];
  }

  /**
   * Implementa el patrón Prototype
   * Crea una copia profunda del personaje
   */
  clone() {
    const cloned = Object.create(Object.getPrototypeOf(this));
    Object.assign(cloned, {
      name: this.name,
      classType: this.classType,
      level: this.level,
      stats: { ...this.stats },
      inventory: [...this.inventory],
      skills: [...this.skills]
    });
    return cloned;
  }

  /**
   * Sube de nivel y mejora estadísticas
   */
  levelUp() {
    this.level++;
    this.stats.hp += 20;
    this.stats.mp += 10;
    this.stats.attack += 2;
    this.stats.defense += 1;
    console.log(`🎉 ${this.name} subió al nivel ${this.level}!`);
  }

  /**
   * Añade un item al inventario
   */
  addItem(item) {
    this.inventory.push(item);
    console.log(`📦 ${this.name} obtuvo: ${item}`);
  }

  /**
   * Añade una habilidad
   */
  addSkill(skill) {
    this.skills.push(skill);
    console.log(`⚡ ${this.name} aprendió: ${skill}`);
  }

  /**
   * Muestra información del personaje
   */
  displayInfo() {
    console.log('\n' + '='.repeat(50));
    console.log(`👤 Personaje: ${this.name}`);
    console.log(`🎭 Clase: ${this.classType}`);
    console.log(`⭐ Nivel: ${this.level}`);
    console.log(`📊 Estadísticas:`);
    console.log(`   ❤️  HP: ${this.stats.hp}`);
    console.log(`   💙 MP: ${this.stats.mp}`);
    console.log(`   ⚔️  Ataque: ${this.stats.attack}`);
    console.log(`   🛡️  Defensa: ${this.stats.defense}`);
    
    if (this.inventory.length > 0) {
      console.log(`🎒 Inventario: ${this.inventory.join(', ')}`);
    }
    
    if (this.skills.length > 0) {
      console.log(`✨ Habilidades: ${this.skills.join(', ')}`);
    }
    console.log('='.repeat(50) + '\n');
  }

  /**
   * Ataca a otro personaje
   */
  attack(target) {
    const damage = Math.max(0, this.stats.attack - target.stats.defense);
    target.stats.hp -= damage;
    console.log(`⚔️  ${this.name} ataca a ${target.name} causando ${damage} de daño!`);
    
    if (target.stats.hp <= 0) {
      console.log(`💀 ${target.name} ha sido derrotado!`);
    }
  }
}

/**
 * CharacterFactory - Patrón Factory
 * Gestiona la creación de personajes a partir de prototipos
 */
class CharacterFactory {
  constructor() {
    this.prototypes = {};
    this.characterCount = 0;
  }

  /**
   * Registra un prototipo de personaje
   */
  registerPrototype(type, prototype) {
    this.prototypes[type] = prototype;
    console.log(`✅ Prototipo registrado: ${type}`);
  }

  /**
   * Crea un personaje basado en un prototipo
   */
  createCharacter(type, customizations = {}) {
    const prototype = this.prototypes[type];
    
    if (!prototype) {
      throw new Error(`❌ Error: Tipo de personaje '${type}' no registrado`);
    }

    // Clonar el prototipo
    const character = prototype.clone();
    
    // Aplicar personalizaciones
    Object.assign(character, customizations);
    
    this.characterCount++;
    console.log(`✨ Personaje creado: ${character.name} (${type})`);
    
    return character;
  }

  /**
   * Lista todos los tipos de personajes disponibles
   */
  listAvailableTypes() {
    console.log('\n📋 Tipos de personajes disponibles:');
    Object.keys(this.prototypes).forEach(type => {
      const proto = this.prototypes[type];
      console.log(`   - ${type}: ${proto.classType} (HP: ${proto.stats.hp}, MP: ${proto.stats.mp})`);
    });
    console.log('');
  }

  /**
   * Obtiene estadísticas de la factory
   */
  getStats() {
    return {
      totalPrototypes: Object.keys(this.prototypes).length,
      totalCharactersCreated: this.characterCount
    };
  }
}

/**
 * CharacterBuilder - Patrón Builder
 * Construye personajes paso a paso con una interfaz fluida
 */
class CharacterBuilder {
  constructor() {
    this.reset();
  }

  reset() {
    this.character = new Character('Unnamed', 'Unknown');
    return this;
  }

  setName(name) {
    this.character.name = name;
    return this;
  }

  setClass(classType) {
    this.character.classType = classType;
    return this;
  }

  setLevel(level) {
    this.character.level = level;
    return this;
  }

  setStats(stats) {
    this.character.stats = { ...this.character.stats, ...stats };
    return this;
  }

  addItem(item) {
    this.character.inventory.push(item);
    return this;
  }

  addSkill(skill) {
    this.character.skills.push(skill);
    return this;
  }

  build() {
    const result = this.character;
    this.reset();
    return result;
  }
}

// ============================================
// CONFIGURACIÓN Y EJEMPLOS DE USO
// ============================================

console.log('\n🎮 SISTEMA DE CREACIÓN DE PERSONAJES\n');

// Crear la factory
const factory = new CharacterFactory();

// Crear prototipos base
console.log('📝 Creando prototipos...\n');

const warriorProto = new Character('Guerrero', 'Fighter');
warriorProto.stats = { hp: 150, mp: 20, attack: 15, defense: 10 };
warriorProto.skills = ['Golpe Poderoso', 'Defensa Férrea'];

const mageProto = new Character('Mago', 'Caster');
mageProto.stats = { hp: 80, mp: 100, attack: 5, defense: 3 };
mageProto.skills = ['Bola de Fuego', 'Escudo Mágico'];

const archerProto = new Character('Arquero', 'Ranger');
archerProto.stats = { hp: 110, mp: 40, attack: 12, defense: 6 };
archerProto.skills = ['Flecha Rápida', 'Disparo Preciso'];

const clericProto = new Character('Clérigo', 'Healer');
clericProto.stats = { hp: 120, mp: 80, attack: 6, defense: 8 };
clericProto.skills = ['Curación', 'Bendición'];

// Registrar prototipos
factory.registerPrototype('warrior', warriorProto);
factory.registerPrototype('mage', mageProto);
factory.registerPrototype('archer', archerProto);
factory.registerPrototype('cleric', clericProto);

// Listar tipos disponibles
factory.listAvailableTypes();

// ============================================
// EJEMPLO 1: Crear personajes con Factory
// ============================================
console.log('🎯 EJEMPLO 1: Creación con Factory\n');

const player1 = factory.createCharacter('warrior', { 
  name: 'Conan el Bárbaro' 
});
player1.addItem('Espada de Acero');
player1.addItem('Armadura Pesada');

const player2 = factory.createCharacter('mage', { 
  name: 'Merlín' 
});
player2.addItem('Vara Mágica');
player2.addItem('Túnica Arcana');

const player3 = factory.createCharacter('archer', { 
  name: 'Legolas' 
});
player3.addItem('Arco Élfico');

const player4 = factory.createCharacter('cleric', { 
  name: 'Gandalf el Blanco' 
});
player4.addItem('Bastón de Luz');

// Mostrar información
player1.displayInfo();
player2.displayInfo();
player3.displayInfo();
player4.displayInfo();

// ============================================
// EJEMPLO 2: Level Up y Clonación
// ============================================
console.log('🎯 EJEMPLO 2: Level Up y Clonación\n');

player1.levelUp();
player1.levelUp();
player1.levelUp();

// Clonar personaje
const conanClone = player1.clone();
conanClone.name = 'Conan Clonado';

console.log('\n🔬 Comparando original y clon:');
player1.displayInfo();
conanClone.displayInfo();

// ============================================
// EJEMPLO 3: Builder Pattern
// ============================================
console.log('🎯 EJEMPLO 3: Construcción con Builder\n');

const builder = new CharacterBuilder();

const customWarrior = builder
  .setName('Thor')
  .setClass('God Warrior')
  .setLevel(50)
  .setStats({ hp: 500, mp: 100, attack: 50, defense: 40 })
  .addItem('Mjolnir')
  .addItem('Capa de Asgard')
  .addSkill('Trueno Divino')
  .addSkill('Invocación de Relámpagos')
  .build();

customWarrior.displayInfo();

// ============================================
// EJEMPLO 4: Sistema de Combate
// ============================================
console.log('🎯 EJEMPLO 4: Sistema de Combate\n');

const hero = factory.createCharacter('warrior', { name: 'Héroe' });
const enemy = factory.createCharacter('mage', { name: 'Enemigo Oscuro' });

console.log('⚔️  ¡COMBATE INICIADO!\n');
hero.displayInfo();
enemy.displayInfo();

hero.attack(enemy);
enemy.attack(hero);
hero.attack(enemy);

console.log('\n📊 Estado después del combate:\n');
hero.displayInfo();
enemy.displayInfo();

// ============================================
// EJEMPLO 5: Estadísticas de la Factory
// ============================================
console.log('🎯 EJEMPLO 5: Estadísticas del Sistema\n');

const stats = factory.getStats();
console.log(`📈 Total de prototipos registrados: ${stats.totalPrototypes}`);
console.log(`👥 Total de personajes creados: ${stats.totalCharactersCreated}`);

console.log('\n✅ Sistema de personajes ejecutado exitosamente!\n');

// Exportar para uso en otros módulos (opcional)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    Character,
    CharacterFactory,
    CharacterBuilder
  };
}