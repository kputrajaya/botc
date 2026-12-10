(() => {
  const ROLE_GROUPS = ['townsfolk', 'outsider', 'minion', 'demon'];
  const NIGHT_MAX = 20;
  const BOTC = {
    roleCounts: {
      5: [3, 0, 1, 1], // Townsfolk, Outsider, Minion, Demon
      6: [3, 1, 1, 1],
      7: [5, 0, 1, 1],
      8: [5, 1, 1, 1],
      9: [5, 2, 1, 1],
      10: [7, 0, 2, 1],
      11: [7, 1, 2, 1],
      12: [7, 2, 2, 1],
      13: [9, 0, 3, 1],
      14: [9, 1, 3, 1],
      15: [9, 2, 3, 1],
    },
    orders: {
      firstNight: [
        'Kazali',
        'Philosopher',
        'Alchemist',
        'Poppy Grower',
        'Yaggababble',
        'Magician',
        '(Minion info)',
        'Snitch',
        'Lunatic',
        'Summoner',
        '(Demon info)',
        'King',
        'Sailor',
        'Marionette',
        'Engineer',
        'Preacher',
        "Lil' Monsta",
        'Lleech',
        'Poisoner',
        'Widow',
        'Courtier',
        'Snake Charmer',
        'Godfather',
        "Devil's Advocate",
        'Evil Twin',
        'Witch',
        'Cerenovus',
        'Fearmonger',
        'Harpy',
        'Mezepheles',
        'Pukka',
        'Pixie',
        'Huntsman',
        'Damsel',
        'Amnesiac',
        'Washerwoman',
        'Librarian',
        'Investigator',
        'Chef',
        'Empath',
        'Fortune Teller',
        'Butler',
        'Grandmother',
        'Clockmaker',
        'Dreamer',
        'Seamstress',
        'Steward',
        'Knight',
        'Noble',
        'Balloonist',
        'Shugenja',
        'Village Idiot',
        'Bounty Hunter',
        'Nightwatchman',
        'Cult Leader',
        'Spy',
        'Ogre',
        'High Priestess',
        'General',
        'Chambermaid',
        'Mathematician',
      ],
      otherNights: [
        'Philosopher',
        'Poppy Grower',
        'Sailor',
        'Engineer',
        'Preacher',
        'Poisoner',
        'Courtier',
        'Innkeeper',
        'Gambler',
        'Acrobat',
        'Snake Charmer',
        'Monk',
        "Devil's Advocate",
        'Witch',
        'Cerenovus',
        'Pit-Hag',
        'Fearmonger',
        'Harpy',
        'Mezepheles',
        'Scarlet Woman',
        'Summoner',
        'Lunatic',
        'Exorcist',
        'Lycanthrope',
        'Legion',
        'Imp',
        'Zombuul',
        'Pukka',
        'Shabaloth',
        'Po',
        'Fang Gu',
        'No Dashii',
        'Vortox',
        'Vigormortis',
        'Ojo',
        'Al-Hadikhia',
        'Lleech',
        "Lil' Monsta",
        'Yaggababble',
        'Kazali',
        'Assassin',
        'Godfather',
        'Gossip',
        'Hatter',
        'Barber',
        'Sweetheart',
        'Sage',
        'Banshee',
        'Professor',
        'Choirboy',
        'Huntsman',
        'Damsel',
        'Amnesiac',
        'Farmer',
        'Tinker',
        'Moonchild',
        'Grandmother',
        'Ravenkeeper',
        'Empath',
        'Fortune Teller',
        'Undertaker',
        'Dreamer',
        'Flowergirl',
        'Town Crier',
        'Oracle',
        'Seamstress',
        'Juggler',
        'Balloonist',
        'Village Idiot',
        'King',
        'Bounty Hunter',
        'Nightwatchman',
        'Cult Leader',
        'Butler',
        'Spy',
        'High Priestess',
        'General',
        'Chambermaid',
        'Mathematician',
      ],
    },
    evilInfoSteps: new Set(['(Minion info)', '(Demon info)']),
    markers: {
      Artist: ['No Ability'],
      Assassin: ['Dead', 'No Ability'],
      Barber: ['Haircuts Tonight'],
      Butler: ['Master'],
      Cerenovus: ['Mad'],
      Courtier: ['Drunk 1', 'Drunk 2', 'Drunk 3', 'No Ability'],
      "Devil's Advocate": ['Survives Execution'],
      'Evil Twin': ['Twin'],
      Exorcist: ['Chosen'],
      'Fang Gu': ['Once', 'Dead'],
      Flowergirl: ['Demon Voted', 'Demon Not Voted'],
      Fool: ['No Ability'],
      'Fortune Teller': ['Red Herring'],
      Gambler: ['Dead'],
      Godfather: ['Died Today', 'Dead'],
      Goon: ['Drunk'],
      Gossip: ['Dead'],
      Grandmother: ['Grandchild', 'Dead'],
      Imp: ['Dead', 'Imp 2', 'Imp 3'],
      Innkeeper: ['Safe 1', 'Safe 2', 'Drunk'],
      Investigator: ['Minion', 'Wrong'],
      Juggler: ['Correct 1', 'Correct 2', 'Correct 3', 'Correct 4', 'Correct 5'],
      Librarian: ['Outsider', 'Wrong'],
      Minstrel: ['Everyone Is Drunk'],
      Mathematician: ['Abnormal 1', 'Abnormal 2', 'Abnormal 3', 'Abnormal 4', 'Abnormal 5'],
      Monk: ['Safe'],
      Moonchild: ['Dead'],
      'No Dashii': ['Dead', 'Poisoned 1', 'Poisoned 2'],
      Philosopher: ['Is The Philosopher', 'Drunk'],
      Po: ['Dead 1', 'Dead 2', 'Dead 3', 'Three Attacks'],
      Poisoner: ['Poisoned'],
      Professor: ['Alive', 'No Ability'],
      Pukka: ['Poisoned 1', 'Poisoned 2', 'Dead'],
      Sage: ['Demon', 'Wrong'],
      Sailor: ['Drunk'],
      'Scarlet Woman': ['Is The Demon'],
      Seamstress: ['No Ability'],
      Shabaloth: ['Dead 1', 'Dead 2', 'Alive'],
      Slayer: ['No Ability'],
      'Snake Charmer': ['Poisoned'],
      Sweetheart: ['Drunk'],
      'Tea Lady': ['Cannot Die 1', 'Cannot Die 2'],
      Tinker: ['Dead'],
      'Town Crier': ['Minion Nominated', 'Minions Not Nominated'],
      Undertaker: ['Died Today'],
      Vigormortis: [
        'Dead',
        'Poisoned 1',
        'Poisoned 2',
        'Poisoned 3',
        'Has Ability 1',
        'Has Ability 2',
        'Has Ability 3',
      ],
      Virgin: ['No Ability'],
      Vortox: ['Dead'],
      Washerwoman: ['Townsfolk', 'Wrong'],
      Zombuul: ['Died Today', 'Dead'],
      '': ['Good*', 'Evil*', 'Tag*'],
    },
    sets: {
      tb: {
        name: 'Trouble Brewing',
        roles: {
          townsfolk: [
            'Washerwoman',
            'Librarian',
            'Investigator',
            'Chef',
            'Empath',
            'Fortune Teller',
            'Undertaker',
            'Monk',
            'Ravenkeeper',
            'Virgin',
            'Slayer',
            'Soldier',
            'Mayor',
          ],
          outsider: ['Butler', 'Drunk', 'Recluse', 'Saint'],
          minion: ['Poisoner', 'Spy', 'Scarlet Woman', 'Baron'],
          demon: ['Imp'],
        },
        markers: ['Is Drunk'],
      },
      bmr: {
        name: 'Bad Moon Rising',
        roles: {
          townsfolk: [
            'Grandmother',
            'Sailor',
            'Chambermaid',
            'Exorcist',
            'Innkeeper',
            'Gambler',
            'Gossip',
            'Courtier',
            'Professor',
            'Minstrel',
            'Tea Lady',
            'Pacifist',
            'Fool',
          ],
          outsider: ['Goon', 'Lunatic', 'Tinker', 'Moonchild'],
          minion: ['Godfather', "Devil's Advocate", 'Assassin', 'Mastermind'],
          demon: ['Zombuul', 'Pukka', 'Shabaloth', 'Po'],
        },
        markers: ['Is Lunatic'],
      },
      sv: {
        name: 'Sects and Violets',
        roles: {
          townsfolk: [
            'Clockmaker',
            'Dreamer',
            'Snake Charmer',
            'Mathematician',
            'Flowergirl',
            'Town Crier',
            'Oracle',
            'Savant',
            'Seamstress',
            'Philosopher',
            'Artist',
            'Juggler',
            'Sage',
          ],
          outsider: ['Mutant', 'Sweetheart', 'Barber', 'Klutz'],
          minion: ['Evil Twin', 'Witch', 'Cerenovus', 'Pit-Hag'],
          demon: ['Fang Gu', 'Vigormortis', 'No Dashii', 'Vortox'],
        },
      },
      ngj: {
        name: 'No Greater Joy',
        roles: {
          townsfolk: ['Clockmaker', 'Investigator', 'Empath', 'Chambermaid', 'Artist', 'Sage'],
          outsider: ['Drunk', 'Klutz'],
          minion: ['Scarlet Woman', 'Baron'],
          demon: ['Imp'],
        },
        markers: ['Is Drunk'],
      },
      oti: {
        name: 'On Thin Ice',
        roles: {
          townsfolk: ['Artist', 'Philosopher', 'Professor', 'Seamstress', 'Slayer', 'Virgin'],
          outsider: ['Klutz', 'Moonchild'],
          minion: ['Evil Twin', 'Mastermind'],
          demon: ['Pukka'],
        },
      },
    },
  };
  const PROMPTS = Object.freeze({
    demon: { label: 'Demon', message: 'This is the Demon' },
    minions: { label: 'Minions', message: 'These are your Minions' },
    you: { label: 'You are:', message: 'You are:', max: 1 },
    player: { label: 'Player is:', message: 'This player is:', max: 1 },
    notInPlay: { label: 'Not in play:', message: 'Not in play:', max: 3 },
    selected: { label: 'Selected you', message: 'This character\nselected you' },
    nominated: { label: 'Nominated?', message: 'Did you nominate today?' },
    voted: { label: 'Voted?', message: 'Did you vote today?' },
  });
  const DATA_JSON = JSON.stringify({
    set: null,
    night: 1,
    players: [],
  });
  const PLAYER_JSON = JSON.stringify({
    initial: '',
    status: 'alive', // alive, dead_vote, dead_no_vote
    role: null,
    group: null,
    markers: [],
    addedMarker: null, // Temporary, resets every time
  });

  document.addEventListener('alpine:init', () => {
    const notyf = typeof Notyf === 'undefined'
      ? { success() { }, error() { } }
      : new Notyf({
        ripple: false,
        position: { x: 'center' },
      });
    const copyText = async (text) => {
      // Copy using execCommand
      const el = document.createElement('textarea');
      el.style.opacity = 0;
      document.body.prepend(el);
      el.value = text;
      el.focus();
      el.select();
      const result = document.execCommand && document.execCommand('copy');
      el.remove();
      if (result === true) return true;

      // Copy using navigator.clipboard
      if (navigator.clipboard) {
        try {
          await navigator.clipboard.writeText(text);
          return true;
        } catch { }
      }

      return false;
    };

    const randomKey = (length) => {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      const values = crypto.getRandomValues(new Uint8Array(length));
      return Array.from(values, (v) => chars[v % chars.length]).join('');
    };

    Alpine.data('botc', function () {
      const isSquare = document.body.dataset.view === 'square';
      return {
        data: isSquare ? JSON.parse(DATA_JSON) : this.$persist(JSON.parse(DATA_JSON)),
        isSquare,
        nightMax: NIGHT_MAX,
        isOnline: false,
        showOrder: true,
        promptPhrase: null,
        promptRoles: [],
        prompter: {
          active: false,
          message: null,
        },
        sharer: {
          active: false,
          show: false,
          index: 0,
        },
        prompts: PROMPTS,
        playerCountInput: 7,
        setInput: 'tb',

        // Computed
        get sets() {
          return Object.fromEntries(Object.keys(BOTC.sets).map((key) => [key, BOTC.sets[key].name]));
        },
        get showSetupModal() {
          return !this.data.players.length || !this.data.set;
        },
        get set() {
          return BOTC.sets[this.data.set] || BOTC.sets[Object.keys(BOTC.sets)[0]];
        },
        get roleCounts() {
          const counts = BOTC.roleCounts[this.data.players.length] || [];
          return counts.map((count, i) => ({ count, group: ROLE_GROUPS[i] }));
        },
        get alivePlayerCount() {
          return this.data.players.filter((p) => p.status === 'alive').length;
        },
        get requiredVoteCount() {
          return Math.ceil(this.alivePlayerCount / 2);
        },
        get evilInfoGiven() {
          return this.data.players.length >= 7;
        },
        get setRoles() {
          const roles = this.set.roles;
          return new Set(
            Object.keys(roles)
              .map((g) => roles[g])
              .flat(),
          );
        },
        get chosenRoles() {
          return new Set(this.data.players.map((p) => p.role).filter(Boolean));
        },
        get firstNightOrder() {
          const setRoles = this.setRoles;
          const chosenRoles = this.chosenRoles;
          return BOTC.orders.firstNight
            .filter((r) => BOTC.evilInfoSteps.has(r) || setRoles.has(r))
            .map((r) => ({
              name: r,
              active: BOTC.evilInfoSteps.has(r) ? this.evilInfoGiven : chosenRoles.has(r),
            }));
        },
        get otherNightsOrder() {
          const setRoles = this.setRoles;
          const rolesMap = this.data.players.reduce((acc, p) => {
            acc[p.role] = p;
            return acc;
          }, {});
          return BOTC.orders.otherNights
            .filter((r) => setRoles.has(r))
            .map((r) => ({ name: r, active: rolesMap[r] && rolesMap[r].status === 'alive' }));
        },
        get currentNightOrder() {
          return this.data.night === 1 ? this.firstNightOrder : this.otherNightsOrder;
        },
        get availableMarkers() {
          const chosenRoles = this.chosenRoles;
          const roleMarkers = Object.keys(BOTC.markers)
            .filter((r) => r && chosenRoles.has(r))
            .flatMap((r) => {
              let shortRole = r
                .replace(/[^A-Za-z]/g, ' ')
                .split(' ')[0]
                .substring(0, 5)
                .toUpperCase();
              return BOTC.markers[r].map((m) => shortRole + ' · ' + m);
            });
          const setMarkers = this.set.markers || [];
          return [...roleMarkers, ...setMarkers, ...BOTC.markers['']];
        },
        get playerGroups() {
          const players = this.data.players;
          const mid = Math.ceil(players.length / 2);
          return [
            { players: players.slice(0, mid), start: 0 },
            { players: players.slice(mid), start: mid },
          ];
        },

        // Method
        submitSetup() {
          const playerCount = Number(this.playerCountInput);
          const set = this.setInput;
          if (!playerCount || !set) {
            alert('Choose a player count and an edition.');
            return;
          }

          // Randomize roles
          const roleGroups = Object.values(BOTC.sets[set].roles);
          const roleCounts = BOTC.roleCounts[playerCount];
          if (!roleCounts) {
            alert('5 to 15 players only.');
            return;
          }
          const shuffle = (list) => {
            for (let i = list.length - 1; i > 0; i--) {
              const j = Math.floor(Math.random() * (i + 1));
              [list[i], list[j]] = [list[j], list[i]];
            }
            return list;
          };
          const selectedRoles = [];
          roleCounts.forEach((roleCount, i) => {
            const group = roleGroups[i] || [];
            shuffle(group.map((role, index) => ({ role, index })))
              .slice(0, roleCount)
              .sort((a, b) => a.index - b.index)
              .forEach((item) => selectedRoles.push(item.role));
          });
          if (selectedRoles.length !== playerCount) {
            alert(`${BOTC.sets[set].name} doesn't have enough roles for ${playerCount} players.`);
            return;
          }

          // Update data
          this.data.players = [];
          for (let i = 0; i < playerCount; i++) {
            this.data.players.push(JSON.parse(PLAYER_JSON));
          }
          this.data.set = set;
          selectedRoles.forEach((role, i) => {
            const player = this.data.players[i];
            player.role = role;
            this.changeRole(player);
          });
        },
        setInitial(player) {
          let initial = prompt('Set an initial (A-Z).', player.initial || '');
          if (initial === null) return;

          initial = initial.trim().toUpperCase();
          const isAlphabet = /^[A-Z]+$/.test(initial);
          if (isAlphabet && initial.length === this.data.players.length) {
            this.data.players.forEach((p, i) => {
              p.initial = initial[i];
            });
          } else if ((isAlphabet && initial.length === 1) || !initial) {
            player.initial = initial;
          } else {
            notyf.error(`Enter 1 letter or ${this.data.players.length} to fill all.`);
          }
        },
        changeRole(player) {
          // Record group
          const roles = this.set.roles;
          player.group = null;
          for (let group in roles) {
            if (roles[group].indexOf(player.role) >= 0) {
              player.group = group;
              break;
            }
          }

          // Clean up invalid markers
          const availableMarkers = new Set(this.availableMarkers);
          this.data.players.forEach((p) => {
            p.markers = p.markers.filter((m) => availableMarkers.has(m));
          });
        },
        addMarker(player) {
          const marker = player.addedMarker;
          player.addedMarker = null;
          if (!marker) return;

          // If exists, remove
          if (player.markers.indexOf(marker) >= 0) {
            this.removeMarker(player, marker);
            return;
          }

          // Add marker
          if (!marker.endsWith('*')) {
            this.data.players.forEach((p) => {
              p.markers = p.markers.filter((m) => m !== marker);
            });
          }
          player.markers.push(marker);
        },
        removeMarker(player, marker) {
          player.markers = player.markers.filter((m) => m !== marker);
        },
        formatMarker(text) {
          return text.replace(/[\s\*]/g, '');
        },
        stepNight(direction) {
          const next = this.data.night + (direction > 0 ? 1 : -1);
          this.data.night = Math.min(NIGHT_MAX, Math.max(1, next));
        },
        shuffleRoles() {
          if (!confirm('Shuffle roles and markers?')) return;

          const players = this.data.players;

          // Pick a random index and swap it with the current one
          let cur = players.length;
          let ran;
          while (cur > 0) {
            ran = Math.floor(Math.random() * cur);
            cur--;
            [players[cur].role, players[ran].role] = [players[ran].role, players[cur].role];
            [players[cur].markers, players[ran].markers] = [players[ran].markers, players[cur].markers];
          }

          // Refresh groups and markers
          players.forEach((p) => {
            this.changeRole(p);
          });
        },
        toggleSharer() {
          // Validate and prompt action
          const roles = new Set();
          let duplicate;
          for (const player of this.data.players) {
            // Lunatic shares Demon's role, so a pair is expected
            if (player.group === 'demon' && player.markers.includes('Is Lunatic')) continue;
            if (roles.has(player.role)) duplicate = duplicate || player.role;
            else roles.add(player.role);
          }
          if (roles.has('Drunk')) {
            notyf.error("Set Drunk to believed role.");
            return;
          }
          if (roles.has('Lunatic')) {
            notyf.error("Set Lunatic to believed role.");
            return;
          }
          if (duplicate) {
            notyf.error(`Duplicate: ${duplicate}`);
            return;
          }
          if (!confirm('Start sharing roles?')) return;
          this.sharer.active = true;
        },
        sharerNext() {
          if (this.sharer.show) {
            this.sharer.index++;
            this.sharer.show = false;
          } else if (this.sharer.index >= this.data.players.length) {
            if (!confirm('Finish sharing and close the sharer?')) return;
            this.sharer.active = false;
            this.sharer.show = false;
            this.sharer.index = 0;
          } else {
            this.sharer.show = true;
          }
        },
        togglePrompter() {
          this.prompter.active = !this.prompter.active;
        },
        promptClickPhrase(kind) {
          const config = PROMPTS[kind];
          if (!config.max) return this.promptSet(config.message);
          if (this.promptPhrase === kind) return this.promptSet(null);
          this.promptSet(null, kind);
        },
        promptClickRole(role) {
          const config = PROMPTS[this.promptPhrase];
          if (!config) return this.promptSet(role);
          const index = this.promptRoles.indexOf(role);
          if (index >= 0) {
            this.promptRoles.splice(index, 1);
          } else if (this.promptRoles.length < config.max) {
            this.promptRoles.push(role);
          }
          if (this.promptRoles.length === config.max) {
            this.promptSet(`${config.message}\n${this.promptRoles.join(', ')}`);
          }
        },
        promptClickCustom() {
          const message = prompt('Type custom message');
          if (message) this.promptSet(message);
        },
        promptSet(message, kind = null) {
          this.promptPhrase = kind;
          this.promptRoles = [];
          this.prompter.message = message;
        },
        squareLink() {
          return new URL(`square.html${window.location.search}`, window.location.href).href;
        },
        squareLinkClick() {
          // Start syncing under a new random key on first click
          if (!this.isOnline) {
            const url = new URL(window.location.href);
            url.searchParams.set('k', randomKey(10));
            history.replaceState(null, '', url);
            this.startSync();
          }
          copyText(this.squareLink());
          notyf.success('Square link copied');
        },
        copyLink(e, label) {
          const link = e.currentTarget.href;
          if (!link) return;
          copyText(link);
          notyf.success(`${label} link copied`);
        },
        reset() {
          if (!confirm('Reset the game and clear all data?')) return;

          this.data = JSON.parse(DATA_JSON);
          window.location.reload();
        },

        // Initialization
        startSync() {
          const ps = new PubSub({
            host: 'wss://pubsub.h.kvn.pt',
            appKey: 'botc',
            readOnly: this.isSquare,
            getData: () => this.data,
            setData: (data) => (this.data = data),
            onOpen: () => ps.pub(),
          });
          this.$watch('data', ps.pub);
          this.isOnline = ps.active;
        },
        init() {
          this.startSync();

          // Page state and purpose
          this.data.night = Math.min(NIGHT_MAX, Math.max(1, this.data.night || 1));
          delete this.data.prompter; // Prompter state is no longer persisted
          delete this.data.sharer; // Sharer state is no longer persisted
          this.data.players.forEach((player) => (player.addedMarker = null)); // Transient UI pick

          // Guard against an accidental reload mid-share revealing the grimoire
          window.addEventListener('beforeunload', (e) => {
            if (!this.sharer.active) return;
            e.preventDefault();
            e.returnValue = 'Finish sharing and close the sharer?';
          });
        },
      };
    });
  });
})();
