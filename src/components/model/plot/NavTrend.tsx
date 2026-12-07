type NavTrendProps = {
  width: number;
  height: number;
};

export default function NavTrend({ width, height }: NavTrendProps) {
  return <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}></svg>;
}
