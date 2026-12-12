import branchVpn from './branchVpn.json'
import campus3Tier from './campus3Tier.json'
import dmzNetwork from './dmzNetwork.json'
import homeNetwork from './homeNetwork.json'
import hybridCloud from './hybridCloud.json'
import smallOffice from './smallOffice.json'

export const DIAGRAM_TEMPLATES = [
  { id: 'homeNetwork', nameKey: 'templates.names.homeNetwork', descriptionKey: 'templates.descriptions.homeNetwork', diagram: homeNetwork },
  { id: 'smallOffice', nameKey: 'templates.names.smallOffice', descriptionKey: 'templates.descriptions.smallOffice', diagram: smallOffice },
  { id: 'branchVpn', nameKey: 'templates.names.branchVpn', descriptionKey: 'templates.descriptions.branchVpn', diagram: branchVpn },
  { id: 'campus3Tier', nameKey: 'templates.names.campus3Tier', descriptionKey: 'templates.descriptions.campus3Tier', diagram: campus3Tier },
  { id: 'dmzNetwork', nameKey: 'templates.names.dmzNetwork', descriptionKey: 'templates.descriptions.dmzNetwork', diagram: dmzNetwork },
  { id: 'hybridCloud', nameKey: 'templates.names.hybridCloud', descriptionKey: 'templates.descriptions.hybridCloud', diagram: hybridCloud },
]

export const DIAGRAM_TEMPLATE_MAP = Object.fromEntries(DIAGRAM_TEMPLATES.map(template => [template.id, template]))
