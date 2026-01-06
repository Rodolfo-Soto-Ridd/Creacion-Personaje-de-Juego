// ============================================
// TESTS DEL SISTEMA DE PERSONAJES
// ============================================

const { Character, CharacterFactory, CharacterBuilder } = require('./character-system');

describe('Character Class', () => {
  let character;

  beforeEach(() => {
    character = new Character('TestHero', 'Fighter', 1);
  });

  test('debe crear un personaje con valores por defecto', () => {
    expect(character.name).toBe('TestHero');
    expect(character.classType).toBe('Fighter');
    expect(character.level).toBe(1);
    expect(character.stats.hp).toBe(100);
  });

  test('debe subir de nivel correctamente', () => {
    const initialHp = character.stats.hp;
    const initialAttack = character.stats.attack;
    
    character.levelUp();
    
    expect(character.level).toBe(2);
    expect(character.stats.hp).toBe(initialHp + 20);
    expect(character.stats.attack).toBe(initialAttack + 2);
  });

  test('debe clonar personaje correctamente', () => {
    character.stats.hp = 200;
    character.addItem('Espada');
    
    const clone = character.clone();
    
    expect(clone.name).toBe(character.name);
    expect(clone.stats.hp).toBe(200);
    expect(clone.inventory).toContain('Espada');
    
    // Verificar que es una copia profunda
    clone.stats.hp = 300;
    expect(character.stats.hp).toBe(200);
  });

  test('debe añadir items al inventario', () => {
    character.addItem('Poción');
    character.addItem('Escudo');
    
    expect(character.inventory).toHaveLength(2);
    expect(character.inventory).toContain('Poción');
    expect(character.inventory).toContain('Escudo');
  });

  test('debe añadir habilidades', () => {
    character.addSkill('Golpe Crítico');
    
    expect(character.skills).toHaveLength(1);
    expect(character.skills).toContain('Golpe Crítico');
  });

  test('debe atacar a otro personaje', () => {
    const enemy = new Character('Enemy', 'Monster', 1);
    const initialEnemyHp = enemy.stats.hp;
    
    character.attack(enemy);
    
    expect(enemy.stats.hp).toBeLessThan(initialEnemyHp);
  });
});

describe('CharacterFactory Class', () => {
  let factory;
  let warriorProto;
  let mageProto;

  beforeEach(() => {
    factory = new CharacterFactory();
    
    warriorProto = new Character('Warrior', 'Fighter');
    warriorProto.stats = { hp: 150, mp: 20, attack: 15, defense: 10 };
    
    mageProto = new Character('Mage', 'Caster');
    mageProto.stats = { hp: 80, mp: 100, attack: 5, defense: 3 };
    
    factory.registerPrototype('warrior', warriorProto);
    factory.registerPrototype('mage', mageProto);
  });

  test('debe registrar prototipos correctamente', () => {
    expect(factory.prototypes['warrior']).toBeDefined();
    expect(factory.prototypes['mage']).toBeDefined();
  });

  test('debe crear personaje desde prototipo', () => {
    const warrior = factory.createCharacter('warrior', { name: 'Conan' });
    
    expect(warrior.name).toBe('Conan');
    expect(warrior.classType).toBe('Fighter');
    expect(warrior.stats.hp).toBe(150);
  });

  test('debe lanzar error para tipo no registrado', () => {
    expect(() => {
      factory.createCharacter('ninja');
    }).toThrow('Tipo de personaje \'ninja\' no registrado');
  });

  test('debe aplicar customizaciones al crear personaje', () => {
    const warrior = factory.createCharacter('warrior', { 
      name: 'CustomWarrior',
      level: 5 
    });
    
    expect(warrior.name).toBe('CustomWarrior');
    expect(warrior.level).toBe(5);
  });

  test('debe mantener independencia entre personajes clonados', () => {
    const warrior1 = factory.createCharacter('warrior', { name: 'Warrior1' });
    const warrior2 = factory.createCharacter('warrior', { name: 'Warrior2' });
    
    warrior1.levelUp();
    
    expect(warrior1.level).toBe(2);
    expect(warrior2.level).toBe(1);
    expect(warrior1.stats.hp).not.toBe(warrior2.stats.hp);
  });

  test('debe contar personajes creados', () => {
    factory.createCharacter('warrior', { name: 'W1' });
    factory.createCharacter('mage', { name: 'M1' });
    factory.createCharacter('warrior', { name: 'W2' });
    
    const stats = factory.getStats();
    expect(stats.totalCharactersCreated).toBe(3);
  });

  test('debe contar prototipos registrados', () => {
    const stats = factory.getStats();
    expect(stats.totalPrototypes).toBe(2);
  });
});

describe('CharacterBuilder Class', () => {
  let builder;

  beforeEach(() => {
    builder = new CharacterBuilder();
  });

  test('debe construir personaje con builder pattern', () => {
    const character = builder
      .setName('Thor')
      .setClass('God')
      .setLevel(50)
      .build();
    
    expect(character.name).toBe('Thor');
    expect(character.classType).toBe('God');
    expect(character.level).toBe(50);
  });

  test('debe añadir stats personalizados', () => {
    const character = builder
      .setName('Tank')
      .setStats({ hp: 500, defense: 50 })
      .build();
    
    expect(character.stats.hp).toBe(500);
    expect(character.stats.defense).toBe(50);
  });

  test('debe añadir items con builder', () => {
    const character = builder
      .setName('Collector')
      .addItem('Item1')
      .addItem('Item2')
      .addItem('Item3')
      .build();
    
    expect(character.inventory).toHaveLength(3);
    expect(character.inventory).toContain('Item2');
  });

  test('debe añadir skills con builder', () => {
    const character = builder
      .setName('Skilled')
      .addSkill('Skill1')
      .addSkill('Skill2')
      .build();
    
    expect(character.skills).toHaveLength(2);
    expect(character.skills).toContain('Skill1');
  });

  test('debe resetear builder después de build', () => {
    const character1 = builder
      .setName('First')
      .setLevel(10)
      .build();
    
    const character2 = builder
      .setName('Second')
      .build();
    
    expect(character1.name).toBe('First');
    expect(character2.name).toBe('Second');
    expect(character2.level).toBe(1); // Valor por defecto
  });

  test('debe permitir encadenamiento de métodos', () => {
    const result = builder
      .setName('Test')
      .setClass('Test')
      .setLevel(1);
    
    expect(result).toBe(builder);
  });
});

describe('Sistema de Combate', () => {
  test('debe calcular daño correctamente', () => {
    const attacker = new Character('Attacker', 'Fighter');
    attacker.stats.attack = 20;
    
    const defender = new Character('Defender', 'Tank');
    defender.stats.defense = 5;
    defender.stats.hp = 100;
    
    attacker.attack(defender);
    
    // Daño = attack - defense = 20 - 5 = 15
    expect(defender.stats.hp).toBe(85);
  });

  test('no debe causar daño negativo', () => {
    const weakAttacker = new Character('Weak', 'Novice');
    weakAttacker.stats.attack = 5;
    
    const strongDefender = new Character('Tank', 'Guardian');
    strongDefender.stats.defense = 20;
    const initialHp = strongDefender.stats.hp;
    
    weakAttacker.attack(strongDefender);
    
    // Daño mínimo es 0
    expect(strongDefender.stats.hp).toBe(initialHp);
  });
});

describe('Integración Factory + Prototype', () => {
  test('debe mantener independencia entre prototipos y creaciones', () => {
    const factory = new CharacterFactory();
    
    const proto = new Character('Proto', 'Base');
    proto.stats.hp = 200;
    
    factory.registerPrototype('base', proto);
    
    const char1 = factory.createCharacter('base', { name: 'Char1' });
    char1.stats.hp = 300;
    
    const char2 = factory.createCharacter('base', { name: 'Char2' });
    
    expect(proto.stats.hp).toBe(200);
    expect(char2.stats.hp).toBe(200);
    expect(char1.stats.hp).toBe(300);
  });
});