import branchVpn from './branchVpn.json'
import campus3Tier from './campus3Tier.json'
import dmzNetwork from './dmzNetwork.json'
import homeNetwork from './homeNetwork.json'
import hybridCloud from './hybridCloud.json'
import smallOffice from './smallOffice.json'

export const DIAGRAM_TEMPLATES = [
  { id: 'homeNetwork', nameKey: 'templates.names.homeNetwork', descriptionKey: 'templates.descriptions.homeNetwork', image: '/screenshots/home-network.webp', diagram: homeNetwork },
  { id: 'smallOffice', nameKey: 'templates.names.smallOffice', descriptionKey: 'templates.descriptions.smallOffice', image: '/screenshots/small-office.webp', diagram: smallOffice },
  { id: 'branchVpn', nameKey: 'templates.names.branchVpn', descriptionKey: 'templates.descriptions.branchVpn', image: '/screenshots/branch-vpn.webp', diagram: branchVpn },
  { id: 'campus3Tier', nameKey: 'templates.names.campus3Tier', descriptionKey: 'templates.descriptions.campus3Tier', image: '/screenshots/campus-3-tier.webp', diagram: campus3Tier },
  { id: 'dmzNetwork', nameKey: 'templates.names.dmzNetwork', descriptionKey: 'templates.descriptions.dmzNetwork', image: '/screenshots/dmz-network.webp', diagram: dmzNetwork },
  { id: 'hybridCloud', nameKey: 'templates.names.hybridCloud', descriptionKey: 'templates.descriptions.hybridCloud', image: '/screenshots/hybrid-cloud.webp', diagram: hybridCloud },
]

export const DIAGRAM_TEMPLATE_MAP = Object.fromEntries(DIAGRAM_TEMPLATES.map(template => [template.id, template]))
