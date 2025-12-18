import { create } from 'zustand'

const WEAPONS = {
  pistol: {
    id: 'pistol',
    name: 'Pistol',
    damage: 25,
    fireRate: 400,
    reloadTime: 1500,
    magazineSize: 12,
    maxAmmo: 36,
    spread: 0.02,
    recoil: 0.03,
    price: 0,
    automatic: false
  },
  rifle: {
    id: 'rifle',
    name: 'Rifle',
    damage: 30,
    fireRate: 100,
    reloadTime: 2500,
    magazineSize: 30,
    maxAmmo: 90,
    spread: 0.04,
    recoil: 0.05,
    price: 2700,
    automatic: true
  },
  sniper: {
    id: 'sniper',
    name: 'Sniper',
    damage: 100,
    fireRate: 1500,
    reloadTime: 3500,
    magazineSize: 5,
    maxAmmo: 20,
    spread: 0.001,
    recoil: 0.15,
    price: 4750,
    automatic: false
  },
  smg: {
    id: 'smg',
    name: 'SMG',
    damage: 20,
    fireRate: 70,
    reloadTime: 2000,
    magazineSize: 25,
    maxAmmo: 100,
    spread: 0.06,
    recoil: 0.02,
    price: 1500,
    automatic: true
  }
}

const initialPlayerState = {
  health: 100,
  armor: 0,
  money: 800,
  currentWeapon: 'pistol',
  weapons: ['pistol'],
  ammo: { pistol: 12, rifle: 0, sniper: 0, smg: 0 },
  reserveAmmo: { pistol: 36, rifle: 0, sniper: 0, smg: 0 },
  kills: 0,
  deaths: 0,
  position: [0, 1, 0]
}

export const useGameStore = create((set, get) => ({
  gameState: 'menu',
  gameMode: 'deathmatch',
  difficulty: 'normal',
  isPointerLocked: false,
  showBuyMenu: false,
  showScoreboard: false,
  
  round: 1,
  roundTime: 120,
  roundPhase: 'buy',
  buyTimeLeft: 15,
  
  team: 'ct',
  ctScore: 0,
  tScore: 0,
  
  player: { ...initialPlayerState },
  
  bots: [],
  killFeed: [],
  
  weapons: WEAPONS,
  
  setGameState: (state) => set({ gameState: state }),
  setGameMode: (mode) => set({ gameMode: mode }),
  setDifficulty: (diff) => set({ difficulty: diff }),
  setPointerLocked: (locked) => set({ isPointerLocked: locked }),
  setShowBuyMenu: (show) => set({ showBuyMenu: show }),
  setShowScoreboard: (show) => set({ showScoreboard: show }),
  setTeam: (team) => set({ team }),
  
  startGame: () => {
    const { team, gameMode } = get()
    const bots = generateBots(team, gameMode)
    set({
      gameState: 'playing',
      round: 1,
      roundTime: 120,
      roundPhase: 'buy',
      buyTimeLeft: 15,
      ctScore: 0,
      tScore: 0,
      player: { ...initialPlayerState },
      bots,
      killFeed: []
    })
  },
  
  updateRoundTime: (delta) => {
    const { roundTime, roundPhase, buyTimeLeft } = get()
    if (roundPhase === 'buy') {
      const newBuyTime = buyTimeLeft - delta
      if (newBuyTime <= 0) {
        set({ roundPhase: 'active', showBuyMenu: false })
      } else {
        set({ buyTimeLeft: newBuyTime })
      }
    } else {
      const newTime = roundTime - delta
      if (newTime <= 0) {
        get().endRound('time')
      } else {
        set({ roundTime: newTime })
      }
    }
  },
  
  endRound: (reason) => {
    const { team, ctScore, tScore, round, player } = get()
    let newCtScore = ctScore
    let newTScore = tScore
    
    if (reason === 'ct_win' || (reason === 'time' && team === 'ct')) {
      newCtScore++
    } else {
      newTScore++
    }
    
    const bots = generateBots(team, get().gameMode)
    
    set({
      ctScore: newCtScore,
      tScore: newTScore,
      round: round + 1,
      roundTime: 120,
      roundPhase: 'buy',
      buyTimeLeft: 15,
      player: {
        ...initialPlayerState,
        money: Math.min(player.money + 3000, 16000),
        kills: player.kills,
        deaths: player.deaths
      },
      bots
    })
  },
  
  damagePlayer: (amount) => {
    const { player } = get()
    let damage = amount
    let newArmor = player.armor
    
    if (player.armor > 0) {
      const armorAbsorb = Math.min(player.armor, damage * 0.5)
      newArmor = player.armor - armorAbsorb
      damage = damage - armorAbsorb
    }
    
    const newHealth = Math.max(0, player.health - damage)
    
    if (newHealth <= 0) {
      get().playerDied()
    } else {
      set({ player: { ...player, health: newHealth, armor: newArmor } })
    }
  },
  
  playerDied: () => {
    const { player, team } = get()
    set({
      player: { ...player, health: 0, deaths: player.deaths + 1 }
    })
    
    setTimeout(() => {
      get().endRound(team === 'ct' ? 't_win' : 'ct_win')
    }, 3000)
  },
  
  shoot: () => {
    const { player, weapons } = get()
    const weapon = weapons[player.currentWeapon]
    
    if (player.ammo[player.currentWeapon] <= 0) return false
    
    set({
      player: {
        ...player,
        ammo: {
          ...player.ammo,
          [player.currentWeapon]: player.ammo[player.currentWeapon] - 1
        }
      }
    })
    
    return true
  },
  
  reload: () => {
    const { player, weapons } = get()
    const weapon = weapons[player.currentWeapon]
    const currentAmmo = player.ammo[player.currentWeapon]
    const reserveAmmo = player.reserveAmmo[player.currentWeapon]
    
    if (currentAmmo >= weapon.magazineSize || reserveAmmo <= 0) return
    
    const needed = weapon.magazineSize - currentAmmo
    const toReload = Math.min(needed, reserveAmmo)
    
    set({
      player: {
        ...player,
        ammo: {
          ...player.ammo,
          [player.currentWeapon]: currentAmmo + toReload
        },
        reserveAmmo: {
          ...player.reserveAmmo,
          [player.currentWeapon]: reserveAmmo - toReload
        }
      }
    })
  },
  
  switchWeapon: (weaponId) => {
    const { player } = get()
    if (player.weapons.includes(weaponId)) {
      set({ player: { ...player, currentWeapon: weaponId } })
    }
  },
  
  buyWeapon: (weaponId) => {
    const { player, weapons, roundPhase } = get()
    if (roundPhase !== 'buy') return false
    
    const weapon = weapons[weaponId]
    if (player.money < weapon.price) return false
    if (player.weapons.includes(weaponId)) return false
    
    set({
      player: {
        ...player,
        money: player.money - weapon.price,
        weapons: [...player.weapons, weaponId],
        currentWeapon: weaponId,
        ammo: { ...player.ammo, [weaponId]: weapon.magazineSize },
        reserveAmmo: { ...player.reserveAmmo, [weaponId]: weapon.maxAmmo }
      }
    })
    
    return true
  },
  
  buyArmor: () => {
    const { player, roundPhase } = get()
    if (roundPhase !== 'buy') return false
    if (player.money < 1000 || player.armor >= 100) return false
    
    set({
      player: {
        ...player,
        money: player.money - 1000,
        armor: 100
      }
    })
    
    return true
  },
  
  damageBot: (botId, damage, isHeadshot) => {
    const { bots, player, team } = get()
    const actualDamage = isHeadshot ? damage * 2.5 : damage
    
    const newBots = bots.map(bot => {
      if (bot.id === botId) {
        const newHealth = Math.max(0, bot.health - actualDamage)
        if (newHealth <= 0 && bot.health > 0) {
          get().addKillFeed('Player', bot.name, isHeadshot)
          set({ player: { ...player, kills: player.kills + 1, money: Math.min(player.money + 300, 16000) } })
        }
        return { ...bot, health: newHealth }
      }
      return bot
    })
    
    set({ bots: newBots })
    
    const enemyBots = newBots.filter(b => b.team !== team)
    if (enemyBots.every(b => b.health <= 0)) {
      setTimeout(() => get().endRound(team === 'ct' ? 'ct_win' : 't_win'), 1000)
    }
  },
  
  updateBotPosition: (botId, position) => {
    const { bots } = get()
    set({
      bots: bots.map(bot => 
        bot.id === botId ? { ...bot, position } : bot
      )
    })
  },
  
  addKillFeed: (killer, victim, isHeadshot) => {
    const { killFeed } = get()
    const newEntry = {
      id: Date.now(),
      killer,
      victim,
      isHeadshot,
      timestamp: Date.now()
    }
    
    set({ killFeed: [...killFeed.slice(-4), newEntry] })
    
    setTimeout(() => {
      set(state => ({
        killFeed: state.killFeed.filter(k => k.id !== newEntry.id)
      }))
    }, 5000)
  },
  
  setPlayerPosition: (position) => {
    set(state => ({
      player: { ...state.player, position }
    }))
  }
}))

function generateBots(playerTeam, gameMode) {
  const botNames = {
    ct: ['Alpha', 'Bravo', 'Charlie', 'Delta'],
    t: ['Viper', 'Shadow', 'Ghost', 'Phantom']
  }
  
  const bots = []
  const teamsToGenerate = ['ct', 't']
  
  teamsToGenerate.forEach(team => {
    const count = team === playerTeam ? 3 : 4
    const names = botNames[team]
    
    for (let i = 0; i < count; i++) {
      const spawnOffset = i * 3
      bots.push({
        id: `${team}-${i}`,
        name: names[i],
        team,
        health: 100,
        armor: 0,
        weapon: 'rifle',
        position: team === 'ct' 
          ? [-20 + spawnOffset, 1, -20 + spawnOffset]
          : [20 - spawnOffset, 1, 20 - spawnOffset],
        rotation: [0, team === 'ct' ? Math.PI / 4 : -Math.PI * 3 / 4, 0],
        state: 'idle',
        target: null,
        lastShot: 0
      })
    }
  })
  
  return bots
}
