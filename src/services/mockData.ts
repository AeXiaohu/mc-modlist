import type { Mod } from '../types/mod';

export const mockMods: Mod[] = [
  {
    id: '1',
    name: 'Optifine',
    author: 'sp614x',
    version: '1.19.4 HD U G8',
    minecraftVersion: '1.19.4',
    description: 'Optifine is a Minecraft optimization mod. It allows Minecraft to run faster and look better with full support for HD textures and many configuration options.',
    shortDescription: 'Minecraft optimization mod with HD texture support',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minecraft%20Optifine%20mod%20thumbnail%20with%20green%20grass%20and%20optimization%20symbols&image_size=square_hd',
    screenshots: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minecraft%20Optifine%20screenshot%20showing%20enhanced%20graphics&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minecraft%20Optifine%20settings%20menu&image_size=landscape_16_9'
    ],
    downloadCount: 10000000,
    rating: 4.9,
    category: '优化',
    tags: ['优化', '性能', '图形'],
    releaseDate: '2023-03-01',
    lastUpdate: '2023-11-15',
    downloadLink: 'https://optifine.net/downloads',
    installationGuide: '1. Download the mod file\n2. Open Minecraft launcher\n3. Click on "Installations"\n4. Select your installation and click "Edit"\n5. Click on "More Options"\n6. Add "-javaagent:optifine.jar" to JVM arguments\n7. Click "Save" and run the game',
    changelog: 'Added support for Minecraft 1.19.4\nImproved performance\nFixed various bugs',
    compatibility: 'Compatible with most mods',
    authorContact: 'https://optifine.net'
  },
  {
    id: '2',
    name: 'JEI (Just Enough Items)',
    author: 'mezz',
    version: '1.19.4-11.6.1.1014',
    minecraftVersion: '1.19.4',
    description: 'JEI is an item and recipe viewing mod for Minecraft, built from the ground up for stability and performance.',
    shortDescription: 'Item and recipe viewing mod',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minecraft%20JEI%20mod%20thumbnail%20with%20item%20icons&image_size=square_hd',
    screenshots: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minecraft%20JEI%20interface%20showing%20item%20list&image_size=landscape_16_9'
    ],
    downloadCount: 8000000,
    rating: 4.8,
    category: '工具',
    tags: ['工具', '界面', '配方'],
    releaseDate: '2023-02-15',
    lastUpdate: '2023-10-20',
    downloadLink: 'https://www.curseforge.com/minecraft/mc-mods/jei',
    installationGuide: '1. Download the mod file\n2. Place it in your mods folder\n3. Run Minecraft with Forge installed',
    changelog: 'Added support for Minecraft 1.19.4\nImproved performance\nFixed recipe display issues',
    compatibility: 'Compatible with most mods',
    authorContact: 'https://www.curseforge.com/members/mezz/projects'
  },
  {
    id: '3',
    name: 'Thaumcraft',
    author: 'Azanor',
    version: '7.1.7',
    minecraftVersion: '1.12.2',
    description: 'Thaumcraft is a magic mod for Minecraft that adds a whole new aspect to the game. It allows players to research, discover and master the magical arts.',
    shortDescription: 'Magic mod with research system',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minecraft%20Thaumcraft%20mod%20thumbnail%20with%20magic%20symbols%20and%20arcane%20elements&image_size=square_hd',
    screenshots: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minecraft%20Thaumcraft%20magic%20cauldron%20and%20arcane%20workbench&image_size=landscape_16_9'
    ],
    downloadCount: 5000000,
    rating: 4.7,
    category: '魔法',
    tags: ['魔法', '研究', '冒险'],
    releaseDate: '2018-08-01',
    lastUpdate: '2020-03-15',
    downloadLink: 'https://www.curseforge.com/minecraft/mc-mods/thaumcraft',
    installationGuide: '1. Download the mod file\n2. Place it in your mods folder\n3. Run Minecraft with Forge installed',
    changelog: 'Fixed various bugs\nImproved performance',
    compatibility: 'Requires Forge',
    authorContact: 'https://www.curseforge.com/members/azanor/projects'
  },
  {
    id: '4',
    name: 'IndustrialCraft 2',
    author: 'Player',
    version: '2.8.270-ex112',
    minecraftVersion: '1.12.2',
    description: 'IndustrialCraft 2 is a mod that adds industrial machinery, power generation, and automation to Minecraft.',
    shortDescription: 'Industrial machinery and automation mod',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minecraft%20IndustrialCraft%202%20mod%20thumbnail%20with%20machines%20and%20power%20lines&image_size=square_hd',
    screenshots: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minecraft%20IndustrialCraft%202%20factory%20setup&image_size=landscape_16_9'
    ],
    downloadCount: 4000000,
    rating: 4.6,
    category: '科技',
    tags: ['科技', '工业', '自动化'],
    releaseDate: '2017-06-10',
    lastUpdate: '2021-01-20',
    downloadLink: 'https://www.curseforge.com/minecraft/mc-mods/industrial-craft',
    installationGuide: '1. Download the mod file\n2. Place it in your mods folder\n3. Run Minecraft with Forge installed',
    changelog: 'Fixed various bugs\nImproved performance',
    compatibility: 'Requires Forge',
    authorContact: 'https://www.curseforge.com/members/player/projects'
  },
  {
    id: '5',
    name: 'Biomes O Plenty',
    author: 'Glitchfiend',
    version: '1.19.4-17.1.1.593',
    minecraftVersion: '1.19.4',
    description: 'Biomes O Plenty adds a variety of new biomes to Minecraft, each with its own unique features, plants, and animals.',
    shortDescription: 'Adds new biomes to Minecraft',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minecraft%20Biomes%20O%27%20Plenty%20mod%20thumbnail%20with%20various%20biomes&image_size=square_hd',
    screenshots: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minecraft%20Biomes%20O%27%20Plenty%20colorful%20biome&image_size=landscape_16_9'
    ],
    downloadCount: 6000000,
    rating: 4.8,
    category: '世界生成',
    tags: ['世界生成', '生物群系', '冒险'],
    releaseDate: '2023-01-05',
    lastUpdate: '2023-12-10',
    downloadLink: 'https://www.curseforge.com/minecraft/mc-mods/biomes-o-plenty',
    installationGuide: '1. Download the mod file\n2. Place it in your mods folder\n3. Run Minecraft with Forge installed',
    changelog: 'Added support for Minecraft 1.19.4\nAdded new biomes\nFixed various bugs',
    compatibility: 'Compatible with most world generation mods',
    authorContact: 'https://www.curseforge.com/members/glitchfiend/projects'
  },
  {
    id: '6',
    name: 'Tinkers Construct',
    author: 'mDiyo',
    version: '3.2.3',
    minecraftVersion: '1.19.2',
    description: 'Tinkers Construct is a mod that allows you to create and customize your own tools and weapons with various materials and abilities.',
    shortDescription: 'Tool and weapon customization mod',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minecraft%20Tinkers%27%20Construct%20mod%20thumbnail%20with%20custom%20tools&image_size=square_hd',
    screenshots: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minecraft%20Tinkers%27%20Construct%20tool%20station&image_size=landscape_16_9'
    ],
    downloadCount: 7000000,
    rating: 4.7,
    category: '工具',
    tags: ['工具', '武器', '制作'],
    releaseDate: '2022-08-20',
    lastUpdate: '2023-09-15',
    downloadLink: 'https://www.curseforge.com/minecraft/mc-mods/tinkers-construct',
    installationGuide: '1. Download the mod file\n2. Place it in your mods folder\n3. Run Minecraft with Forge installed',
    changelog: 'Added support for Minecraft 1.19.2\nAdded new materials\nFixed various bugs',
    compatibility: 'Requires Forge',
    authorContact: 'https://www.curseforge.com/members/mdiyo/projects'
  }
];

export const mockCategories = [
  { id: '1', name: '科技', description: '科技类模组，如工业、自动化等' },
  { id: '2', name: '魔法', description: '魔法类模组，如法术、咒语等' },
  { id: '3', name: '冒险', description: '冒险类模组，如地牢、任务等' },
  { id: '4', name: '优化', description: '优化类模组，如性能提升、图形增强等' },
  { id: '5', name: '工具', description: '工具类模组，如物品管理、界面增强等' },
  { id: '6', name: '世界生成', description: '世界生成类模组，如新生物群系、地形等' },
  { id: '7', name: '装饰', description: '装饰类模组，如新方块、家具等' },
  { id: '8', name: '生物', description: '生物类模组，如新生物、宠物等' }
];

export const mockVersions = [
  { id: '1', version: '1.20.4' },
  { id: '2', version: '1.20.2' },
  { id: '3', version: '1.19.4' },
  { id: '4', version: '1.19.2' },
  { id: '5', version: '1.18.2' },
  { id: '6', version: '1.17.1' },
  { id: '7', version: '1.16.5' },
  { id: '8', version: '1.12.2' }
];
