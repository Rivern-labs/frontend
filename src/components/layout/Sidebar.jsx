import {
  Bell,
  ChevronLeft,
  FileText,
  Home,
  LayoutPanelLeft,
  Library,
  Menu,
  MessageSquarePlus,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react';
import { CUSTOMIZE_TYPES, ROUTES } from '../../config/appConfig.js';
import { IconButton } from '../shared/IconButton.jsx';
import { Logo } from '../shared/Logo.jsx';

const navItems = [
  { id: ROUTES.home, label: 'Home', icon: Home },
  { id: ROUTES.library, label: 'Library', icon: Library },
  { id: ROUTES.draft, label: 'Draft', icon: FileText },
];

const customizeItems = [
  { id: CUSTOMIZE_TYPES.skills, label: 'Skills', icon: Sparkles },
  { id: CUSTOMIZE_TYPES.connectors, label: 'Connectors', icon: LayoutPanelLeft },
  { id: CUSTOMIZE_TYPES.workflows, label: 'Workflows', icon: Workflow },
];

export function MobileMenuButton({ onClick }) {
  return (
    <button className="mobileMenu" onClick={onClick} aria-label="Open sidebar">
      <Menu size={19} aria-hidden="true" />
    </button>
  );
}

export function Sidebar({
  view,
  threads,
  activeThreadId,
  settings,
  isAuthenticated,
  user,
  collapsed,
  mobileOpen,
  onNavigate,
  onThreadSelect,
  onNewThread,
  onOpenModal,
  onOpenSettings,
  onOpenAuth,
  onToggleCollapsed,
  onCloseMobile,
}) {
  const displayUser = user || settings.user;

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobileOpen' : ''}`.trim()}>
      <div className="sidebarHeader">
        <Logo />
        <IconButton className="ghost" onClick={onToggleCollapsed} label="Toggle sidebar">
          <ChevronLeft size={18} aria-hidden="true" />
        </IconButton>
        <IconButton className="mobileClose" onClick={onCloseMobile} label="Close sidebar">
          <X size={18} aria-hidden="true" />
        </IconButton>
      </div>

      <nav className="navList" aria-label="Primary">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.id} className={`navItem ${view === item.id ? 'active' : ''}`} onClick={() => onNavigate(item.id)}>
              <Icon size={18} aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebarSection">
        <div className="sectionTitle">Customize</div>
        {customizeItems.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.id} className="sideAction" onClick={() => onOpenModal(item.id)}>
              <Icon size={16} aria-hidden="true" />
              <span>{item.label}</span>
              <b>{settings[item.id].length}</b>
            </button>
          );
        })}
      </div>

      <div className="sidebarSection threadsSection">
        <div className="sectionTitle">Threads</div>
        <div className="threadList">
          {threads.length ? (
            threads.map((thread) => (
              <button
                key={thread.id}
                className={`threadItem ${thread.id === activeThreadId && view === ROUTES.thread ? 'active' : ''}`}
                onClick={() => onThreadSelect(thread.id)}
              >
                <MessageSquarePlus size={15} aria-hidden="true" />
                <span>{thread.title}</span>
              </button>
            ))
          ) : (
            <p className="emptySidebar">No saved threads</p>
          )}
        </div>
      </div>

      <div className="sidebarFooter">
        <button className="newThread" onClick={onNewThread}>
          <MessageSquarePlus size={16} aria-hidden="true" />
          <span>New thread</span>
        </button>
        <button className="userCard" onClick={isAuthenticated ? onOpenSettings : onOpenAuth}>
          <div className="avatar">{isAuthenticated ? initialsFor(displayUser.name) : '?'}</div>
          <div>
            <strong>{isAuthenticated ? displayUser.name : 'Sign Up'}</strong>
            <span>{isAuthenticated ? displayUser.plan : 'Create account'}</span>
          </div>
          <Bell size={16} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}

function initialsFor(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}
