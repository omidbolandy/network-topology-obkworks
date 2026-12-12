import routerIcon from '../assets/icons/router.svg?raw'
import switchL2Icon from '../assets/icons/switch-l2.svg?raw'
import switchL3Icon from '../assets/icons/switch-l3.svg?raw'
import firewallIcon from '../assets/icons/firewall.svg?raw'
import loadBalancerIcon from '../assets/icons/load-balancer.svg?raw'
import accessPointIcon from '../assets/icons/access-point.svg?raw'
import wirelessControllerIcon from '../assets/icons/wireless-controller.svg?raw'
import modemIcon from '../assets/icons/modem.svg?raw'
import vpnGatewayIcon from '../assets/icons/vpn-gateway.svg?raw'
import serverIcon from '../assets/icons/server.svg?raw'
import virtualMachineIcon from '../assets/icons/vm.svg?raw'
import databaseIcon from '../assets/icons/database.svg?raw'
import nasStorageIcon from '../assets/icons/nas.svg?raw'
import domainControllerIcon from '../assets/icons/domain-controller.svg?raw'
import pcIcon from '../assets/icons/pc.svg?raw'
import laptopIcon from '../assets/icons/laptop.svg?raw'
import mobileIcon from '../assets/icons/mobile.svg?raw'
import printerIcon from '../assets/icons/printer.svg?raw'
import ipPhoneIcon from '../assets/icons/ip-phone.svg?raw'
import ipCameraIcon from '../assets/icons/ip-camera.svg?raw'
import iotDeviceIcon from '../assets/icons/iot.svg?raw'
import cloudIcon from '../assets/icons/cloud.svg?raw'
import internetGatewayIcon from '../assets/icons/gateway.svg?raw'
import ispIcon from '../assets/icons/isp.svg?raw'
import genericDeviceIcon from '../assets/icons/generic.svg?raw'

export const NODE_CATEGORIES = [
  { id: 'network', labelKey: 'nodes.categories.network' },
  { id: 'serverStorage', labelKey: 'nodes.categories.serverStorage' },
  { id: 'endpoints', labelKey: 'nodes.categories.endpoints' },
  { id: 'wanCloud', labelKey: 'nodes.categories.wanCloud' },
  { id: 'other', labelKey: 'nodes.categories.other' },
]

export const NODE_TYPES = [
  { type: 'router', category: 'network', labelKey: 'nodes.types.router', name: 'Router', nameFa: 'مسیریاب', icon: routerIcon },
  { type: 'switch-l2', category: 'network', labelKey: 'nodes.types.switchL2', name: 'Switch L2', nameFa: 'سوئیچ لایهٔ ۲', icon: switchL2Icon },
  { type: 'switch-l3', category: 'network', labelKey: 'nodes.types.switchL3', name: 'Switch L3', nameFa: 'سوئیچ لایهٔ ۳', icon: switchL3Icon },
  { type: 'firewall', category: 'network', labelKey: 'nodes.types.firewall', name: 'Firewall', nameFa: 'فایروال', icon: firewallIcon },
  { type: 'load-balancer', category: 'network', labelKey: 'nodes.types.loadBalancer', name: 'Load Balancer', nameFa: 'توزیع‌کنندهٔ بار', icon: loadBalancerIcon },
  { type: 'access-point', category: 'network', labelKey: 'nodes.types.accessPoint', name: 'Access Point', nameFa: 'نقطهٔ دسترسی', icon: accessPointIcon },
  { type: 'wireless-controller', category: 'network', labelKey: 'nodes.types.wirelessController', name: 'Wireless Controller', nameFa: 'کنترل‌گر بی‌سیم', icon: wirelessControllerIcon },
  { type: 'modem', category: 'network', labelKey: 'nodes.types.modem', name: 'Modem', nameFa: 'مودم', icon: modemIcon },
  { type: 'vpn-gateway', category: 'network', labelKey: 'nodes.types.vpnGateway', name: 'VPN Gateway', nameFa: 'دروازهٔ VPN', icon: vpnGatewayIcon },
  { type: 'server', category: 'serverStorage', labelKey: 'nodes.types.server', name: 'Server', nameFa: 'سرور', icon: serverIcon },
  { type: 'virtual-machine', category: 'serverStorage', labelKey: 'nodes.types.virtualMachine', name: 'VM', nameFa: 'ماشین مجازی', icon: virtualMachineIcon },
  { type: 'database', category: 'serverStorage', labelKey: 'nodes.types.database', name: 'Database', nameFa: 'پایگاه داده', icon: databaseIcon },
  { type: 'nas-storage', category: 'serverStorage', labelKey: 'nodes.types.nasStorage', name: 'NAS / Storage', nameFa: 'ذخیره‌ساز NAS', icon: nasStorageIcon },
  { type: 'domain-controller', category: 'serverStorage', labelKey: 'nodes.types.domainController', name: 'Domain Controller', nameFa: 'کنترل‌گر دامنه', icon: domainControllerIcon },
  { type: 'pc', category: 'endpoints', labelKey: 'nodes.types.pc', name: 'PC', nameFa: 'رایانهٔ رومیزی', icon: pcIcon },
  { type: 'laptop', category: 'endpoints', labelKey: 'nodes.types.laptop', name: 'Laptop', nameFa: 'لپ‌تاپ', icon: laptopIcon },
  { type: 'mobile', category: 'endpoints', labelKey: 'nodes.types.mobile', name: 'Mobile', nameFa: 'موبایل', icon: mobileIcon },
  { type: 'printer', category: 'endpoints', labelKey: 'nodes.types.printer', name: 'Printer', nameFa: 'چاپگر', icon: printerIcon },
  { type: 'ip-phone', category: 'endpoints', labelKey: 'nodes.types.ipPhone', name: 'IP Phone', nameFa: 'تلفن IP', icon: ipPhoneIcon },
  { type: 'ip-camera', category: 'endpoints', labelKey: 'nodes.types.ipCamera', name: 'IP Camera', nameFa: 'دوربین IP', icon: ipCameraIcon },
  { type: 'iot-device', category: 'endpoints', labelKey: 'nodes.types.iotDevice', name: 'IoT Device', nameFa: 'دستگاه اینترنت اشیا', icon: iotDeviceIcon },
  { type: 'cloud', category: 'wanCloud', labelKey: 'nodes.types.cloud', name: 'Cloud', nameFa: 'ابر', icon: cloudIcon },
  { type: 'internet-gateway', category: 'wanCloud', labelKey: 'nodes.types.internetGateway', name: 'Internet Gateway', nameFa: 'دروازهٔ اینترنت', icon: internetGatewayIcon },
  { type: 'isp', category: 'wanCloud', labelKey: 'nodes.types.isp', name: 'ISP', nameFa: 'ارائه‌دهندهٔ اینترنت', icon: ispIcon },
  { type: 'generic-device', category: 'other', labelKey: 'nodes.types.genericDevice', name: 'Generic Device', nameFa: 'دستگاه عمومی', icon: genericDeviceIcon },
]

export const NODE_TYPE_MAP = Object.fromEntries(NODE_TYPES.map(node => [node.type, node]))
