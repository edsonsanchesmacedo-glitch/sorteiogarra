import { Participant, ClubRole, DrawResultItem, SavedMeetingDraw } from '../types';

export const INITIAL_PARTICIPANTS: Participant[] = [
  { id: 'p-1', name: 'Edson Tadeu', present: true },
  { id: 'p-2', name: 'Alessandro', present: true },
  { id: 'p-3', name: 'Anne', present: true },
  { id: 'p-4', name: 'Bruno', present: true },
  { id: 'p-5', name: 'Giovanna', present: true },
  { id: 'p-6', name: 'Letícia', present: true },
  { id: 'p-7', name: 'Marcelo', present: true },
  { id: 'p-8', name: 'Maykon', present: true },
  { id: 'p-9', name: 'Thelma', present: true },
];

export const CLUB_ROLES: ClubRole[] = [
  {
    id: 'role-maestro',
    number: 1,
    emoji: '🎤',
    title: 'O Maestro',
    description: 'Conduz a conversa e garante que todos participem.',
    isMandatory: true,
    category: 'obrigatoria',
    theme: {
      bgLight: 'bg-[#FFF8EE]',
      border: 'border-[#F6D29C]',
      badgeBg: 'bg-[#E08A28]',
      badgeText: 'text-white',
      accent: '#C76A10',
      glow: 'shadow-[#E08A28]/10',
    },
  },
  {
    id: 'role-contador',
    number: 2,
    emoji: '📖',
    title: 'O Contador de Histórias',
    description: 'Recupera os pontos-chave e a trajetória do livro.',
    isMandatory: true,
    category: 'obrigatoria',
    theme: {
      bgLight: 'bg-[#F4F7F2]',
      border: 'border-[#CDE0C8]',
      badgeBg: 'bg-[#4C7C54]',
      badgeText: 'text-white',
      accent: '#386340',
      glow: 'shadow-[#4C7C54]/10',
    },
  },
  {
    id: 'role-provocador',
    number: 3,
    emoji: '🧠',
    title: 'O Provocador',
    description: 'Traz perguntas difíceis e provoca reflexão profunda.',
    isMandatory: true,
    category: 'obrigatoria',
    theme: {
      bgLight: 'bg-[#FAF2F5]',
      border: 'border-[#EFC9D6]',
      badgeBg: 'bg-[#A74466]',
      badgeText: 'text-white',
      accent: '#8A2E4E',
      glow: 'shadow-[#A74466]/10',
    },
  },
  {
    id: 'role-experimentador',
    number: 4,
    emoji: '🚀',
    title: 'O Experimentador',
    description: 'Traz uma aplicação prática do conteúdo no mundo real.',
    isMandatory: true,
    category: 'obrigatoria',
    theme: {
      bgLight: 'bg-[#F2F6FA]',
      border: 'border-[#C8DAEC]',
      badgeBg: 'bg-[#2E6B9E]',
      badgeText: 'text-white',
      accent: '#1F537F',
      glow: 'shadow-[#2E6B9E]/10',
    },
  },
  {
    id: 'role-garimpeiro',
    number: 5,
    emoji: '💎',
    title: 'O Garimpeiro',
    description: 'Traz a melhor frase ou o trecho mais memorável do livro.',
    isMandatory: false,
    category: 'opcional',
    theme: {
      bgLight: 'bg-[#F5F3FA]',
      border: 'border-[#D9CFEE]',
      badgeBg: 'bg-[#6F53A7]',
      badgeText: 'text-white',
      accent: '#563E88',
      glow: 'shadow-[#6F53A7]/10',
    },
  },
  {
    id: 'role-advogado',
    number: 6,
    emoji: '⚖️',
    title: 'O Advogado do Diabo',
    description: 'Desafia as ideias do livro e os consensos do grupo.',
    isMandatory: false,
    category: 'opcional',
    theme: {
      bgLight: 'bg-[#FDF3EE]',
      border: 'border-[#F8D2C0]',
      badgeBg: 'bg-[#C25A31]',
      badgeText: 'text-white',
      accent: '#9E421E',
      glow: 'shadow-[#C25A31]/10',
    },
  },
  {
    id: 'role-conector',
    number: 7,
    emoji: '🌉',
    title: 'O Conector',
    description: 'Conecta o livro com outros livros, filmes, séries ou temas.',
    isMandatory: false,
    category: 'opcional',
    theme: {
      bgLight: 'bg-[#EEF8F7]',
      border: 'border-[#BCE5E1]',
      badgeBg: 'bg-[#28847C]',
      badgeText: 'text-white',
      accent: '#196760',
      glow: 'shadow-[#28847C]/10',
    },
  },
  {
    id: 'role-explorador',
    number: 8,
    emoji: '🔎',
    title: 'O Explorador',
    description: 'Traz contexto extra sobre o autor, época, pesquisas e curiosidades.',
    isMandatory: false,
    category: 'opcional',
    theme: {
      bgLight: 'bg-[#FCF7EB]',
      border: 'border-[#EEDEB2]',
      badgeBg: 'bg-[#967C29]',
      badgeText: 'text-white',
      accent: '#7A641D',
      glow: 'shadow-[#967C29]/10',
    },
  },
  {
    id: 'role-cronista',
    number: 9,
    emoji: '✍️',
    title: 'O Cronista',
    description: 'Registra os destaques, frases marcantes e conclusões do encontro.',
    isMandatory: false,
    category: 'opcional',
    theme: {
      bgLight: 'bg-[#F7F6F3]',
      border: 'border-[#DBD8D1]',
      badgeBg: 'bg-[#5C5549]',
      badgeText: 'text-white',
      accent: '#443D34',
      glow: 'shadow-[#5C5549]/10',
    },
  },
];

/**
 * Fisher-Yates shuffle implementation for genuine randomness
 */
export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Calculates historical penalty weights for a participant and role.
 * - Distance 1 (had this role in previous meeting): very low weight (0.5 - 2)
 * - Distance 2 (had this role 2 meetings ago): low weight (10 - 20)
 * - Distance 3 (had this role 3 meetings ago): medium weight (40 - 60)
 * - Distance >= 4 or never: high weight (100 - 150)
 */
function getPairAffinityScore(
  participantName: string,
  roleId: string,
  history: SavedMeetingDraw[]
): number {
  let distance = 999;

  // History is ordered newest first
  for (let i = 0; i < history.length; i++) {
    const meeting = history[i];
    const match = meeting.results.find(
      (r) =>
        r.participant.name.trim().toLowerCase() === participantName.trim().toLowerCase() &&
        r.role.id === roleId
    );
    if (match) {
      distance = i + 1; // 1 = most recent meeting, 2 = two meetings ago, etc.
      break;
    }
  }

  let baseScore = 100;
  if (distance === 1) {
    baseScore = 1; // 99% penalty
  } else if (distance === 2) {
    baseScore = 15; // 85% penalty
  } else if (distance === 3) {
    baseScore = 50; // 50% penalty
  } else if (distance === 4) {
    baseScore = 80;
  } else {
    baseScore = 120; // Bonus for never or long ago
  }

  // Add a touch of random variance so ties don't resolve in fixed alphabetical order
  return baseScore + Math.random() * 15;
}

/**
 * Calculates how recently a participant had ANY mandatory role
 */
function getMandatoryFreshnessScore(
  participantName: string,
  history: SavedMeetingDraw[]
): number {
  let distance = 999;
  for (let i = 0; i < history.length; i++) {
    const meeting = history[i];
    const match = meeting.results.find(
      (r) =>
        r.participant.name.trim().toLowerCase() === participantName.trim().toLowerCase() &&
        r.role.isMandatory
    );
    if (match) {
      distance = i + 1;
      break;
    }
  }

  if (distance === 1) return 10;
  if (distance === 2) return 30;
  if (distance === 3) return 60;
  return 100 + Math.random() * 20;
}

/**
 * Optimal weighted assignment minimizing repetition using randomized greedy matching with restarts
 */
function assignRolesWeighted(
  attendees: Participant[],
  roles: ClubRole[],
  history: SavedMeetingDraw[]
): { participant: Participant; role: ClubRole }[] {
  let bestScore = -Infinity;
  let bestAssignment: { participant: Participant; role: ClubRole }[] = [];

  // Run 150 simulated permutations to find a globally high-affinity / low-repetition assignment
  const iterations = 150;

  for (let iter = 0; iter < iterations; iter++) {
    const remainingAttendees = shuffleArray(attendees);
    const availableRoles = [...roles];
    const currentAssignment: { participant: Participant; role: ClubRole }[] = [];
    let currentScore = 0;

    for (const attendee of remainingAttendees) {
      // Calculate scores for all remaining available roles
      const scoredRoles = availableRoles.map((role) => ({
        role,
        score: getPairAffinityScore(attendee.name, role.id, history),
      }));

      // Sort descending by score
      scoredRoles.sort((a, b) => b.score - a.score);

      // Weighted selection among top candidates
      const totalWeight = scoredRoles.reduce((sum, item) => sum + Math.max(0.1, item.score), 0);
      let rand = Math.random() * totalWeight;
      let chosenRole = scoredRoles[0].role;
      let chosenScore = scoredRoles[0].score;

      for (const item of scoredRoles) {
        rand -= Math.max(0.1, item.score);
        if (rand <= 0) {
          chosenRole = item.role;
          chosenScore = item.score;
          break;
        }
      }

      currentAssignment.push({ participant: attendee, role: chosenRole });
      currentScore += chosenScore;

      // Remove chosen role from available
      const idx = availableRoles.findIndex((r) => r.id === chosenRole.id);
      if (idx !== -1) {
        availableRoles.splice(idx, 1);
      }
    }

    if (currentScore > bestScore) {
      bestScore = currentScore;
      bestAssignment = currentAssignment;
    }
  }

  return bestAssignment;
}

/**
 * Smart Anti-Repetition Role Draw Algorithm:
 * 1. Prioritizes the 4 mandatory roles.
 * 2. If present >= 4:
 *    - Selects 4 attendees based on who least recently did mandatory roles.
 *    - Assigns the 4 mandatory roles to minimize individual role repetition.
 *    - Assigns the remaining attendees from optional roles minimizing individual repetition.
 * 3. If present < 4:
 *    - Assigns mandatory roles to all attendees, picking the specific mandatory roles with least recent repetition.
 */
export function performSmartRoleDraw(
  participants: Participant[],
  history: SavedMeetingDraw[] = [],
  allRoles: ClubRole[] = CLUB_ROLES
): { success: boolean; results: DrawResultItem[]; error?: string; repetitionPreventedCount?: number } {
  const presentParticipants = participants.filter((p) => p.present);

  if (presentParticipants.length === 0) {
    return {
      success: false,
      results: [],
      error: 'Selecione ao menos um participante presente para realizar o sorteio.',
    };
  }

  if (presentParticipants.length > allRoles.length) {
    return {
      success: false,
      results: [],
      error: `Há ${presentParticipants.length} participantes presentes, mas apenas ${allRoles.length} funções disponíveis.`,
    };
  }

  const mandatoryRoles = allRoles.filter((r) => r.isMandatory);
  const optionalRoles = allRoles.filter((r) => !r.isMandatory);

  const results: DrawResultItem[] = [];

  if (presentParticipants.length >= mandatoryRoles.length) {
    // Score attendees by mandatory freshness
    const scoredAttendees = presentParticipants.map((p) => ({
      participant: p,
      freshness: getMandatoryFreshnessScore(p.name, history),
    }));

    // Sort by freshness descending (people who did not do mandatory recently come first)
    scoredAttendees.sort((a, b) => b.freshness - a.freshness);

    // Pick top 4 attendees for mandatory roles
    const mandatoryAttendees = scoredAttendees.slice(0, mandatoryRoles.length).map((s) => s.participant);
    const optionalAttendees = scoredAttendees.slice(mandatoryRoles.length).map((s) => s.participant);

    // 1. Assign mandatory roles
    const mandatoryAssignments = assignRolesWeighted(mandatoryAttendees, mandatoryRoles, history);
    results.push(...mandatoryAssignments);

    // 2. Assign optional roles to remaining attendees
    const optionalAssignments = assignRolesWeighted(optionalAttendees, optionalRoles, history);
    results.push(...optionalAssignments);
  } else {
    // Attendees count < 4
    // Assign mandatory roles to all present attendees with lowest repetition
    const assignments = assignRolesWeighted(presentParticipants, mandatoryRoles, history);
    results.push(...assignments);
  }

  // Sort results alphabetically by participant name
  results.sort((a, b) => a.participant.name.localeCompare(b.participant.name, 'pt-BR'));

  return {
    success: true,
    results,
  };
}

// Fallback alias
export const performRoleDraw = performSmartRoleDraw;

/**
 * Format results for easy copying to WhatsApp or notes
 */
export function formatResultsForShare(
  results: DrawResultItem[],
  customDateStr?: string,
  bookTitle?: string
): string {
  const dateStr =
    customDateStr ||
    new Date().toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });

  const headerTitle = bookTitle
    ? `📚 *Sorteio do Clube de Leitura* (${dateStr})\n📖 *Livro/Tema:* ${bookTitle}`
    : `📚 *Sorteio do Clube de Leitura* (${dateStr})`;

  const lines = [
    headerTitle,
    `_Papéis e funções distribuídos para o encontro:_\n`,
  ];

  results.forEach(({ participant, role }) => {
    const badge = role.isMandatory ? '★' : '•';
    lines.push(
      `${role.emoji} *${participant.name}* → *${role.title}* ${badge}\n   _${role.description}_`
    );
  });

  lines.push('\n✨ _Bom encontro e ótimas discussões a todos!_');
  return lines.join('\n');
}
