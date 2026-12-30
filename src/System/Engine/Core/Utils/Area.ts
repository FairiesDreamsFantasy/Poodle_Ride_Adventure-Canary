import { getWorld1BlueprintByArea } from '../../../../World/1/Progression';
import { CourseGraphEngine } from '../../Computer_Science/Course_Graph';

export const isOutdoorArea = (area: string): boolean => {
  const bp = getWorld1BlueprintByArea(area);
  if (bp) return bp.isOutdoor;
  const seg = CourseGraphEngine.getSegment(area);
  if (seg) return seg.isOutdoor;
  const outdoorAreas = ['Garden', 'FrontPorch', 'BackPorch', 'Porch', 'Sidewalk', 'Street', 'AdventurePath', 'HedgePath', 'RastafariCave', 'Overpass', 'Suburb', 'OpenTrench'];
  return outdoorAreas.includes(area);
};
