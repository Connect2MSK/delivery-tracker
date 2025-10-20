import AccountTreeRoundedIcon from '@mui/icons-material/AccountTreeRounded';
import SendTimeExtensionRoundedIcon from '@mui/icons-material/SendTimeExtensionRounded';
import PictureInPictureRoundedIcon from '@mui/icons-material/PictureInPictureRounded';
import AutoGraphRoundedIcon from '@mui/icons-material/AutoGraphRounded';

export const SideMenuItems = [
  {
    label: 'Projects',
    icon: AccountTreeRoundedIcon,
    path: '/projects'
  },
  {
    label: 'Deliverables',
    icon: SendTimeExtensionRoundedIcon,
    path: '/settings'
  },
  {
    label: 'Tasks',
    icon: PictureInPictureRoundedIcon,
    path: '/settings'
  },
  {
    label: 'Daily Tracker',
    icon: AutoGraphRoundedIcon,
    path: '/settings'
  }
];
