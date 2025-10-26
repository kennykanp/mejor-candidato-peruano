import { Evaluation } from './candidate.model';

export interface Vote {
  voteId: string;
  userId: string;
  candidateId: string;
  timestamp: string;
  fingerprint: string;
  ipHash?: string;
  metadata?: VoteMetadata;
}

export interface VoteMetadata {
  userAgent: string;
  screenResolution: string;
  timezone: string;
  previousVote?: string;
  voteChanges: number;
}

export interface VoteRequest {
  candidateId: string;
  userId: string;
  fingerprint: string;
}

export interface VoteResult {
  success: boolean;
  candidateId: string;
  candidateName: string;
  evaluation: Evaluation;
  message?: string;
  timestamp: string;
}

export interface VoteStats {
  totalVotes: number;
  userVoteCount: number;
  lastVoteTimestamp?: string;
  canVoteAgain: boolean;
  nextVoteAllowedAt?: string;
}

export interface RateLimitInfo {
  isAllowed: boolean;
  remainingVotes: number;
  resetTime: string;
  message: string;
}

// Helper to generate unique vote ID
export function generateVoteId(): string {
  return `vote-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Helper to check if user can vote based on rate limit
export function canUserVote(userVotes: Vote[], maxVotesPerHour: number = 10): RateLimitInfo {
  const now = new Date();
  const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);
  
  const recentVotes = userVotes.filter(vote => {
    const voteTime = new Date(vote.timestamp);
    return voteTime > oneHourAgo;
  });

  const remainingVotes = maxVotesPerHour - recentVotes.length;
  const isAllowed = remainingVotes > 0;

  let resetTime = '';
  let message = '';

  if (!isAllowed && recentVotes.length > 0) {
    const oldestVote = recentVotes.sort((a, b) => 
      new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    )[0];
    const resetDate = new Date(new Date(oldestVote.timestamp).getTime() + 60 * 60 * 1000);
    resetTime = resetDate.toISOString();
    message = `Has alcanzado el límite de ${maxVotesPerHour} votos por hora. Podrás votar nuevamente en ${Math.ceil((resetDate.getTime() - now.getTime()) / 60000)} minutos.`;
  } else {
    message = `Puedes realizar ${remainingVotes} voto(s) más en esta hora.`;
  }

  return {
    isAllowed,
    remainingVotes: Math.max(0, remainingVotes),
    resetTime,
    message
  };
}

