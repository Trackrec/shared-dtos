import { PositionDto } from './position.dto';
import { PublicBrandDto, RecruiterProjectDto } from './recruiter_project.dto';
import { UserDto } from './user.dto';

export interface ProjectApplicationDto {
  id: number;
  ote: number;
  available: boolean;
  user: UserDto;
  positionId: number | null;
  project: RecruiterProjectDto;
  /**
   * The brand of the company behind `project`, beside it the way
   * ProjectResponseDto carries it beside its project. Set on GET
   * /applications/my only; null on a cover post; absent on recruiter reads.
   */
  brand?: PublicBrandDto | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProjectApplicationRequestDto {
  projectId: number;
  ote: number;
  oteFrom: number;
  available: boolean;
  positionId: number;
  city?: string;
  locationCityId?: number;
  currency: string;
  currencyCountry: string;
  willingToRelocate?: boolean;
}

export interface ProjectApplicationWithPostions extends ProjectApplicationDto {
  id: number;
  ote: number;
  available: boolean;
  willingToRelocate: boolean;
  positionId: number | null;
  project: RecruiterProjectDto;
  currency: string;
  /**
   * The currency by NAME, e.g. "Canadian Dollar (CAD)", as chosen in the apply
   * dialog. Distinct from `currency`, which is the display SYMBOL and is
   * ambiguous: the Mexican Peso's symbol is "$", exactly like the US Dollar.
   *
   * The column has existed on the application entity and been written by
   * application.service all along, and this interface not declaring it is why it
   * was read nowhere: the scorer could not reach it, so it fell back to the
   * USER's country while using the APPLICATION's amount. A Barney-onboarded
   * candidate, whose user row never gets this field, was therefore scored as USD
   * whatever they picked, and a 300k CAD expectation read as 300k USD against
   * the job's band.
   *
   * Nullable for rows written before the column was populated.
   */
  currencyCountry: string | null;
  createdAt: Date;
  updatedAt: Date;
  user: UserDto & {
    positions: PositionDto[];
  };
}

export interface ProjectWithUserPostions {
  project: RecruiterProjectDto;
  user: UserDto & {
    positions: PositionDto[];
  };
}

/** Role facts retained with a score: which roles earned a criterion, and the role held now. Recruiter responses strip them unless an allowlist names them. */
export interface MatchRoleDto {
  positionId: number;
  title: string;
  company: string;
}

export interface MatchEvidenceDto extends MatchRoleDto {
  startMonth: number | null;
  startYear: number | null;
  endMonth: number | null;
  endYear: number | null;
  current: boolean;
  months: number;
  endedMonthsAgo: number | null;
  matched: string[];
}

export interface PointsDto {
  evidence?: Record<string, MatchEvidenceDto[]>;
  currentRole?: MatchRoleDto;
  otePoints?: number;
  workedInPoints?: number;
  /** A catalogue industry near the job's market, when worked-in earns partial credit. */
  workedInFitLine?: string;
  soldToPoints?: number;
  segmentPoints?: number;
  salesCyclePoints?: number;
  dealSizePoints?: number;
  newBusinessPoints?: number;
  outboundPoints?: number;
  pointsForPersona?: number;
  pointsForExperience?: number;
  pointsForTerritory?: number;
  pointsForLocation?: number;
  pointsForCompanyOverlap?: number;
  pointsForProductType?: number;
  /**
   * The team axis (TR-558, 2026-10-01): the size and the teams a Leadership
   * job asks for against the seller's own leadership roles, out of ten.
   * 'Unknown' on every job that is not a Leadership job and on a Leadership
   * job that states no team, so it leaves the score; absent on every points
   * object stored before it existed, and on the discovery scorer's, which
   * does not compute it.
   */
  pointsForTeam?: number | 'Unknown';
}

export interface PointsCalculationDto {
  otePoints: number;
  workedInPoints: number;
  soldToPoints: number;
  segmentPoints: number;
  salesCyclePoints: number;
  dealSizePoints: number;
  newBusinessPoints: number;
  outboundPoints: number;
  pointsForPersona: number;
  pointsForExperience: number;
  pointsForTerritory: number;
  pointsForLocation: number;
  pointsForCompanyOverlap: number;
}

export interface ProjectApplicationWithUserPointsDto extends ProjectApplicationWithPostions {
  user: UserDto & {
    points: {
      points: PointsDto;
      percentage: number;
    };
  };
}

export interface ApplicationRankingListResponseDto {
  error: boolean;
  message?: string;
  updatedApplicationsWithUserPoints?: ProjectApplicationWithUserPointsDto[];
  above75Count?: number;
  visitorCount?: number;
  project?: RecruiterProjectDto;
  pagination?: {
    total: number;
    page: number;
    limit: number;
  };
}

export interface MyApplicationsListDto {
  error: boolean;
  message?: string;
  applications?: ProjectApplicationDto[];
}
