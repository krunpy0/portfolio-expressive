export function asset(path) {
  return (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;
}
