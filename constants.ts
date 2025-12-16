import { QuizContent, Language } from './types';

export const CONTENT: Record<Language, QuizContent> = {
  FR: {
    ui: {
      next: "SUIVANT",
      back: "RETOUR",
      generating: "GÉNÉRATION DU VIBE",
      loadingSubtitle: "Un peu de patience\nla magie opère",
      share: "PARTAGER",
      editPlaceholder: "Modifie ton message ici...",
      shareTitle: "Ma Carte de Noël",
      shareText: "J'ai généré ma carte de Noël. C'est de l'art.",
      restart: "RECOMMENCER",
      songLabel: "TON HYMNE DE NOËL",
      listenSpotify: "ÉCOUTER SUR SPOTIFY"
    },
    questions: [
      {
        id: 1,
        question: "TON HUMEUR DE NOËL AUJOURD'HUI, C'EST PLUTÔT…",
        answers: [
          { id: '1a', text: "Ultra festive, je fredonne des chants sans raison", trait: "Mood: Festive enthusiastic" },
          { id: '1b', text: "Tranquille, plaid + chocolat chaud", trait: "Mood: Cozy chill" },
          { id: '1c', text: "Chaotique, j’ai déjà mangé les chocolats du calendrier", trait: "Mood: Chaotic energy" },
          { id: '1d', text: "« Noël ? Ah oui, déjà… »", trait: "Mood: Detached ironic" }
        ]
      },
      {
        id: 2,
        question: "CHOISIS TON ÉLÉMENT DE NOËL INDISPENSABLE (SANS RÉFLÉCHIR) :",
        answers: [
          { id: '2a', text: "Une guirlande qui clignote trop fort", trait: "Aesthetic: Neon lights" },
          { id: '2b', text: "Un mug kitsch avec un renne dessus", trait: "Aesthetic: Kitsch" },
          { id: '2c', text: "Un cadeau emballé n’importe comment", trait: "Aesthetic: Messy DIY" },
          { id: '2d', text: "Un sapin un peu de travers mais plein de charme", trait: "Aesthetic: Imperfect authentic" }
        ]
      },
      {
        id: 3,
        question: "SI TA CARTE DE NOËL AVAIT UNE AMBIANCE, CE SERAIT…",
        answers: [
          { id: '3a', text: "Un film de Noël des années 90", trait: "Vibe: 90s Retro" },
          { id: '3b', text: "Une soirée de famille légèrement incontrôlable", trait: "Vibe: Party chaos" },
          { id: '3c', text: "Une nuit calme sous la neige (dans ta tête surtout)", trait: "Vibe: Minimalist snowy" },
          { id: '3d', text: "Un dimanche en pyjama toute la journée", trait: "Vibe: Lazy comfort" }
        ]
      },
      {
        id: 4,
        question: "TON NIVEAU DE SÉRIEUX POUR NOËL ?",
        answers: [
          { id: '4a', text: "Très sérieux, traditions respectées", trait: "Level: Classic elegance" },
          { id: '4b', text: "Sérieux mais avec des blagues nulles", trait: "Level: Dad joke humor" },
          { id: '4c', text: "Pas sérieux du tout, vive le bazar", trait: "Level: Absurdist" },
          { id: '4d', text: "Je fais de mon mieux, ok ?", trait: "Level: Relatable messy" }
        ]
      },
      {
        id: 5,
        question: "LE MESSAGE CACHÉ QUE TU AIMERAIS FAIRE PASSER, C’EST PLUTÔT…",
        answers: [
          { id: '5a', text: "« Je pense à toi »", trait: "Intent: Sincere affection" },
          { id: '5b', text: "« J’espère que ça te fera sourire »", trait: "Intent: Playful joy" },
          { id: '5c', text: "« T’es important·e, même sans grand discours »", trait: "Intent: Understated cool" },
          { id: '5d', text: "« J’avais envie de t’envoyer un truc »", trait: "Intent: Casual vibe" }
        ]
      },
      {
        id: 6,
        question: "QUI EST LE DESTINATAIRE ?",
        answers: [
          { id: '6a', text: "Famille", trait: "Recipient: Family" },
          { id: '6b', text: "Ami(e)s", trait: "Recipient: Best friends" },
          { id: '6c', text: "Collègue", trait: "Recipient: Colleague" },
          { id: '6d', text: "Amoureux / Amoureuse", trait: "Recipient: Partner/Lover" },
          { id: '6e', text: "Voisin", trait: "Recipient: Neighbor" },
          { id: '6f', text: "Mon Ex", trait: "Recipient: Ex-partner" }
        ]
      },
      {
        id: 7,
        question: "POUR FINIR, CHOISIS UN MOT DE NOËL JUSTE PARCE QU'IL TE FAIT RIRE :",
        answers: [
          { id: '7a', text: "Sapin", trait: "Word: Pine tree" },
          { id: '7b', text: "Renne", trait: "Word: Reindeer" },
          { id: '7c', text: "Biscuit", trait: "Word: Cookie" },
          { id: '7d', text: "Ho ho ho", trait: "Word: Santa laugh" },
          { id: '7e', text: "Paillettes", trait: "Word: Glitter bomb" }
        ]
      }
    ]
  },
  EN: {
    ui: {
      next: "NEXT",
      back: "BACK",
      generating: "COOKING THE VIBE",
      loadingSubtitle: "Hold tight\nmagic is happening",
      share: "SHARE",
      editPlaceholder: "Edit your message here...",
      shareTitle: "My Xmas Card",
      shareText: "Just made this xmas card. It's a vibe.",
      restart: "RESTART",
      songLabel: "YOUR VIBE ANTHEM",
      listenSpotify: "LISTEN ON SPOTIFY"
    },
    questions: [
      {
        id: 1,
        question: "YOUR CHRISTMAS MOOD TODAY IS...",
        answers: [
          { id: '1a', text: "Full festive mode, humming songs for no reason", trait: "Mood: Festive enthusiastic" },
          { id: '1b', text: "Low key, blanket + hot cocoa", trait: "Mood: Cozy chill" },
          { id: '1c', text: "Chaotic evil, I already ate the calendar chocolates", trait: "Mood: Chaotic energy" },
          { id: '1d', text: "« Christmas? Oh right, that thing... »", trait: "Mood: Detached ironic" }
        ]
      },
      {
        id: 2,
        question: "PICK YOUR ESSENTIAL CHRISTMAS ITEM (DON'T OVERTHINK):",
        answers: [
          { id: '2a', text: "Blindingly bright flashing lights", trait: "Aesthetic: Neon lights" },
          { id: '2b', text: "A cringe mug with a reindeer on it", trait: "Aesthetic: Kitsch" },
          { id: '2c', text: "A wrapped gift that looks like a disaster", trait: "Aesthetic: Messy DIY" },
          { id: '2d', text: "A crooked tree with main character energy", trait: "Aesthetic: Imperfect authentic" }
        ]
      },
      {
        id: 3,
        question: "IF YOUR CARD HAD A VIBE, IT WOULD BE...",
        answers: [
          { id: '3a', text: "A 90s Christmas movie", trait: "Vibe: 90s Retro" },
          { id: '3b', text: "A slightly out-of-control family party", trait: "Vibe: Party chaos" },
          { id: '3c', text: "Silent night (mostly in my head)", trait: "Vibe: Minimalist snowy" },
          { id: '3d', text: "Pajamas all day, no regrets", trait: "Vibe: Lazy comfort" }
        ]
      },
      {
        id: 4,
        question: "HOW SERIOUSLY DO YOU TAKE CHRISTMAS?",
        answers: [
          { id: '4a', text: "Very seriously, respect the traditions", trait: "Level: Classic elegance" },
          { id: '4b', text: "Serious but make it dad jokes", trait: "Level: Dad joke humor" },
          { id: '4c', text: "Not serious at all, embrace the mess", trait: "Level: Absurdist" },
          { id: '4d', text: "I'm trying my best, okay?", trait: "Level: Relatable messy" }
        ]
      },
      {
        id: 5,
        question: "THE HIDDEN MESSAGE YOU WANNA SEND IS...",
        answers: [
          { id: '5a', text: "« Thinking of u »", trait: "Intent: Sincere affection" },
          { id: '5b', text: "« Hope this makes u smile »", trait: "Intent: Playful joy" },
          { id: '5c', text: "« You matter, no big speech needed »", trait: "Intent: Understated cool" },
          { id: '5d', text: "« Just felt like sending something »", trait: "Intent: Casual vibe" }
        ]
      },
      {
        id: 6,
        question: "WHO IS THIS CARD FOR?",
        answers: [
          { id: '6a', text: "Family", trait: "Recipient: Family" },
          { id: '6b', text: "Besties", trait: "Recipient: Best friends" },
          { id: '6c', text: "Colleague", trait: "Recipient: Colleague" },
          { id: '6d', text: "Partner / Lover", trait: "Recipient: Partner/Lover" },
          { id: '6e', text: "Neighbor", trait: "Recipient: Neighbor" },
          { id: '6f', text: "My Ex", trait: "Recipient: Ex-partner" }
        ]
      },
      {
        id: 7,
        question: "FINALLY, PICK A WORD JUST BECAUSE IT'S FUNNY:",
        answers: [
          { id: '7a', text: "Tree", trait: "Word: Pine tree" },
          { id: '7b', text: "Reindeer", trait: "Word: Reindeer" },
          { id: '7c', text: "Cookie", trait: "Word: Cookie" },
          { id: '7d', text: "Ho ho ho", trait: "Word: Santa laugh" },
          { id: '7e', text: "Glitter", trait: "Word: Glitter bomb" }
        ]
      }
    ]
  }
};