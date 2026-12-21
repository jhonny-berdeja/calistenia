export function homeRouteFor(roles: string[]) {
  if (roles.includes('TEACHER')) {
    return '/home-teacher' as const;
  }
  if (roles.includes('STUDENT')) {
    return '/home-student' as const;
  }
  return null;
}
