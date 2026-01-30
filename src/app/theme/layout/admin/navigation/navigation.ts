export interface NavigationItem {
  id: string;
  title: string;
  type: 'item' | 'collapse' | 'group';
  translate?: string;
  icon?: string;
  hidden?: boolean;
  url?: string;
  classes?: string;
  external?: boolean;
  target?: boolean;
  breadcrumbs?: boolean;
  children?: NavigationItem[];
  role?: string[];
  isMainParent?: boolean;
}

export const NavigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    type: 'group',
    icon: 'icon-navigation',
    children: [
      {
        id: 'default',
        title: 'Dashboard',
        type: 'item',
        classes: 'nav-item',
        url: '/default',
        icon: 'ti ti-dashboard',
        breadcrumbs: false
      }
    ]
  },
  {
    id: 'pages',
    title: 'Pages',
    type: 'group',
    icon: 'icon-navigation',
    children: [
      {
        id: 'pageone',
        title: 'Page 1',
        type: 'item',
        url: '/pageone',
        classes: 'nav-item',
        icon: 'ti ti-brand-chrome'
      },
      {
        id: 'pageone2',
        title: 'Page 2',
        type: 'item',
        url: '/pageone2',
        classes: 'nav-item',
        icon: 'ti ti-brand-chrome'
      },
      {
        id: 'pageone3',
        title: 'Page 3',
        type: 'item',
        url: '/pageone3',
        classes: 'nav-item',
        icon: 'ti ti-brand-chrome'
      },
    ]
  },
  {
    id: 'connexion',
    title: 'Connection',
    type: 'group',
    icon: 'icon-navigation',
    children: [
      {
        id: 'Authentication',
        title: 'Authentication',
        type: 'collapse',
        icon: 'ti ti-key',
        children: [
          {
            id: 'login',
            title: 'Connexion',
            type: 'item',
            url: '/login',
            target: true,
            breadcrumbs: false
          },
          {
            id: 'register',
            title: 'Inscription',
            type: 'item',
            url: '/register',
            target: true,
            breadcrumbs: false
          },
          // {
          //   id: 'forgot-your-password',
          //   title: 'forgot-your-password',
          //   type: 'item',
          //   url: '/forgot-your-password',
          //   target: true,
          //   breadcrumbs: false
          // }
        ]
      }
    ]
  },
  // {
  //   id: 'elements',
  //   title: 'Elements',
  //   type: 'group',
  //   icon: 'icon-navigation',
  //   children: [
  //     // {
  //     //   id: 'typography',
  //     //   title: 'Typography',
  //     //   type: 'item',
  //     //   classes: 'nav-item',
  //     //   url: '/typography',
  //     //   icon: 'ti ti-typography'
  //     // },
  //   ]
  // },
  // {
  //   id: 'other',
  //   title: 'Other',
  //   type: 'group',
  //   icon: 'icon-navigation',
  //   children: [
  //     // {
  //     //   id: 'sample-page',
  //     //   title: 'Sample Page',
  //     //   type: 'item',
  //     //   url: '/sample-page',
  //     //   classes: 'nav-item',
  //     //   icon: 'ti ti-brand-chrome'
  //     // },
  //   ]
  // }
];
